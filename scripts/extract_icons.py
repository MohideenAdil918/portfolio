#!/usr/bin/env python3
"""Extract the liquid-glass SVG icon components (E wrapper, D location pin,
O app-stack) verbatim from the prettified parthh.in home chunk and emit a
self-contained TSX module (src/components/portfolio/glass-icons.tsx)."""

import re

SRC = "/home/z/my-project/scripts/research/assets/home.pretty.js"
OUT = "/home/z/my-project/src/components/portfolio/glass-icons.tsx"

lines = open(SRC).read().split("\n")
# E starts at index 85 (line 86), O ends right before `k = r(),` (line 386)
seg = "\n".join(lines[85:385])

# minified identifiers -> real names
seg = seg.replace("w.createElement", "React.createElement")
# backtick template strings with ${e} interpolations -> keep (valid TS)

body = f"""/* ==========================================================================
 *  Liquid-glass SVG icons — verbatim port of parthh.in's custom gradient /
 *  mask / filter SVG icons (the "nc-icon-wrapper" glass series).
 *  GlassPin  = location pin  (hero corner, identity card, globe "Remote")
 *  GlassCode = app-stack     (hero corner)
 *  Each instance needs a unique `uniqueId` because defs use url(#id).
 * ========================================================================== */

import * as React from "react";

type GlassIconProps = {{
  uniqueId?: string;
  size?: number;
}} & React.SVGProps<SVGSVGElement>;

const GlassSvg = ({{ children, size = 24, width, height, title, ...a }}: any) =>
  React.createElement(
    "svg",
    {{
      xmlns: "http://www.w3.org/2000/svg",
      width: width || size,
      height: height || size,
      viewBox: "0 0 24 24",
      ...a,
    }},
    title ? React.createElement("title", null, title) : null,
    children,
  );

export const GlassPin = ({{ uniqueId = "", ...t }}: GlassIconProps) =>

"""

# strip the leading `D = ({ uniqueId: e = ``, ...t }) =>` and rename e -> uniqueId
d_start = seg.find("D = (")
o_end = seg.find("O = (")
d_body = seg[d_start:o_end]
# replace var name binding
d_body = d_body.replace("D = ({ uniqueId: e = ``, ...t }) =>", "", 1)
d_body = d_body.replace("e}", "uniqueId}") if d_body.lstrip().startswith("{") else d_body
# rename local `e` (uniqueId) usages
d_body = re.sub(r"\$\{e\}", "${uniqueId}", d_body)
d_body = d_body.replace("`${e}", "`${uniqueId}")

o_body = seg[o_end:]
o_body = o_body.replace("O = ({ uniqueId: e = ``, ...t }) =>", "", 1)
o_body = re.sub(r"\$\{e\}", "${uniqueId}", o_body)
o_body = o_body.replace("`${e}", "`${uniqueId")

def clean(block: str) -> str:
    # normalise backticks to double quotes where they are plain strings
    block = re.sub(r"`([^`]*)`", lambda m: '"' + m.group(1).replace("${uniqueId}", "${uniqueId}") + '"'
                   if "${" not in m.group(1) else "`" + m.group(1) + "`", block)
    # React.createElement first arg is a string tag or component — fine as-is
    return block.strip()

out = body + clean(d_body) + "\n\nexport const GlassCode = ({ uniqueId = \"\", ...t }: GlassIconProps) =>\n\n" + clean(o_body) + "\n"

open(OUT, "w").write(out)
print("written", OUT, len(out), "bytes")
