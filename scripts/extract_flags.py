#!/usr/bin/env python3
"""Generate src/components/portfolio/flags.tsx verbatim from the prettified
FlagIcons chunk (n = India, i/r = USA, r/t = UK)."""

import re

src = open("/home/z/my-project/scripts/research/assets/FlagIcons.pretty.js").read()

# Extract each component's JSX body: n (India), i (USA), r (UK)
def grab(name: str) -> str:
    m = re.search(rf"\b{name} = \({{ className: e }}\) =>", src)
    start = m.end()
    # find "export {" after
    end = src.find("export {", start)
    return src[start:end].strip().rstrip(",").strip()

def to_jsx(block: str) -> str:
    block = block.replace("(0, t.jsx)(", "<el")  # placeholder, will fix below
    return block

header = '''/* 1:1 port of parthh.in's FlagIcons chunk — inline SVG flags used by the
   globe card buttons (India / USA / UK). Auto-generated from the live bundle;
   do not hand-edit the path data. */

'''

# Simplest robust approach: emit plain createElement trees (already valid JS).
names = {"n": "FlagIndia", "i": "FlagUSA", "r": "FlagUK"}
parts = [header]
for var, comp in names.items():
    body = grab(var)
    body = body.replace("(0, t.jsx)(", "jsx(").replace("(0, t.jsxs)(", "jsxs(")
    parts.append(f'''export function {comp}({{ className }}: {{ className?: string }}) {{
  return ({body});
}}

''')

out = "\n".join(parts)
out = out.replace("{ className: e }", "{ className }").replace("className: e", "className")
out = out.replace("`svg`", '"svg"').replace("`g`", '"g"')
# convert remaining template-literal attribute strings to plain strings
out = re.sub(r"`([^`]*)`", r'"\1"', out)

prelude = '''import { jsx, jsxs } from "react/jsx-runtime";

'''
open("/home/z/my-project/src/components/portfolio/flags.tsx", "w").write(prelude + out)
print("done", len(out))
