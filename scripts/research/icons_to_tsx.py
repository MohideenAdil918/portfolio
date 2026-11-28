#!/usr/bin/env python3
"""Convert minified (0,M.jsx)(`tag`,{props}) trees from parthh.in root chunk
into TSX icon components (used by the 1:1 pill nav rewrite)."""
import re
import sys

def tokenize(src):
    """Split a props object string at top level commas."""
    parts, depth, cur, i = [], 0, "", 0
    in_str = False
    quote = ""
    while i < len(src):
        ch = src[i]
        if in_str:
            cur += ch
            if ch == quote and (i == 0 or src[i - 1] != "\\"):
                in_str = False
        else:
            if ch in "`\"'":
                in_str = True
                quote = ch
                cur += ch
            elif ch in "([{":
                depth += 1
                cur += ch
            elif ch in ")]}":
                depth -= 1
                cur += ch
            elif ch == "," and depth == 0:
                parts.append(cur)
                cur = ""
            else:
                cur += ch
        i += 1
    if cur.strip():
        parts.append(cur)
    return parts

def parse_call(src, i):
    """Parse `(0,M.jsx)(`tag`,{props})` or `(0,M.jsxs)(...)` starting at i.
    Returns (tag, props_str, next_i)."""
    m = re.match(r"\(0,M\.jsx(s?)\)\(", src[i:])
    if not m:
        return None
    i += m.end()
    # first arg: `tag`
    assert src[i] == "`", src[i : i + 30]
    j = src.index("`", i + 1)
    tag = src[i + 1 : j]
    i = j + 1
    assert src[i] == ","
    i += 1
    # second arg: {props} possibly containing nested calls
    assert src[i] == "{"
    depth = 0
    in_str = False
    quote = ""
    start = i
    while i < len(src):
        ch = src[i]
        if in_str:
            if ch == quote and src[i - 1] != "\\":
                in_str = False
        else:
            if ch in "`\"'":
                in_str = True
                quote = ch
            elif ch in "([{":
                depth += 1
            elif ch in ")]}":
                depth -= 1
                if depth == 0:
                    i += 1
                    return tag, src[start + 1 : i - 1], i
        i += 1
    raise ValueError("unbalanced")

def props_to_jsx(props):
    """Convert prop list to JSX attribute string + children source."""
    attrs, children = [], None
    for p in tokenize(props):
        k, _, v = p.partition(":")
        k = k.strip()
        v = v.strip()
        if k == "children":
            children = v
            continue
        if v.startswith("`") and v.endswith("`"):
            v = f'"{v[1:-1]}"'
        attrs.append(f"{k}={{{v}}}" if not v.startswith('"') else f'{k}={v}')
    return " ".join(attrs), children

def render(src, i, indent):
    """Render the element tree starting at call index i. Returns (jsx, next_i)."""
    tag, props, i = parse_call(src, i)
    pad = "  " * indent
    attrs, children = props_to_jsx(props)
    if children is None:
        return f"{pad}<{tag}{' ' + attrs if attrs else ''} />", i
    kids = []
    j = 0
    while True:
        k = children.find("(0,M.jsx", j)
        if k == -1:
            break
        jsx, j2 = render(children, k, indent + 1)
        kids.append(jsx)
        j = j2
    inner = "\n".join(kids)
    return (
        f"{pad}<{tag}{' ' + attrs if attrs else ''}>\n{inner}\n{pad}</{tag}>",
        i,
    )

def convert(path, name):
    src = open(path).read()
    start = src.find("(0,M.jsx")
    jsx, _ = render(src, start, 2)
    body = "\n".join(line for line in jsx.splitlines())
    return f"""/* {{ICON_NAME}} — exact SVG from parthh.in root layout chunk */\nexport function {name}({{ className }}: {{ className?: string }}) {{\n  return (\n{body}\n  );\n}}\n""".replace("{ICON_NAME}", name)

if __name__ == "__main__":
    out = []
    for path, name in [
        ("/tmp/iconN.txt", "NavLinksIcon"),
        ("/tmp/iconF.txt", "NavUsesIcon"),
        ("/tmp/iconP.txt", "NavGuestbookIcon"),
        ("/tmp/iconAE.txt", "NavLabsIcon"),
    ]:
        out.append(convert(path, name))
    open(sys.argv[1], "w").write("\n".join(out))
    print("written", sys.argv[1])
