const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/ResendCube-G-_j-8yu.js",
      "assets/rolldown-runtime-BWaJ3C7D.js",
      "assets/jsx-runtime-D_VUSgLJ.js",
      "assets/react-three-fiber.esm-DUF3absB.js",
      "assets/shim-D226tCsZ.js",
      "assets/scheduler-DcD9ksbN.js",
      "assets/CobeGlobe-BIFCHuIg.js",
      "assets/animate-DWvlvmUl.js",
      "assets/proxy-C1WP_itP.js",
      "assets/use-motion-value-9DmlGhxK.js",
      "assets/FlagIcons-eGwtedbh.js",
    ]),
) => i.map((i) => d[i]);
import { a as e } from "./rolldown-runtime-BWaJ3C7D.js";
import { ct as t, o as n, t as r } from "./jsx-runtime-D_VUSgLJ.js";
import { t as i } from "./gsap-Dm7UF3sG.js";
import { t as a, y as o } from "./proxy-C1WP_itP.js";
import { t as s } from "./Image-CwHwcu2j.js";
import { t as c } from "./preload-helper-7y9sWmk5.js";
import { t as l } from "./AnimatePresence-DWpXIFFb.js";
import { t as u } from "./createLucideIcon-BQTYI6x6.js";
import { t as d } from "./arrow-up-right-DPrSdGjs.js";
import { t as f } from "./confetti.module-CAXNRs-2.js";
import { t as p } from "./navigation-CwnPgtv4.js";
import { t as m } from "./ClientOnly-DHfUmzZ0.js";
import { n as h, r as g, t as _ } from "./FlagIcons-eGwtedbh.js";
import { t as v } from "./use-scroll-ywA-PGkn.js";
import { t as y } from "./use-transform-SySk1PbZ.js";
import { t as b } from "./use-spring-gNAEhcmF.js";
import { t as ee } from "./ProjectsSection-DRNDyoDA.js";
import { t as x } from "./AboutSection-SdZj8c7f.js";
import { t as S } from "./LiveTouch-DxYPrJ-z.js";
import { t as C } from "./Footer-CJUw6SFP.js";
var te = u(`mouse-pointer-2`, [
    [
      `path`,
      {
        d: `M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z`,
        key: `edeuup`,
      },
    ],
  ]),
  ne = { some: 0, all: 1 };
function re(e, t, { root: n, margin: r, amount: i = `some` } = {}) {
  let a = o(e),
    s = new WeakMap(),
    c = new IntersectionObserver(
      (e) => {
        e.forEach((e) => {
          let n = s.get(e.target);
          if (e.isIntersecting !== !!n) {
            if (e.isIntersecting) {
              let n = t(e.target, e);
              typeof n == `function`
                ? s.set(e.target, n)
                : c.unobserve(e.target);
            } else typeof n == `function` && (n(e), s.delete(e.target));
          }
        });
      },
      { root: n, rootMargin: r, threshold: typeof i == `number` ? i : ne[i] },
    );
  return (a.forEach((e) => c.observe(e)), () => c.disconnect());
}
var w = e(t(), 1);
function T(
  e,
  { root: t, margin: n, amount: r, once: i = !1, initial: a = !1 } = {},
) {
  let [o, s] = (0, w.useState)(a);
  return (
    (0, w.useEffect)(() => {
      if (!e.current || (i && o)) return;
      let a = () => (s(!0), i ? void 0 : () => s(!1)),
        c = { root: (t && t.current) || void 0, margin: n, amount: r };
      return re(e.current, a, c);
    }, [t, e, n, i, r]),
    o
  );
}
var E = ({ children: e, size: t = 24, width: n, height: r, title: i, ...a }) =>
    w.createElement(
      `svg`,
      {
        xmlns: `http://www.w3.org/2000/svg`,
        width: n || t,
        height: r || t,
        viewBox: `0 0 24 24`,
        ...a,
      },
      i && w.createElement(`title`, null, i),
      e,
    ),
  D = ({ uniqueId: e = ``, ...t }) =>
    w.createElement(
      E,
      { size: `24px`, ...t },
      w.createElement(
        `g`,
        { fill: `none`, className: `nc-icon-wrapper` },
        w.createElement(`path`, {
          d: `M12 17C14.5847 17 16.9636 17.2231 18.7285 17.6006C19.6067 17.7884 20.3823 18.0253 20.9561 18.3154C21.5239 18.6026 22 19 22 19.5C22 20 21.5239 20.3974 20.9561 20.6846C20.3823 20.9747 19.6067 21.2116 18.7285 21.3994C16.9636 21.7769 14.5847 22 12 22C9.41532 22 7.03636 21.7769 5.27148 21.3994C4.39327 21.2116 3.61767 20.9747 3.04395 20.6846C2.47608 20.3974 2 20 2 19.5C2 19 2.47608 18.6026 3.04395 18.3154C3.61767 18.0253 4.39327 17.7884 5.27148 17.6006C7.03636 17.2231 9.41532 17 12 17ZM12 4C14.7614 4 17 6.23858 17 9C17 11.7614 14.7614 14 12 14C9.23858 14 7 11.7614 7 9C7 6.23858 9.23858 4 12 4Z`,
          fill: `url(#${e}1752500502795-7643734_location_existing_0_3hck3s8is`,
          "data-glass": `origin`,
          mask: `url(#${e}1752500502795-7643734_location_mask_ftozeeca8`,
        }),
        w.createElement(`path`, {
          d: `M12 17C14.5847 17 16.9636 17.2231 18.7285 17.6006C19.6067 17.7884 20.3823 18.0253 20.9561 18.3154C21.5239 18.6026 22 19 22 19.5C22 20 21.5239 20.3974 20.9561 20.6846C20.3823 20.9747 19.6067 21.2116 18.7285 21.3994C16.9636 21.7769 14.5847 22 12 22C9.41532 22 7.03636 21.7769 5.27148 21.3994C4.39327 21.2116 3.61767 20.9747 3.04395 20.6846C2.47608 20.3974 2 20 2 19.5C2 19 2.47608 18.6026 3.04395 18.3154C3.61767 18.0253 4.39327 17.7884 5.27148 17.6006C7.03636 17.2231 9.41532 17 12 17ZM12 4C14.7614 4 17 6.23858 17 9C17 11.7614 14.7614 14 12 14C9.23858 14 7 11.7614 7 9C7 6.23858 9.23858 4 12 4Z`,
          fill: `url(#${e}1752500502795-7643734_location_existing_0_3hck3s8is`,
          "data-glass": `clone`,
          filter: `url(#${e}1752500502795-7643734_location_filter_ppvzl22s3`,
          clipPath: `url(#${e}1752500502795-7643734_location_clipPath_8jsp4u6i9`,
        }),
        w.createElement(`path`, {
          d: `M12 1C15.8041 1 19.9998 3.68995 20 8.59375C20 11.8252 18.0301 14.6669 16.2344 16.6074C15.3187 17.5969 14.4053 18.3973 13.7227 18.9502C13.5202 19.1142 13.3124 19.2741 13.1016 19.4307C12.4477 19.9161 11.5522 19.9163 10.8984 19.4307C10.6887 19.2749 10.4813 19.1154 10.2773 18.9502C9.59466 18.3973 8.68128 17.5969 7.76562 16.6074C5.96987 14.6669 4 11.8252 4 8.59375C4.00016 3.68995 8.1959 1 12 1ZM12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5Z`,
          fill: `url(#${e}1752500502795-7643734_location_existing_1_rnsdhx3ni`,
          "data-glass": `blur`,
        }),
        w.createElement(`path`, {
          d: `M12 1C15.8041 1 19.9998 3.68995 20 8.59375C20 11.8252 18.0301 14.6669 16.2344 16.6074C15.3187 17.5969 14.4053 18.3973 13.7227 18.9502C13.5202 19.1142 13.3124 19.2741 13.1016 19.4307C12.4477 19.9161 11.5522 19.9163 10.8984 19.4307C10.6887 19.2749 10.4813 19.1154 10.2773 18.9502C9.59466 18.3973 8.68128 17.5969 7.76562 16.6074C5.96987 14.6669 4 11.8252 4 8.59375C4.00016 3.68995 8.1959 1 12 1ZM12 1.75C8.48519 1.75 4.75015 4.21892 4.75 8.59375C4.75 11.5329 6.55505 14.1943 8.31641 16.0977C9.20127 17.0538 10.086 17.8301 10.749 18.3672C10.9432 18.5245 11.1426 18.6773 11.3457 18.8281C11.7339 19.1164 12.2658 19.1166 12.6543 18.8281C12.8583 18.6767 13.0582 18.5234 13.251 18.3672C13.914 17.8301 14.7987 17.0538 15.6836 16.0977C17.4449 14.1943 19.25 11.5329 19.25 8.59375C19.2498 4.21892 15.5148 1.75 12 1.75Z`,
          fill: `url(#${e}1752500502795-7643734_location_existing_2_m5o284vxa`,
        }),
        w.createElement(
          `defs`,
          null,
          w.createElement(
            `linearGradient`,
            {
              id: `${e}1752500502795-7643734_location_existing_0_3hck3s8is`,
              x1: `12`,
              y1: `0`,
              x2: `12`,
              y2: `25`,
              gradientUnits: `userSpaceOnUse`,
            },
            w.createElement(`stop`, {
              stopColor: `var(--nc-gradient-1-color-1,#575757)`,
            }),
            w.createElement(`stop`, {
              offset: `1`,
              stopColor: `var(--nc-gradient-1-color-2,#151515)`,
            }),
          ),
          w.createElement(
            `linearGradient`,
            {
              id: `${e}1752500502795-7643734_location_existing_1_rnsdhx3ni`,
              x1: `12`,
              y1: `1`,
              x2: `12`,
              y2: `19.795`,
              gradientUnits: `userSpaceOnUse`,
            },
            w.createElement(`stop`, {
              stopColor: `var(--nc-gradient-2-color-1,#E3E3E599)`,
            }),
            w.createElement(`stop`, {
              offset: `1`,
              stopColor: `var(--nc-gradient-2-color-2,#BBBBC099)`,
            }),
          ),
          w.createElement(
            `linearGradient`,
            {
              id: `${e}1752500502795-7643734_location_existing_2_m5o284vxa`,
              x1: `12`,
              y1: `1`,
              x2: `12`,
              y2: `11.884`,
              gradientUnits: `userSpaceOnUse`,
            },
            w.createElement(`stop`, { stopColor: `var(--nc-light,#fff)` }),
            w.createElement(`stop`, {
              offset: `1`,
              stopColor: `var(--nc-light,#fff)`,
              stopOpacity: `0`,
            }),
          ),
          w.createElement(
            `filter`,
            {
              id: `${e}1752500502795-7643734_location_filter_ppvzl22s3`,
              x: `-100%`,
              y: `-100%`,
              width: `400%`,
              height: `400%`,
              filterUnits: `objectBoundingBox`,
              primitiveUnits: `userSpaceOnUse`,
            },
            w.createElement(`feGaussianBlur`, {
              stdDeviation: `2`,
              x: `0%`,
              y: `0%`,
              width: `100%`,
              height: `100%`,
              in: `SourceGraphic`,
              edgeMode: `none`,
              result: `blur`,
            }),
          ),
          w.createElement(
            `clipPath`,
            { id: `${e}1752500502795-7643734_location_clipPath_8jsp4u6i9` },
            w.createElement(`path`, {
              d: `M12 1C15.8041 1 19.9998 3.68995 20 8.59375C20 11.8252 18.0301 14.6669 16.2344 16.6074C15.3187 17.5969 14.4053 18.3973 13.7227 18.9502C13.5202 19.1142 13.3124 19.2741 13.1016 19.4307C12.4477 19.9161 11.5522 19.9163 10.8984 19.4307C10.6887 19.2749 10.4813 19.1154 10.2773 18.9502C9.59466 18.3973 8.68128 17.5969 7.76562 16.6074C5.96987 14.6669 4 11.8252 4 8.59375C4.00016 3.68995 8.1959 1 12 1ZM12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5Z`,
              fill: `url(#${e}1752500502795-7643734_location_existing_1_rnsdhx3ni`,
            }),
          ),
          w.createElement(
            `mask`,
            { id: `${e}1752500502795-7643734_location_mask_ftozeeca8` },
            w.createElement(`rect`, {
              width: `100%`,
              height: `100%`,
              fill: `#FFF`,
            }),
            w.createElement(`path`, {
              d: `M12 1C15.8041 1 19.9998 3.68995 20 8.59375C20 11.8252 18.0301 14.6669 16.2344 16.6074C15.3187 17.5969 14.4053 18.3973 13.7227 18.9502C13.5202 19.1142 13.3124 19.2741 13.1016 19.4307C12.4477 19.9161 11.5522 19.9163 10.8984 19.4307C10.6887 19.2749 10.4813 19.1154 10.2773 18.9502C9.59466 18.3973 8.68128 17.5969 7.76562 16.6074C5.96987 14.6669 4 11.8252 4 8.59375C4.00016 3.68995 8.1959 1 12 1ZM12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5Z`,
              fill: `#000`,
            }),
          ),
        ),
      ),
    ),
  O = ({ uniqueId: e = ``, ...t }) =>
    w.createElement(
      E,
      { size: `24px`, ...t },
      w.createElement(
        `g`,
        { fill: `none`, className: `nc-icon-wrapper` },
        w.createElement(`path`, {
          d: `M1 8.34944C1 7.31285 1 6.79455 1.15365 6.33311C1.28957 5.92492 1.5117 5.55074 1.80496 5.23595C2.13648 4.8801 2.59149 4.63191 3.50151 4.13554L7.26767 2.08127C8.82638 1.23107 9.60573 0.805964 10.2428 0.883876C10.7987 0.951865 11.3007 1.24983 11.6265 1.70532C12 2.22728 12 3.11503 12 4.89053V12.6506C12 13.6872 12 14.2054 11.8463 14.6669C11.7104 15.0751 11.4883 15.4493 11.195 15.764C10.8635 16.1199 10.4085 16.3681 9.49849 16.8645L5.73233 18.9187C4.17362 19.7689 3.39427 20.194 2.75721 20.1161C2.20129 20.0481 1.69935 19.7502 1.37346 19.2947C1 18.7727 1 17.885 1 16.1095V8.34944Z`,
          fill: `url(#${e}1752500502765-1629809_app-stack_existing_0_7rc9rg3ep`,
          "data-glass": `origin`,
          mask: `url(#${e}1752500502765-1629809_app-stack_mask_r8fdhnnhy`,
        }),
        w.createElement(`path`, {
          d: `M1 8.34944C1 7.31285 1 6.79455 1.15365 6.33311C1.28957 5.92492 1.5117 5.55074 1.80496 5.23595C2.13648 4.8801 2.59149 4.63191 3.50151 4.13554L7.26767 2.08127C8.82638 1.23107 9.60573 0.805964 10.2428 0.883876C10.7987 0.951865 11.3007 1.24983 11.6265 1.70532C12 2.22728 12 3.11503 12 4.89053V12.6506C12 13.6872 12 14.2054 11.8463 14.6669C11.7104 15.0751 11.4883 15.4493 11.195 15.764C10.8635 16.1199 10.4085 16.3681 9.49849 16.8645L5.73233 18.9187C4.17362 19.7689 3.39427 20.194 2.75721 20.1161C2.20129 20.0481 1.69935 19.7502 1.37346 19.2947C1 18.7727 1 17.885 1 16.1095V8.34944Z`,
          fill: `url(#${e}1752500502765-1629809_app-stack_existing_0_7rc9rg3ep`,
          "data-glass": `clone`,
          filter: `url(#${e}1752500502765-1629809_app-stack_filter_fsjf1us0i`,
          clipPath: `url(#${e}1752500502765-1629809_app-stack_clipPath_fd5fidq46`,
        }),
        w.createElement(`path`, {
          d: `M6.5 9.84944C6.5 8.81285 6.5 8.29455 6.65365 7.83311C6.78957 7.42492 7.0117 7.05074 7.30496 6.73595C7.63648 6.3801 8.09149 6.13191 9.00151 5.63554L12.7677 3.58127C14.3264 2.73107 15.1057 2.30596 15.7428 2.38388C16.2987 2.45187 16.8007 2.74983 17.1265 3.20532C17.5 3.72728 17.5 4.61503 17.5 6.39053V14.1506C17.5 15.1872 17.5 15.7054 17.3463 16.1669C17.2104 16.5751 16.9883 16.9493 16.695 17.264C16.3635 17.6199 15.9085 17.8681 14.9985 18.3645L11.2323 20.4187C9.67362 21.2689 8.89427 21.694 8.25721 21.6161C7.70129 21.5481 7.19935 21.2502 6.87346 20.7947C6.5 20.2727 6.5 19.385 6.5 17.6095V9.84944Z`,
          fill: `url(#${e}1752500502765-1629809_app-stack_existing_1_1zg495t0r`,
          "data-glass": `blur`,
        }),
        w.createElement(`path`, {
          d: `M15.7432 2.38348C16.2989 2.45155 16.8011 2.7495 17.127 3.20477C17.5004 3.72671 17.5 4.61505 17.5 6.39032V14.1501C17.5 15.1865 17.5002 15.7053 17.3467 16.1667L17.291 16.3181C17.1535 16.6672 16.9517 16.9881 16.6953 17.2634L16.5645 17.3932C16.3449 17.5931 16.0654 17.7693 15.6572 17.9997H14.1006L14.6396 17.7057C15.5951 17.1846 15.9176 16.9983 16.1465 16.7526C16.3663 16.5166 16.5329 16.2354 16.6348 15.9294C16.7407 15.6109 16.75 15.2382 16.75 14.1501V6.39032C16.75 5.48807 16.7488 4.86287 16.7061 4.39618C16.663 3.92695 16.5853 3.73729 16.5166 3.6413C16.3129 3.35677 15.9987 3.1701 15.6514 3.12762C15.5341 3.11341 15.3305 3.13621 14.8984 3.32294C14.4683 3.50884 13.919 3.80693 13.127 4.23895L9.36035 6.29364C8.40497 6.81476 8.08241 7.00114 7.85352 7.24677C7.63365 7.48278 7.46718 7.76398 7.36523 8.07001C7.25922 8.38856 7.25 8.7611 7.25 9.8493V17.6091C7.25 17.7997 7.25147 17.9782 7.25195 18.1452C6.96284 18.2619 6.70849 18.445 6.50488 18.6745C6.50072 18.36 6.5 18.0067 6.5 17.6091V9.8493C6.5 8.81291 6.49969 8.2941 6.65332 7.8327C6.77227 7.47559 6.95742 7.14418 7.19824 6.85614L7.30469 6.73602C7.55334 6.46917 7.87195 6.2624 8.39941 5.96649L9.00195 5.63544L12.7676 3.58075C14.3262 2.73061 15.1061 2.30559 15.7432 2.38348Z`,
          fill: `url(#${e}1752500502765-1629809_app-stack_existing_2_nu478vkuo`,
        }),
        w.createElement(`path`, {
          d: `M12 11.3494C12 10.3128 12 9.79455 12.1537 9.33311C12.2896 8.92492 12.5117 8.55074 12.805 8.23595C13.1365 7.8801 13.5915 7.63191 14.5015 7.13554L18.2677 5.08127C19.8264 4.23107 20.6057 3.80596 21.2428 3.88388C21.7987 3.95187 22.3007 4.24983 22.6265 4.70532C23 5.22728 23 6.11503 23 7.89053V15.6506C23 16.6872 23 17.2054 22.8463 17.6669C22.7104 18.0751 22.4883 18.4493 22.195 18.764C21.8635 19.1199 21.4085 19.3681 20.4985 19.8645L16.7323 21.9187C15.1736 22.7689 14.3943 23.194 13.7572 23.1161C13.2013 23.0481 12.6993 22.7502 12.3735 22.2947C12 21.7727 12 20.885 12 19.1095V11.3494Z`,
          fill: `url(#${e}1752500502765-1629809_app-stack_existing_3_ufuzjtqyg`,
        }),
        w.createElement(
          `defs`,
          null,
          w.createElement(
            `linearGradient`,
            {
              id: `${e}1752500502765-1629809_app-stack_existing_0_7rc9rg3ep`,
              x1: `6.5`,
              y1: `-.5`,
              x2: `6.5`,
              y2: `21.5`,
              gradientUnits: `userSpaceOnUse`,
            },
            w.createElement(`stop`, {
              stopColor: `var(--nc-gradient-1-color-1,#575757)`,
            }),
            w.createElement(`stop`, {
              offset: `1`,
              stopColor: `var(--nc-gradient-1-color-2,#151515)`,
            }),
          ),
          w.createElement(
            `linearGradient`,
            {
              id: `${e}1752500502765-1629809_app-stack_existing_1_1zg495t0r`,
              x1: `12`,
              y1: `1`,
              x2: `12`,
              y2: `23`,
              gradientUnits: `userSpaceOnUse`,
            },
            w.createElement(`stop`, {
              stopColor: `var(--nc-gradient-2-color-1,#E3E3E599)`,
            }),
            w.createElement(`stop`, {
              offset: `1`,
              stopColor: `var(--nc-gradient-2-color-2,#BBBBC099)`,
            }),
          ),
          w.createElement(
            `linearGradient`,
            {
              id: `${e}1752500502765-1629809_app-stack_existing_2_nu478vkuo`,
              x1: `12`,
              y1: `2.375`,
              x2: `12`,
              y2: `17.5`,
              gradientUnits: `userSpaceOnUse`,
            },
            w.createElement(`stop`, {
              stopColor: `var(--nc-light,#fff)`,
              stopOpacity: `1`,
            }),
            w.createElement(`stop`, {
              offset: `1`,
              stopColor: `var(--nc-light,#fff)`,
              stopOpacity: `0`,
            }),
          ),
          w.createElement(
            `linearGradient`,
            {
              id: `${e}1752500502765-1629809_app-stack_existing_3_ufuzjtqyg`,
              x1: `17.5`,
              y1: `2.5`,
              x2: `17.5`,
              y2: `24.5`,
              gradientUnits: `userSpaceOnUse`,
            },
            w.createElement(`stop`, {
              stopColor: `var(--nc-gradient-1-color-1,#575757)`,
            }),
            w.createElement(`stop`, {
              offset: `1`,
              stopColor: `var(--nc-gradient-1-color-2,#151515)`,
            }),
          ),
          w.createElement(
            `filter`,
            {
              id: `${e}1752500502765-1629809_app-stack_filter_fsjf1us0i`,
              x: `-100%`,
              y: `-100%`,
              width: `400%`,
              height: `400%`,
              filterUnits: `objectBoundingBox`,
              primitiveUnits: `userSpaceOnUse`,
            },
            w.createElement(`feGaussianBlur`, {
              stdDeviation: `2`,
              x: `0%`,
              y: `0%`,
              width: `100%`,
              height: `100%`,
              in: `SourceGraphic`,
              edgeMode: `none`,
              result: `blur`,
            }),
          ),
          w.createElement(
            `clipPath`,
            { id: `${e}1752500502765-1629809_app-stack_clipPath_fd5fidq46` },
            w.createElement(`path`, {
              d: `M6.5 9.84944C6.5 8.81285 6.5 8.29455 6.65365 7.83311C6.78957 7.42492 7.0117 7.05074 7.30496 6.73595C7.63648 6.3801 8.09149 6.13191 9.00151 5.63554L12.7677 3.58127C14.3264 2.73107 15.1057 2.30596 15.7428 2.38388C16.2987 2.45187 16.8007 2.74983 17.1265 3.20532C17.5 3.72728 17.5 4.61503 17.5 6.39053V14.1506C17.5 15.1872 17.5 15.7054 17.3463 16.1669C17.2104 16.5751 16.9883 16.9493 16.695 17.264C16.3635 17.6199 15.9085 17.8681 14.9985 18.3645L11.2323 20.4187C9.67362 21.2689 8.89427 21.694 8.25721 21.6161C7.70129 21.5481 7.19935 21.2502 6.87346 20.7947C6.5 20.2727 6.5 19.385 6.5 17.6095V9.84944Z`,
              fill: `url(#${e}1752500502765-1629809_app-stack_existing_1_1zg495t0r`,
            }),
          ),
          w.createElement(
            `mask`,
            { id: `${e}1752500502765-1629809_app-stack_mask_r8fdhnnhy` },
            w.createElement(`rect`, {
              width: `100%`,
              height: `100%`,
              fill: `#FFF`,
            }),
            w.createElement(`path`, {
              d: `M6.5 9.84944C6.5 8.81285 6.5 8.29455 6.65365 7.83311C6.78957 7.42492 7.0117 7.05074 7.30496 6.73595C7.63648 6.3801 8.09149 6.13191 9.00151 5.63554L12.7677 3.58127C14.3264 2.73107 15.1057 2.30596 15.7428 2.38388C16.2987 2.45187 16.8007 2.74983 17.1265 3.20532C17.5 3.72728 17.5 4.61503 17.5 6.39053V14.1506C17.5 15.1872 17.5 15.7054 17.3463 16.1669C17.2104 16.5751 16.9883 16.9493 16.695 17.264C16.3635 17.6199 15.9085 17.8681 14.9985 18.3645L11.2323 20.4187C9.67362 21.2689 8.89427 21.694 8.25721 21.6161C7.70129 21.5481 7.19935 21.2502 6.87346 20.7947C6.5 20.2727 6.5 19.385 6.5 17.6095V9.84944Z`,
              fill: `#000`,
            }),
          ),
        ),
      ),
    ),
  k = r(),
  A = (0, w.memo)(() => {
    let e = (0, w.useRef)(null);
    return (
      (0, w.useLayoutEffect)(() => {
        let t = e.current;
        if (!t) return;
        let n = window.matchMedia(`(pointer: coarse)`).matches,
          r = i.context(() => {
            let e = i.utils.selector(t),
              r = i.timeline({ defaults: { ease: `expo.out` } });
            (r.fromTo(
              e(`.name-container`),
              { y: 100, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 2,
                delay: 0.3,
                onComplete: () => {
                  e(`.name-container`).forEach((e) =>
                    e.classList.add(`gsap-animated`),
                  );
                },
              },
            ),
              n
                ? r.fromTo(
                    e(`.tagline-part`),
                    { y: 20, opacity: 0 },
                    {
                      y: 0,
                      opacity: 1,
                      stagger: 0.2,
                      duration: 1.2,
                      onComplete: () => {
                        e(`.tagline-part`).forEach((e) =>
                          e.classList.add(`gsap-animated`),
                        );
                      },
                    },
                    `-=1.2`,
                  )
                : r.fromTo(
                    e(`.tagline-part`),
                    { y: 20, opacity: 0, filter: `blur(8px)` },
                    {
                      y: 0,
                      opacity: 1,
                      filter: `blur(0px)`,
                      stagger: 0.2,
                      duration: 1.5,
                      onComplete: () => {
                        (i.set(e(`.tagline-part`), { clearProps: `filter` }),
                          e(`.tagline-part`).forEach((e) =>
                            e.classList.add(`gsap-animated`),
                          ));
                      },
                    },
                    `-=1.2`,
                  ));
          }, t);
        return () => {
          (t.querySelectorAll(`.gsap-animated`).forEach((e) => {
            e.classList.remove(`gsap-animated`);
          }),
            r.revert());
        };
      }, []),
      (0, k.jsxs)(`div`, {
        ref: e,
        className: `flex flex-col items-center justify-center w-full z-10`,
        children: [
          (0, k.jsx)(`div`, {
            className: `name-container gsap-hero-title select-none`,
            children: (0, k.jsx)(`h1`, {
              className: `text-[16vw] font-black leading-none text-neutral-900 dark:text-white tracking-[-0.05em] uppercase`,
              children: `Parth`,
            }),
          }),
          (0, k.jsxs)(`div`, {
            className: `mt-8 text-center space-y-4`,
            children: [
              (0, k.jsx)(`p`, {
                className: `tagline-part gsap-hero-tagline text-sm md:text-xl tracking-[0.4em] uppercase text-neutral-500 dark:text-white/40`,
                children: `I design and build products that`,
              }),
              (0, k.jsx)(`p`, {
                className: `tagline-part gsap-hero-tagline font-serif text-4xl md:text-7xl italic text-neutral-900 dark:text-white lowercase leading-tight`,
                children: `deliver real impact.`,
              }),
            ],
          }),
        ],
      })
    );
  });
A.displayName = `HeroContent`;
var j = (0, w.memo)(() =>
  (0, k.jsxs)(`a`, {
    href: `https://ui.wensity.com`,
    target: `_blank`,
    rel: `noopener noreferrer`,
    "aria-label": `Visit Wensity UI`,
    className: `x-pill group relative inline-flex rounded-full p-px overflow-hidden animate-fade-up`,
    children: [
      (0, k.jsx)(`span`, {
        "aria-hidden": `true`,
        className: `absolute inset-[-200%] animate-spin-border`,
        style: {
          background: `conic-gradient(from 0deg, transparent 0%, transparent 30%, #ff8000 42%, #ff00cc 55%, #0044ff 65%, transparent 70%, transparent 100%)`,
        },
      }),
      (0, k.jsx)(`span`, {
        "aria-hidden": `true`,
        className: `absolute inset-px rounded-full bg-white dark:bg-neutral-950`,
      }),
      (0, k.jsxs)(`span`, {
        className: `relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-neutral-600 dark:text-white/60 transition-colors duration-200 group-hover:text-neutral-900 dark:group-hover:text-white`,
        children: [
          (0, k.jsx)(`span`, { children: `Visit Wensity UI` }),
          (0, k.jsxs)(`svg`, {
            viewBox: `0 0 64 64`,
            "aria-hidden": `true`,
            className: `h-3.5 w-3.5 flex-shrink-0 text-neutral-900 dark:text-white`,
            children: [
              (0, k.jsx)(`path`, {
                d: `M12 44L28 12H44L28 44H12Z`,
                fill: `currentColor`,
              }),
              (0, k.jsx)(`path`, {
                d: `M20 52L36 20H52L36 52H20Z`,
                fill: `#cd1c18`,
              }),
            ],
          }),
          (0, k.jsx)(`svg`, {
            viewBox: `0 0 16 16`,
            "aria-hidden": `true`,
            className: `h-3 w-3 fill-current opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0.5`,
            children: (0, k.jsx)(`path`, {
              fillRule: `evenodd`,
              d: `M6.22 3.22a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 0 1 0-1.06Z`,
            }),
          }),
        ],
      }),
    ],
  }),
);
j.displayName = `XFollowPill`;
var M = (0, w.memo)(() =>
  (0, k.jsxs)(`div`, {
    className: `w-full flex justify-between items-end z-30 pointer-events-none`,
    style: { marginBottom: `1rem` },
    children: [
      (0, k.jsxs)(`div`, {
        className: `flex flex-col items-center gap-3`,
        children: [
          (0, k.jsx)(D, {
            size: 20,
            uniqueId: `hero-location-`,
            style: {
              "--nc-gradient-1-color-1": `#22c55e`,
              "--nc-gradient-1-color-2": `#15803d`,
            },
          }),
          (0, k.jsxs)(`div`, {
            className: `text-xs md:text-sm tracking-wider uppercase text-center`,
            style: { fontFamily: `var(--font-clash), sans-serif` },
            children: [
              (0, k.jsx)(`span`, {
                className: `text-neutral-900 dark:text-white font-medium`,
                children: `BASED IN Noida,`,
              }),
              (0, k.jsx)(`br`, {}),
              (0, k.jsx)(`span`, {
                className: `text-neutral-500 dark:text-white/50`,
                children: `INDIA`,
              }),
            ],
          }),
        ],
      }),
      (0, k.jsxs)(`div`, {
        className: `flex flex-col items-center gap-3`,
        children: [
          (0, k.jsx)(O, {
            size: 20,
            uniqueId: `hero-stack-`,
            style: {
              "--nc-gradient-1-color-1": `#3b82f6`,
              "--nc-gradient-1-color-2": `#1d4ed8`,
            },
          }),
          (0, k.jsxs)(`div`, {
            className: `text-xs md:text-sm tracking-wider uppercase text-center`,
            style: { fontFamily: `var(--font-clash), sans-serif` },
            children: [
              (0, k.jsx)(`span`, {
                className: `text-neutral-900 dark:text-white font-medium`,
                children: `Full Stack Dev,`,
              }),
              (0, k.jsx)(`br`, {}),
              (0, k.jsx)(`span`, {
                className: `text-neutral-500 dark:text-white/50`,
                children: `& DESIGNER`,
              }),
            ],
          }),
        ],
      }),
    ],
  }),
);
M.displayName = `BottomInterface`;
var ie = () => {
    let e = (0, w.useRef)(null);
    return (
      (0, w.useEffect)(() => {
        if (
          window.matchMedia(`(prefers-reduced-motion: reduce)`).matches ||
          !e.current
        )
          return;
        let t = i.context(() => {
          let t = i.utils.selector(e),
            n = i.quickSetter(t(`.name-container`), `letterSpacing`, `em`),
            r = null,
            a = (e) => {
              r ||= requestAnimationFrame(() => {
                let { clientX: t } = e,
                  i = (t / window.innerWidth - 0.5) * 100,
                  a = -0.05 + Math.abs(i * 0.001);
                (n(a), (r = null));
              });
            };
          return (
            window.addEventListener(`mousemove`, a, { passive: !0 }),
            () => {
              (window.removeEventListener(`mousemove`, a),
                r && cancelAnimationFrame(r));
            }
          );
        }, e);
        return () => t.revert();
      }, []),
      (0, k.jsxs)(`section`, {
        ref: e,
        className: `relative h-[100dvh] w-full bg-neutral-50 dark:bg-[#000000] overflow-hidden flex flex-col justify-between`,
        style: { padding: `6rem 3rem 3rem 3rem` },
        children: [
          (0, k.jsx)(`div`, { className: `w-full` }),
          (0, k.jsx)(`div`, {
            className: `absolute top-32 md:top-28 left-1/2 -translate-x-1/2 z-20`,
            children: (0, k.jsx)(j, {}),
          }),
          (0, k.jsx)(A, {}),
          (0, k.jsx)(M, {}),
        ],
      })
    );
  },
  N = (0, w.memo)(() => {
    let [e, t] = (0, w.useState)(``),
      [n, r] = (0, w.useState)(!1),
      [i, o] = (0, w.useState)(null),
      l = (0, w.useRef)(!1);
    return (
      (0, w.useEffect)(() => {
        let e = () => {
          t(
            new Date().toLocaleTimeString(`en-US`, {
              hour12: !0,
              hour: `2-digit`,
              minute: `2-digit`,
            }),
          );
        };
        e();
        let n = setInterval(e, 1e3);
        return () => clearInterval(n);
      }, []),
      (0, w.useEffect)(() => {
        let e = window.matchMedia(`(min-width: 1024px)`),
          t = (e) => {
            (r(e),
              e &&
                !l.current &&
                ((l.current = !0),
                c(
                  () =>
                    import(`./ResendCube-G-_j-8yu.js`).then((e) =>
                      o(() => e.ResendCube),
                    ),
                  __vite__mapDeps([0, 1, 2, 3, 4, 5]),
                )));
          };
        t(e.matches);
        let n = (e) => t(e.matches);
        return (
          e.addEventListener(`change`, n),
          () => e.removeEventListener(`change`, n)
        );
      }, []),
      (0, k.jsxs)(`div`, {
        className: `relative w-full min-h-[340px] h-auto lg:absolute lg:left-[2.67%] lg:top-[3.56%] lg:w-[21.83%] lg:h-[44%]
            flex flex-col p-6 sm:p-8 overflow-hidden group`,
        children: [
          !n &&
            (0, k.jsxs)(`div`, {
              className: `absolute inset-0 rounded-[24px] overflow-hidden pointer-events-none`,
              "aria-hidden": `true`,
              children: [
                (0, k.jsx)(s, {
                  src: `/images/mobile_cube.jpeg`,
                  alt: ``,
                  fill: !0,
                  sizes: `(max-width: 1023px) 100vw, 0px`,
                  className: `object-cover object-center saturate-125`,
                }),
                (0, k.jsx)(`div`, {
                  className: `absolute inset-0 bg-gradient-to-b from-black/0 via-black/15 to-black/35`,
                }),
              ],
            }),
          (0, k.jsx)(`div`, {
            className: `absolute inset-0 border border-black/10 dark:border-white/10 rounded-[24px] bg-white/5 dark:bg-transparent pointer-events-none transition-colors duration-500 group-hover:border-black/20 dark:group-hover:border-white/20 shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]`,
          }),
          (0, k.jsxs)(`div`, {
            className: `relative z-10 flex flex-col gap-1 mb-3`,
            children: [
              (0, k.jsxs)(`h1`, {
                className: `font-outfit text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-white tracking-tight leading-none`,
                children: [
                  `Parth `,
                  (0, k.jsx)(`span`, {
                    className: `text-neutral-400 dark:text-white/40 font-serif italic font-normal`,
                    children: `Sharma`,
                  }),
                ],
              }),
              (0, k.jsxs)(`div`, {
                className: `flex items-center gap-2 mt-2 text-neutral-500 dark:text-white/40`,
                children: [
                  (0, k.jsx)(D, { size: 12, uniqueId: `identity-location-` }),
                  (0, k.jsxs)(`span`, {
                    className: `font-outfit text-xs uppercase tracking-wider font-medium`,
                    children: [`Noida, IN • `, e],
                  }),
                ],
              }),
            ],
          }),
          n &&
            (0, k.jsx)(`div`, {
              className: `relative z-10 flex-1 flex items-center justify-center py-2 min-h-[260px]`,
              children: i && (0, k.jsx)(i, {}),
            }),
          (0, k.jsxs)(`div`, {
            className: `relative z-10 flex justify-center gap-3 pt-3 mt-auto border-t border-black/5 dark:border-white/5`,
            children: [
              (0, k.jsx)(a.a, {
                href: `https://linkedin.com/in/ksparth128`,
                rel: `noopener noreferrer`,
                target: `_blank`,
                className: `text-black dark:text-neutral-300 transition-colors`,
                whileHover: {
                  scale: 1.2,
                  color: `#0A66C2`,
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.3 },
                },
                whileTap: { scale: 0.9 },
                children: (0, k.jsxs)(`svg`, {
                  fill: `none`,
                  height: `20`,
                  stroke: `currentColor`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `1.5`,
                  viewBox: `0 0 24 24`,
                  width: `20`,
                  children: [
                    (0, k.jsx)(`path`, {
                      d: `M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z`,
                    }),
                    (0, k.jsx)(`rect`, {
                      height: `12`,
                      width: `4`,
                      x: `2`,
                      y: `9`,
                    }),
                    (0, k.jsx)(`circle`, { cx: `4`, cy: `4`, r: `2` }),
                  ],
                }),
              }),
              (0, k.jsx)(a.a, {
                href: `https://github.com/ksparth12`,
                rel: `noopener noreferrer`,
                target: `_blank`,
                className: `text-black dark:text-neutral-300 transition-colors`,
                whileHover: {
                  scale: 1.2,
                  color: `rgb(34 197 94)`,
                  rotate: [0, -10, 10, 0],
                  transition: { duration: 0.3 },
                },
                whileTap: { scale: 0.9 },
                children: (0, k.jsxs)(`svg`, {
                  fill: `none`,
                  height: `20`,
                  stroke: `currentColor`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `1.5`,
                  viewBox: `0 0 24 24`,
                  width: `20`,
                  children: [
                    (0, k.jsx)(`path`, {
                      d: `M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4`,
                    }),
                    (0, k.jsx)(`path`, { d: `M9 18c-4.51 2-5-2-7-2` }),
                  ],
                }),
              }),
              (0, k.jsx)(a.a, {
                href: `https://x.com/ksparth12`,
                rel: `noopener noreferrer`,
                target: `_blank`,
                className: `text-black dark:text-neutral-300 transition-colors`,
                whileHover: {
                  scale: 1.2,
                  color: `#1DA1F2`,
                  rotate: [0, 5, -5, 0],
                  y: [-2, 0],
                  transition: { duration: 0.3 },
                },
                whileTap: { scale: 0.9 },
                children: (0, k.jsx)(`svg`, {
                  fill: `none`,
                  height: `20`,
                  stroke: `currentColor`,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: `1.5`,
                  viewBox: `0 0 24 24`,
                  width: `20`,
                  children: (0, k.jsx)(`path`, {
                    d: `M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z`,
                  }),
                }),
              }),
            ],
          }),
        ],
      })
    );
  }),
  P = (0, w.memo)(() => {
    let e = (0, w.useRef)(null),
      [t, n] = (0, w.useState)(!1),
      [r, i] = (0, w.useState)(0),
      o = (0, w.useMemo)(
        () => [
          {
            label: `Motion`,
            title: `Micro-interactions`,
            description: `Subtle movement that confirms intent — never distracting.`,
          },
          {
            label: `Type`,
            title: `Typography`,
            description: `Clean hierarchy and rhythm for effortless scanning.`,
          },
          {
            label: `Feedback`,
            title: `Responsiveness`,
            description: `Every hover, click, and focus gets a crisp response.`,
          },
          {
            label: `Craft`,
            title: `Attention to detail`,
            description: `Polish lives in the edges: spacing, timing, and states.`,
          },
        ],
        [],
      ),
      s = o[r] ?? o[0];
    return (0, k.jsxs)(`div`, {
      ref: e,
      onMouseEnter: () => n(!0),
      onMouseLeave: () => n(!1),
      className: `relative w-full h-auto min-h-[340px] lg:absolute lg:left-[26.83%] lg:top-[3.56%] lg:w-[46.33%] lg:h-[44%] isolate rounded-[24px] overflow-hidden group flex flex-col justify-between`,
      children: [
        (0, k.jsx)(`div`, {
          className: `absolute inset-0 border border-black/10 dark:border-white/10 rounded-[24px] bg-white/5 dark:bg-transparent transition-colors duration-500 group-hover:border-black/20 dark:group-hover:border-white/20 shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)] pointer-events-none`,
        }),
        (0, k.jsx)(`div`, {
          className: `hidden lg:block absolute left-[20.68%] top-[64.39%] w-[58.63%] h-[82.32%] rounded-full bg-neutral-50 dark:bg-black border border-black/10 dark:border-white/10`,
        }),
        (0, k.jsxs)(`div`, {
          className: `relative z-20 w-full h-full p-6 lg:px-8 lg:pt-8 flex flex-col lg:flex-row`,
          children: [
            (0, k.jsxs)(`div`, {
              className: `flex-1 flex flex-col justify-start pt-2`,
              children: [
                (0, k.jsxs)(`div`, {
                  className: `flex items-center gap-2 mb-4`,
                  children: [
                    (0, k.jsx)(`div`, {
                      className: `flex items-center justify-center size-8 rounded-full border border-black/10 dark:border-white/10 bg-white/50 dark:bg-transparent`,
                      children: (0, k.jsx)(te, {
                        size: 12,
                        className: `text-neutral-600 dark:text-white/70`,
                      }),
                    }),
                    (0, k.jsxs)(`div`, {
                      className: `flex flex-col`,
                      children: [
                        (0, k.jsx)(`span`, {
                          className: `hidden lg:block text-[10px] tracking-[0.2em] uppercase text-neutral-500 dark:text-white/50 font-outfit`,
                          children: `Detail-driven UI`,
                        }),
                        (0, k.jsx)(`span`, {
                          className: `lg:hidden text-[10px] tracking-[0.2em] uppercase text-neutral-500 dark:text-white/50 font-outfit`,
                          children: `UI Philosophy`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, k.jsxs)(a.h2, {
                  initial: !1,
                  animate: { letterSpacing: t ? `-0.02em` : `-0.01em` },
                  transition: { duration: 0.25, ease: `easeOut` },
                  className: `text-neutral-900 dark:text-white font-outfit text-2xl lg:text-3xl xl:text-4xl font-bold leading-[1.1] tracking-tight mb-3`,
                  children: [
                    `Interfaces`,
                    (0, k.jsx)(`br`, {}),
                    (0, k.jsx)(`span`, {
                      className: `font-serif italic font-light text-neutral-500 dark:text-white/40`,
                      children: `you can feel.`,
                    }),
                  ],
                }),
                (0, k.jsx)(l, {
                  mode: `wait`,
                  children: (0, k.jsx)(
                    a.p,
                    {
                      initial: { opacity: 0, y: 4 },
                      animate: { opacity: 1, y: 0 },
                      exit: { opacity: 0, y: -4 },
                      transition: { duration: 0.18, ease: `easeOut` },
                      className: `text-sm lg:text-xs text-neutral-500 dark:text-white/55 max-w-[32ch] lg:max-w-[28ch] leading-relaxed mb-6 lg:mb-0`,
                      children: t
                        ? `I strive to create digital experiences that feel organic and human, where every pixel has a purpose.`
                        : `I sweat spacing, timing, and feedback — the tiny stuff.`,
                    },
                    t ? `hover` : `idle`,
                  ),
                }),
              ],
            }),
            (0, k.jsxs)(`div`, {
              className: `flex-none lg:flex-1 flex flex-col items-start lg:items-end pt-2 pr-0 lg:pr-4`,
              children: [
                (0, k.jsx)(a.div, {
                  initial: !1,
                  animate: { opacity: t ? 1 : 0.6 },
                  className: `hidden sm:flex flex-col items-end gap-2 mb-6 self-end`,
                  children: (0, k.jsxs)(`div`, {
                    className: `flex items-center gap-2 text-neutral-500 dark:text-white/45`,
                    children: [
                      (0, k.jsx)(`span`, {
                        className: `text-[10px] uppercase tracking-[0.2em] font-outfit`,
                        children: `Philosophy`,
                      }),
                      (0, k.jsx)(`svg`, {
                        width: `12`,
                        height: `12`,
                        viewBox: `0 0 24 24`,
                        fill: `currentColor`,
                        className: `text-neutral-500 dark:text-white/35`,
                        children: (0, k.jsx)(`path`, {
                          d: `M12 0L14.595 9.405L24 12L14.595 14.595L12 24L9.405 14.595L0 12L9.405 9.405L12 0Z`,
                        }),
                      }),
                    ],
                  }),
                }),
                (0, k.jsx)(`div`, {
                  className: `flex flex-col items-start lg:items-end gap-2 mb-4 w-full lg:w-auto`,
                  children: (0, k.jsx)(`div`, {
                    className: `relative flex flex-wrap lg:flex-nowrap justify-start lg:justify-end gap-2 lg:gap-1.5 w-full`,
                    children: o.map((e, t) => {
                      let n = t === r,
                        o = [
                          {
                            hoverBg: `bg-purple-600`,
                            activeText: `text-purple-600 dark:text-purple-400`,
                          },
                          {
                            hoverBg: `bg-blue-600`,
                            activeText: `text-blue-600 dark:text-blue-400`,
                          },
                          {
                            hoverBg: `bg-green-600`,
                            activeText: `text-green-600 dark:text-green-400`,
                          },
                          {
                            hoverBg: `bg-orange-600`,
                            activeText: `text-orange-600 dark:text-orange-400`,
                          },
                        ],
                        s = o[t % o.length];
                      return (0, k.jsxs)(
                        a.button,
                        {
                          type: `button`,
                          onClick: () => i(t),
                          whileHover: { y: -2 },
                          whileTap: { y: 0, scale: 0.98 },
                          className: `group/btn relative rounded-full border px-3 lg:px-2.5 py-1.5 lg:py-1 text-xs lg:text-[10px] font-outfit tracking-wide overflow-hidden transition-all duration-300 whitespace-nowrap ${n ? `border-neutral-200 dark:border-white/25 ${s.activeText}` : `border-black/10 dark:border-white/10 text-neutral-500 dark:text-white/60`}`,
                          children: [
                            (0, k.jsx)(`div`, {
                              className: `absolute inset-0 ${s.hoverBg} translate-y-full group-hover/btn:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)]`,
                            }),
                            (0, k.jsx)(`span`, {
                              className: `relative z-10 group-hover/btn:text-white transition-colors duration-300`,
                              children: e.label,
                            }),
                            n &&
                              (0, k.jsx)(a.span, {
                                layoutId: `mission-active-pill`,
                                className: `absolute inset-0 rounded-full bg-white/5`,
                                transition: {
                                  type: `spring`,
                                  stiffness: 500,
                                  damping: 40,
                                },
                              }),
                          ],
                        },
                        e.label,
                      );
                    }),
                  }),
                }),
                (0, k.jsx)(l, {
                  mode: `wait`,
                  children: (0, k.jsxs)(
                    a.div,
                    {
                      initial: { opacity: 0, x: 10 },
                      animate: { opacity: 1, x: 0 },
                      exit: { opacity: 0, x: -10 },
                      transition: { duration: 0.2 },
                      className: `text-left lg:text-right w-full lg:max-w-[200px]`,
                      children: [
                        (0, k.jsx)(`div`, {
                          className: `text-neutral-900 dark:text-white font-outfit text-sm font-semibold tracking-tight mb-1`,
                          children: s.title,
                        }),
                        (0, k.jsx)(`div`, {
                          className: `text-xs lg:text-[11px] text-neutral-500 dark:text-white/50 leading-relaxed`,
                          children: s.description,
                        }),
                      ],
                    },
                    s.title,
                  ),
                }),
              ],
            }),
          ],
        }),
      ],
    });
  }),
  F = (0, w.memo)(() => {
    let [e, t] = (0, w.useState)(!1),
      [n, r] = (0, w.useState)(!1),
      [i, o] = (0, w.useState)(!1),
      s = `hello@parthh.in`;
    return (0, k.jsxs)(`div`, {
      onMouseEnter: () => t(!0),
      onMouseLeave: () => t(!1),
      className: `relative w-full min-h-[340px] h-auto lg:absolute lg:left-[75.50%] lg:top-[3.56%] lg:w-[21.83%] lg:h-[44%]
            border border-black/10 dark:border-white/20 rounded-[24px] bg-white/5 dark:bg-transparent backdrop-blur-3xl
            flex flex-col justify-between p-6 sm:p-8 overflow-hidden
            transition-all duration-500 hover:border-black/20 dark:hover:border-white/50 group
            shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]`,
      children: [
        (0, k.jsxs)(`div`, {
          className: `relative z-10 flex justify-between items-start`,
          children: [
            (0, k.jsx)(`div`, {
              className: `w-12 h-12`,
              children: (0, k.jsxs)(`svg`, {
                width: `40`,
                height: `40`,
                viewBox: `0 0 40 40`,
                fill: `none`,
                children: [
                  (0, k.jsx)(`circle`, {
                    cx: `20`,
                    cy: `20`,
                    r: `19`,
                    className: `stroke-neutral-300 dark:stroke-white`,
                    strokeOpacity: `0.1`,
                    strokeWidth: `1`,
                  }),
                  (0, k.jsx)(a.path, {
                    d: `M10 20C10 14.4772 14.4772 10 20 10C25.5228 10 30 14.4772 30 20`,
                    className: `stroke-neutral-900 dark:stroke-white`,
                    strokeWidth: `1.5`,
                    strokeLinecap: `round`,
                    initial: { pathLength: 0.3, opacity: 0.4 },
                    animate: { pathLength: e ? 1 : 0.3, opacity: e ? 1 : 0.4 },
                  }),
                  (0, k.jsx)(a.path, {
                    d: `M30 20C30 25.5228 25.5228 30 20 30C14.4772 30 10 25.5228 10 20`,
                    className: `stroke-neutral-900 dark:stroke-white`,
                    strokeWidth: `1.5`,
                    strokeLinecap: `round`,
                    initial: { pathLength: 0.3, opacity: 0.1 },
                    animate: {
                      pathLength: e ? 1 : 0.3,
                      opacity: e ? 0.3 : 0.1,
                    },
                  }),
                  (0, k.jsx)(`circle`, {
                    cx: `20`,
                    cy: `20`,
                    r: `3`,
                    className: `fill-neutral-900 dark:fill-white`,
                  }),
                ],
              }),
            }),
            (0, k.jsxs)(p, {
              className: `group/badge flex w-fit items-center gap-2 rounded-full border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900/50 px-3 py-1.5 font-semibold text-neutral-600 dark:text-neutral-300 text-xs transition-all hover:bg-neutral-200 dark:hover:bg-neutral-900 font-outfit`,
              href: `/book-call`,
              children: [
                (0, k.jsxs)(`span`, {
                  className: `relative flex size-2`,
                  children: [
                    (0, k.jsx)(`span`, {
                      className: `absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75`,
                    }),
                    (0, k.jsx)(`span`, {
                      className: `relative inline-flex size-2 rounded-full bg-green-500`,
                    }),
                  ],
                }),
                `Available for work`,
              ],
            }),
          ],
        }),
        (0, k.jsxs)(`div`, {
          className: `relative z-10 -mt-4 flex flex-col gap-4`,
          children: [
            (0, k.jsxs)(`h3`, {
              className: `text-2xl font-black text-neutral-900 dark:text-white uppercase tracking-tighter leading-[1.1]`,
              children: [
                `Let's build something `,
                (0, k.jsx)(`br`, {}),
                (0, k.jsx)(`span`, {
                  className: `font-serif italic font-light text-neutral-400 dark:text-white/40 lowercase tracking-normal leading-none`,
                  children: `that actually works.`,
                }),
              ],
            }),
            (0, k.jsxs)(`div`, {
              onClick: (e) => {
                (navigator.clipboard.writeText(s), r(!0));
                let t = e.currentTarget.getBoundingClientRect();
                (f({
                  particleCount: 30,
                  spread: 50,
                  origin: {
                    x: (t.left + t.width / 2) / window.innerWidth,
                    y: (t.top + t.height / 2) / window.innerHeight,
                  },
                  colors: [`#ffffff`, `#16a34a`],
                  shapes: [`square`],
                  scalar: 0.5,
                }),
                  setTimeout(() => r(!1), 2500));
              },
              onMouseEnter: () => o(!0),
              onMouseLeave: () => o(!1),
              className: `cursor-pointer group/email inline-block w-full border-t border-black/10 dark:border-white/10 pt-6`,
              children: [
                (0, k.jsxs)(`div`, {
                  className: `flex items-center gap-3`,
                  children: [
                    (0, k.jsx)(`div`, {
                      className: `flex-shrink-0`,
                      children: (0, k.jsxs)(`svg`, {
                        width: `32`,
                        height: `32`,
                        viewBox: `0 0 32 32`,
                        fill: `none`,
                        className: `overflow-visible`,
                        children: [
                          (0, k.jsx)(a.path, {
                            d: `M16 8 L23 12 L23 20 L16 24 L9 20 L9 12 Z`,
                            className: `stroke-neutral-900 dark:stroke-white`,
                            strokeWidth: `1.5`,
                            fill: `none`,
                            strokeLinecap: `round`,
                            strokeLinejoin: `round`,
                            initial: { rotate: 0, opacity: 0.4 },
                            animate: {
                              rotate: i ? 360 : 0,
                              opacity: i ? 1 : 0.4,
                              strokeWidth: i ? 2 : 1.5,
                            },
                            transition: {
                              rotate: {
                                duration: 3,
                                repeat: i ? 1 / 0 : 0,
                                ease: `linear`,
                              },
                              opacity: { duration: 0.3 },
                              strokeWidth: { duration: 0.3 },
                            },
                            style: { transformOrigin: `16px 16px` },
                          }),
                          (0, k.jsx)(a.circle, {
                            cx: `16`,
                            cy: `16`,
                            r: `3`,
                            initial: {
                              fill: `rgba(255,255,255,0.6)`,
                              scale: 1,
                            },
                            animate: {
                              fill: i
                                ? [
                                    `rgba(59,130,246,1)`,
                                    `rgba(139,92,246,1)`,
                                    `rgba(236,72,153,1)`,
                                    `rgba(59,130,246,1)`,
                                  ]
                                : `rgba(255,255,255,0.6)`,
                              scale: i ? [1, 1.3, 1] : 1,
                            },
                            className: `fill-neutral-400 dark:fill-white/60`,
                            transition: {
                              fill: {
                                duration: 2,
                                repeat: i ? 1 / 0 : 0,
                                ease: `linear`,
                              },
                              scale: { duration: 0.8, repeat: i ? 1 / 0 : 0 },
                            },
                            style: { transformOrigin: `16px 16px` },
                          }),
                          (0, k.jsxs)(`defs`, {
                            children: [
                              (0, k.jsxs)(`linearGradient`, {
                                id: `ray-gradient`,
                                x1: `0%`,
                                y1: `0%`,
                                x2: `100%`,
                                y2: `100%`,
                                children: [
                                  (0, k.jsx)(`stop`, {
                                    offset: `0%`,
                                    stopColor: `#3b82f6`,
                                  }),
                                  (0, k.jsx)(`stop`, {
                                    offset: `50%`,
                                    stopColor: `#8b5cf6`,
                                  }),
                                  (0, k.jsx)(`stop`, {
                                    offset: `100%`,
                                    stopColor: `#ec4899`,
                                  }),
                                ],
                              }),
                              (0, k.jsxs)(`linearGradient`, {
                                id: `glow-gradient`,
                                x1: `0%`,
                                y1: `0%`,
                                x2: `100%`,
                                y2: `100%`,
                                children: [
                                  (0, k.jsx)(`stop`, {
                                    offset: `0%`,
                                    stopColor: `#3b82f6`,
                                    stopOpacity: `0.5`,
                                  }),
                                  (0, k.jsx)(`stop`, {
                                    offset: `100%`,
                                    stopColor: `#ec4899`,
                                    stopOpacity: `0.5`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    (0, k.jsxs)(`div`, {
                      className: `relative py-2 flex-1`,
                      children: [
                        (0, k.jsx)(`p`, {
                          className: `text-[25px] text-neutral-900 dark:text-white tracking-tight flex overflow-hidden font-cabinet font-bold`,
                          children: s
                            .split(``)
                            .map((e, t) =>
                              (0, k.jsx)(
                                a.span,
                                {
                                  animate: {
                                    y: i ? [-2, 2, -2] : 0,
                                    scale: i ? [1, 1.05, 1] : 1,
                                  },
                                  transition: {
                                    delay: t * 0.03,
                                    duration: 0.5,
                                    ease: `easeInOut`,
                                  },
                                  className: `inline-block`,
                                  children: e,
                                },
                                t,
                              ),
                            ),
                        }),
                        (0, k.jsx)(a.div, {
                          initial: { scaleX: 0 },
                          animate: { scaleX: +!!i },
                          transition: { duration: 0.4, ease: `easeOut` },
                          className: `absolute bottom-0 left-0 w-[75%] h-[3px] rounded-full origin-left bg-gradient-animated`,
                        }),
                        (0, k.jsx)(a.div, {
                          initial: { opacity: 0 },
                          animate: { opacity: i ? 0.3 : 0 },
                          transition: { duration: 0.3 },
                          className: `absolute -inset-2 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-xl pointer-events-none`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, k.jsx)(`div`, {
                  className: `flex items-center gap-2 mt-3 ml-[44px]`,
                  children: (0, k.jsx)(l, {
                    mode: `wait`,
                    children: (0, k.jsx)(
                      a.p,
                      {
                        initial: { opacity: 0, y: 5 },
                        animate: { opacity: 1, y: 0 },
                        exit: { opacity: 0, y: -5 },
                        transition: { duration: 0.2 },
                        className: `text-[9px] uppercase tracking-[0.5em] font-medium min-h-[1em] ${n ? `text-green-600` : `text-neutral-400 dark:text-white/30`}`,
                        children: n
                          ? `✓ Copied to clipboard`
                          : `Tap to copy email`,
                      },
                      n ? `copied` : `default`,
                    ),
                  }),
                }),
              ],
            }),
          ],
        }),
        (0, k.jsx)(`div`, {
          className: `relative z-10 flex justify-center lg:block`,
          children: (0, k.jsxs)(`button`, {
            onClick: () => window.open(`mailto:${s}`),
            className: `group/btn relative w-fit px-6 lg:px-0 lg:w-full h-10 lg:h-12 rounded-[10px]
                        bg-neutral-900 dark:bg-white
                        shadow-[0_4px_0_0_rgba(0,0,0,0.25)] dark:shadow-[0_4px_0_0_#6b6b6b]
                        hover:shadow-[0_2px_0_0_rgba(0,0,0,0.25)] dark:hover:shadow-[0_2px_0_0_#6b6b6b]
                        hover:translate-y-[2px]
                        active:shadow-none active:translate-y-[4px]
                        transition-all duration-100 ease-out
                        flex items-center justify-center gap-2 cursor-pointer select-none`,
            children: [
              (0, k.jsx)(`span`, {
                className: `text-[9px] lg:text-[11px] font-black uppercase tracking-[0.15em] text-white dark:text-neutral-900`,
                children: `Connect Now`,
              }),
              (0, k.jsx)(d, {
                size: 12,
                className: `text-white dark:text-neutral-900 lg:w-3.5 lg:h-3.5`,
              }),
            ],
          }),
        }),
      ],
    });
  }),
  I = (0, w.memo)(() => {
    let e = (0, w.useRef)(null),
      t = (0, w.useRef)(null),
      n = (0, w.useRef)(null),
      r = (0, w.useRef)(void 0);
    return (
      (0, w.useEffect)(() => {
        let i = () => {
          let a = new Date(),
            o = a.getMilliseconds(),
            s = a.getSeconds() + o / 1e3,
            c = a.getMinutes() + s / 60,
            l = a.getHours() + c / 60,
            u = s * 6,
            d = c * 6,
            f = (l % 12) * 30;
          (e.current && (e.current.style.transform = `rotate(${f}deg)`),
            t.current && (t.current.style.transform = `rotate(${d}deg)`),
            n.current && (n.current.style.transform = `rotate(${u}deg)`),
            (r.current = requestAnimationFrame(i)));
        };
        return (
          (r.current = requestAnimationFrame(i)),
          () => {
            r.current && cancelAnimationFrame(r.current);
          }
        );
      }, []),
      (0, k.jsx)(`div`, {
        className: `relative w-[clamp(180px,45vw,200px)] h-[clamp(180px,45vw,200px)] -my-[95px] mx-auto lg:m-0 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[22.5%] lg:h-[30%] rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center z-[70] transition-transform duration-300 hover:scale-[1.02]`,
        children: (0, k.jsxs)(`div`, {
          className: `relative w-full h-full`,
          children: [
            (0, k.jsx)(s, {
              src: `https://static.wixstatic.com/media/554ccd_a104e1e666a5481d8fdc1ffd1b6d1eda~mv2.png/v1/fill/w_490,h_490,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/clockDial.png`,
              alt: `Clock dial`,
              fill: !0,
              unoptimized: !0,
              className: `object-contain`,
              sizes: `(max-width: 768px) 100vw, 33vw`,
              priority: !0,
            }),
            (0, k.jsx)(`div`, {
              ref: e,
              className: `absolute inset-0`,
              style: { willChange: `transform` },
              children: (0, k.jsx)(s, {
                src: `https://static.wixstatic.com/media/554ccd_734b9abbba244dba8dbf3d85bef12247~mv2.png/v1/fill/w_490,h_490,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/hourHand.png`,
                alt: `Hour hand`,
                fill: !0,
                unoptimized: !0,
                className: `object-contain`,
                sizes: `(max-width: 768px) 100vw, 33vw`,
              }),
            }),
            (0, k.jsx)(`div`, {
              ref: t,
              className: `absolute inset-0`,
              style: { willChange: `transform` },
              children: (0, k.jsx)(s, {
                src: `https://static.wixstatic.com/media/554ccd_740001692e4641f4ab2b226a8abc9c50~mv2.png/v1/fill/w_490,h_490,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/minuteHand.png`,
                alt: `Minute hand`,
                fill: !0,
                unoptimized: !0,
                className: `object-contain`,
                sizes: `(max-width: 768px) 100vw, 33vw`,
              }),
            }),
            (0, k.jsx)(`div`, {
              ref: n,
              className: `absolute inset-0`,
              style: { willChange: `transform` },
              children: (0, k.jsx)(s, {
                src: `https://static.wixstatic.com/media/554ccd_fdeab52a8e8d4e5f8d093bf0433de1ce~mv2.png/v1/fill/w_490,h_490,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/secondHand.png`,
                alt: `Second hand`,
                fill: !0,
                unoptimized: !0,
                className: `object-contain`,
                sizes: `(max-width: 768px) 100vw, 33vw`,
              }),
            }),
          ],
        }),
      })
    );
  }),
  L = `portfolio_globe_loaded`,
  R = () => {
    if (typeof window > `u`) return !1;
    try {
      return localStorage.getItem(L) === `true`;
    } catch {
      return !1;
    }
  },
  z = () => {
    if (typeof window < `u`)
      try {
        localStorage.setItem(L, `true`);
      } catch {}
  },
  B = () =>
    (0, k.jsxs)(`div`, {
      className: `w-full h-full relative flex items-center justify-center`,
      children: [
        (0, k.jsx)(`div`, {
          className: `absolute inset-0 flex items-center justify-center`,
          children: (0, k.jsxs)(`div`, {
            className: `w-full h-full rounded-full bg-gradient-to-br from-white/[0.08] via-white/[0.03] to-transparent animate-pulse`,
            children: [
              (0, k.jsx)(`div`, {
                className: `absolute inset-[10%] rounded-full border border-white/[0.06]`,
              }),
              (0, k.jsx)(`div`, {
                className: `absolute inset-0 rounded-full overflow-hidden`,
                style: {
                  background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.04) 50%, transparent 100%)`,
                  animation: `shimmer 2s infinite`,
                },
              }),
              (0, k.jsxs)(`div`, {
                className: `absolute inset-0 rounded-full overflow-hidden opacity-30`,
                children: [
                  (0, k.jsx)(`div`, {
                    className: `absolute top-[25%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent`,
                  }),
                  (0, k.jsx)(`div`, {
                    className: `absolute top-[50%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent`,
                  }),
                  (0, k.jsx)(`div`, {
                    className: `absolute top-[75%] left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent`,
                  }),
                  (0, k.jsx)(`div`, {
                    className: `absolute left-[25%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent`,
                  }),
                  (0, k.jsx)(`div`, {
                    className: `absolute left-[50%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent`,
                  }),
                  (0, k.jsx)(`div`, {
                    className: `absolute left-[75%] top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent`,
                  }),
                ],
              }),
              (0, k.jsx)(`div`, {
                className: `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/30 animate-ping`,
              }),
            ],
          }),
        }),
        (0, k.jsxs)(`div`, {
          className: `absolute bottom-[15%] left-1/2 -translate-x-1/2 flex items-center gap-2 z-10`,
          children: [
            (0, k.jsx)(`div`, {
              className: `w-4 h-4 border-2 border-white/20 border-t-white/60 rounded-full animate-spin`,
            }),
            (0, k.jsx)(`span`, {
              className: `text-[10px] text-white/40 uppercase tracking-widest`,
              children: `Loading Globe`,
            }),
          ],
        }),
      ],
    }),
  V = m(() =>
    c(
      () => import(`./CobeGlobe-BIFCHuIg.js`),
      __vite__mapDeps([6, 1, 2, 7, 8, 9, 10]),
    ),
  ),
  H = {
    uk: { code: `GB`, label: `UK`, flag: _ },
    india: { code: `IN`, label: `India`, flag: h },
    usa: { code: `US`, label: `USA`, flag: g },
  },
  U = (0, w.memo)(({ activeLocation: e, shouldRotate: t }) => {
    let [n, r] = (0, w.useState)(!1),
      [i, a] = (0, w.useState)(!0);
    return (
      (0, w.useEffect)(() => {
        R() && a(!1);
        let e = setTimeout(() => {
          (r(!0), z());
        }, 150);
        return () => clearTimeout(e);
      }, []),
      (0, k.jsxs)(k.Fragment, {
        children: [
          !n && i && (0, k.jsx)(B, {}),
          (0, k.jsx)(`div`, {
            style: {
              opacity: +!!n,
              transition: `opacity 0.3s ease-in-out`,
              position: `absolute`,
              inset: 0,
            },
            className: `w-full h-full`,
            children: (0, k.jsx)(V, { activeLocation: e, resetAndRotate: t }),
          }),
        ],
      })
    );
  });
U.displayName = `GlobeWithLoader`;
var W = (0, w.memo)(() => {
    let [e, t] = (0, w.useState)(`india`),
      [n, r] = (0, w.useState)(!1),
      i = (0, w.useCallback)((e) => {
        (t(e), r(!0), setTimeout(() => r(!1), 100));
      }, []);
    return (0, k.jsxs)(`div`, {
      className: `relative w-full min-h-[340px] h-auto lg:absolute lg:left-[2.67%] lg:top-[50.67%] lg:w-[46.17%] lg:h-[45.78%]
      isolate rounded-[24px] overflow-hidden bg-neutral-100 dark:bg-black`,
      children: [
        (0, k.jsx)(`div`, {
          className: `absolute inset-0 border border-black/10 dark:border-white/20 rounded-[24px] z-30 pointer-events-none shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]`,
        }),
        (0, k.jsx)(`div`, {
          className: `hidden lg:block absolute right-[-31.95%] top-[-41.26%]
        w-[58.84%] h-[79.13%] rounded-full bg-neutral-50 dark:bg-black border border-black/10 dark:border-white/20 z-40`,
        }),
        (0, k.jsxs)(`div`, {
          className: `absolute -left-[20%] -bottom-[25%] w-[80%] aspect-square z-10`,
          children: [
            (0, k.jsx)(U, { activeLocation: e, shouldRotate: n }),
            (0, k.jsx)(`div`, {
              className: `absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgb(245,245,245)_70%)] dark:bg-[radial-gradient(circle_at_center,transparent_40%,black_70%)] z-20 pointer-events-none`,
            }),
          ],
        }),
        (0, k.jsxs)(`div`, {
          className: `absolute top-6 left-6 z-50`,
          children: [
            (0, k.jsx)(`span`, {
              className: `hidden lg:block text-xs text-neutral-500 dark:text-white/40 tracking-widest uppercase mb-2 font-medium`,
              children: `Available Globally`,
            }),
            (0, k.jsxs)(`h3`, {
              className: `lg:hidden text-neutral-900 dark:text-white text-xl font-semibold leading-tight`,
              children: [`Global`, (0, k.jsx)(`br`, {}), `Sync`],
            }),
            (0, k.jsxs)(`h3`, {
              className: `hidden lg:block text-neutral-900 dark:text-white text-xl font-semibold leading-tight max-w-[60%] lg:max-w-none`,
              children: [
                `Adaptable across`,
                (0, k.jsx)(`br`, {}),
                `time zones`,
              ],
            }),
          ],
        }),
        (0, k.jsx)(`div`, {
          className: `absolute right-6 top-[56%] -translate-y-1/2 z-50 flex flex-col gap-2.5`,
          children: Object.keys(H).map((t) => {
            let n = H[t];
            return (0, k.jsxs)(
              `button`,
              {
                onClick: () => i(t),
                className: `group/btn relative isolate text-sm rounded-full flex items-center gap-1.5 px-4 py-2.5 overflow-hidden border ring-1 transition-all duration-300 ${e === t ? `scale-[1.03] bg-white text-black border-white/90 ring-black/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(0,0,0,0.12),0_10px_22px_rgba(0,0,0,0.18)]` : `bg-[#111111] text-white/65 border-white/[0.11] ring-black/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.11),inset_0_-1px_0_rgba(0,0,0,0.78),inset_0_0_0_1px_rgba(255,255,255,0.025),0_10px_26px_rgba(0,0,0,0.32)] hover:bg-[#151515] hover:text-white hover:border-white/[0.18]`}`,
                children: [
                  (0, k.jsx)(`span`, {
                    className: `pointer-events-none absolute inset-0 z-[1] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.045),transparent_54%)] opacity-100`,
                  }),
                  (0, k.jsx)(`span`, {
                    className: `relative z-10 transition-colors duration-300`,
                    children: n.label,
                  }),
                  (0, k.jsx)(n.flag, {
                    className: `relative z-10 w-6 h-[18px] rounded-[4px] object-cover shrink-0`,
                  }),
                ],
              },
              t,
            );
          }),
        }),
        (0, k.jsxs)(`div`, {
          className: `absolute bottom-6 right-6 z-50 flex flex-col gap-1 items-end`,
          children: [
            (0, k.jsxs)(`div`, {
              className: `flex items-center gap-2 text-white/40`,
              children: [
                (0, k.jsx)(D, { size: 20, uniqueId: `systems-location-` }),
                (0, k.jsx)(`span`, {
                  className: `text-sm uppercase tracking-wider`,
                  children: `Remote`,
                }),
              ],
            }),
            (0, k.jsx)(`span`, {
              className: `text-white text-base font-medium`,
              children: H[e].label,
            }),
          ],
        }),
        (0, k.jsx)(`div`, {
          className: `absolute -left-1/4 -bottom-1/4 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] pointer-events-none z-0 lg:blur-3xl`,
        }),
      ],
    });
  }),
  G = ({ src: e, className: t = ``, delay: n = 0, compact: r = !1 }) => {
    let i = r ? `rounded-[14px]` : `rounded-[28px]`,
      o = r ? `rounded-[12px]` : `rounded-[24px]`,
      c = r ? `2px` : `3px`,
      l = r ? `w-[2px]` : `w-[3px]`,
      u = r ? `h-[2px]` : `h-[3px]`,
      d = r ? `w-[2px]` : `w-[4px]`,
      f = r ? `-left-[1px]` : `-left-[2px]`,
      p = r ? `-right-[1px]` : `-right-[2px]`,
      m = r ? `top-[5px]` : `top-[10px]`,
      h = r ? `h-[8px]` : `h-[14px]`,
      g = r ? `w-[25%]` : `w-[30%]`,
      _ = (0, k.jsxs)(k.Fragment, {
        children: [
          (0, k.jsx)(`div`, {
            className: `absolute inset-0 ${i}`,
            style: {
              background: `linear-gradient(145deg, #5a5a5a 0%, #2a2a2a 20%, #1a1a1a 40%, #3a3a3a 60%, #4a4a4a 80%, #2a2a2a 100%)`,
              boxShadow: r
                ? `inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 8px 20px rgba(0,0,0,0.4)`
                : `inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 20px 50px rgba(0,0,0,0.5)`,
            },
          }),
          (0, k.jsx)(`div`, {
            className: `absolute left-0 top-[10%] bottom-[10%] ${l} rounded-l-full`,
            style: {
              background: `linear-gradient(180deg, #666 0%, #999 20%, #777 40%, #aaa 60%, #888 80%, #555 100%)`,
            },
          }),
          (0, k.jsx)(`div`, {
            className: `absolute right-0 top-[10%] bottom-[10%] ${l} rounded-r-full`,
            style: {
              background: `linear-gradient(180deg, #555 0%, #888 20%, #666 40%, #999 60%, #777 80%, #666 100%)`,
            },
          }),
          (0, k.jsx)(`div`, {
            className: `absolute top-0 left-[15%] right-[15%] ${u} rounded-t-full`,
            style: {
              background: `linear-gradient(90deg, #444 0%, #888 30%, #bbb 50%, #888 70%, #444 100%)`,
            },
          }),
          (0, k.jsx)(`div`, {
            className: `absolute top-[18%] ${f} ${d} h-[8%] rounded-l-sm`,
            style: { background: `linear-gradient(90deg, #777, #333)` },
          }),
          (0, k.jsx)(`div`, {
            className: `absolute top-[30%] ${f} ${d} h-[12%] rounded-l-sm`,
            style: { background: `linear-gradient(90deg, #777, #333)` },
          }),
          !r &&
            (0, k.jsx)(`div`, {
              className: `absolute top-[45%] ${f} ${d} h-[12%] rounded-l-sm`,
              style: { background: `linear-gradient(90deg, #777, #333)` },
            }),
          (0, k.jsx)(`div`, {
            className: `absolute top-[35%] ${p} ${d} h-[15%] rounded-r-sm`,
            style: { background: `linear-gradient(270deg, #777, #333)` },
          }),
          (0, k.jsxs)(`div`, {
            className: `relative w-full h-full overflow-hidden ${o} bg-black`,
            style: { border: `1px solid rgba(0,0,0,0.8)` },
            children: [
              (0, k.jsx)(s, {
                src: e,
                alt: `App Interface`,
                fill: !0,
                className: `object-cover`,
                sizes: `(max-width: 768px) 100vw, 33vw`,
              }),
              (0, k.jsx)(`div`, {
                className: `absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent pointer-events-none`,
              }),
            ],
          }),
          (0, k.jsx)(`div`, {
            className: `absolute ${m} left-1/2 -translate-x-1/2 ${g} ${h} bg-black rounded-full z-20`,
            style: { boxShadow: `inset 0 1px 2px rgba(0,0,0,0.8)` },
          }),
        ],
      });
    return r
      ? (0, k.jsx)(`div`, {
          className: `relative ${t}`,
          style: { padding: c },
          children: _,
        })
      : (0, k.jsx)(a.div, {
          whileHover: { y: -10, scale: 1.05 },
          transition: { type: `spring`, stiffness: 300, damping: 20 },
          className: `relative ${t}`,
          style: { padding: c },
          children: _,
        });
  },
  K = ({ delay: e = 0 }) =>
    (0, k.jsx)(a.div, {
      className: `absolute -bottom-1 left-0 h-[2px] bg-gradient-to-r from-neutral-300 via-neutral-200 to-transparent dark:from-white/60 dark:via-white/30 dark:to-transparent`,
      initial: { width: 0, opacity: 0 },
      whileInView: { width: `100%`, opacity: 1 },
      transition: { delay: e, duration: 0.8, ease: `easeOut` },
    }),
  q = (0, w.memo)(() => {
    let e = (0, w.useRef)(null);
    T(e, { once: !1, amount: 0.3 });
    let [t, n] = (0, w.useState)(!1);
    (0, w.useEffect)(() => {
      let e = () => {
        n(window.innerWidth < 1024);
      };
      return (
        e(),
        window.addEventListener(`resize`, e),
        () => window.removeEventListener(`resize`, e)
      );
    }, []);
    let { scrollYProgress: r } = v({
        target: e,
        offset: [`start end`, `end start`],
      }),
      i = { stiffness: 100, damping: 30, restDelta: 0.001 },
      o = y(r, [0, 1], t ? [0, 0] : [100, -100]),
      s = y(r, [0, 1], t ? [-10, -10] : [-15, -5]),
      c = y(r, [0, 1], t ? [10, 10] : [15, 5]),
      l = y(r, [0, 1], t ? [0, 0] : [50, -150]),
      u = b(o, i),
      d = b(s, i),
      f = b(c, i),
      p = b(l, i);
    return (
      y(r, [0, 0.2, 0.8, 1], [0.1, 0.3, 0.3, 0.1]),
      y(r, [0, 0.5, 1], [0, 0.15, 0]),
      (0, k.jsxs)(`div`, {
        ref: e,
        className: `relative w-full min-h-[340px] h-auto lg:absolute lg:right-[2.67%] lg:top-[50.67%] lg:w-[46.17%] lg:h-[45.78%] isolate rounded-[24px] overflow-hidden group cursor-pointer`,
        children: [
          (0, k.jsx)(`div`, {
            className: `absolute inset-0 border border-black/10 dark:border-white/10 rounded-[24px] bg-neutral-100 dark:bg-black pointer-events-none shadow-[inset_0_0_80px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_80px_rgba(255,255,255,0.08)]`,
          }),
          (0, k.jsx)(`div`, {
            className: `hidden lg:block absolute left-[-31.95%] top-[-41.26%] w-[58.84%] h-[79.13%] rounded-full bg-neutral-50 dark:bg-black border border-black/10 dark:border-white/20 z-[60]`,
          }),
          (0, k.jsxs)(`div`, {
            className: `relative z-20 w-full h-full`,
            children: [
              (0, k.jsxs)(`div`, {
                className: `absolute top-6 right-6 text-right z-50`,
                children: [
                  (0, k.jsxs)(a.h3, {
                    initial: { opacity: 0, x: 20 },
                    whileInView: { opacity: 1, x: 0 },
                    className: `text-neutral-900 dark:text-white text-3xl font-bold tracking-tighter relative`,
                    children: [
                      `Founder of`,
                      ` `,
                      (0, k.jsxs)(`span`, {
                        className: `relative inline-block`,
                        children: [
                          (0, k.jsx)(`span`, {
                            className: `font-serif italic`,
                            style: {
                              background: `linear-gradient(288deg, #ff8000, #f0c 53.2394%, #04f)`,
                              WebkitBackgroundClip: `text`,
                              backgroundClip: `text`,
                              WebkitTextFillColor: `transparent`,
                              backgroundSize: `200% 200%`,
                              animation: `gradient-x 6s infinite`,
                            },
                            children: `Rune`,
                          }),
                          (0, k.jsx)(K, { delay: 0.8 }),
                        ],
                      }),
                    ],
                  }),
                  (0, k.jsxs)(a.p, {
                    className: `text-neutral-500 dark:text-white/40 text-sm mt-2 font-serif tracking-wide italic`,
                    initial: { opacity: 0, x: 20 },
                    whileInView: { opacity: 1, x: 0 },
                    transition: { delay: 0.4 },
                    children: [
                      (0, k.jsx)(a.span, {
                        animate: { opacity: [0.4, 0.8, 0.4] },
                        transition: { duration: 2, repeat: 1 / 0 },
                        children: `<`,
                      }),
                      ` `,
                      `Crafting Digital Experiences`,
                      ` `,
                      (0, k.jsx)(a.span, {
                        animate: { opacity: [0.4, 0.8, 0.4] },
                        transition: { duration: 2, repeat: 1 / 0 },
                        children: `/>`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, k.jsxs)(`div`, {
                className: `hidden lg:flex absolute right-0 bottom-[-10%] w-full h-full items-end justify-center pointer-events-none px-6`,
                children: [
                  (0, k.jsx)(a.div, {
                    style: { y: u, rotate: d },
                    className: `w-[26%] aspect-[9/19] -mr-12 mb-8 z-10 origin-bottom-right pointer-events-auto`,
                    children: (0, k.jsx)(G, {
                      src: `/images/projects/Project Images/Updated/RuneHub1.PNG`,
                      className: `h-full w-full`,
                    }),
                  }),
                  (0, k.jsx)(a.div, {
                    style: { y: p },
                    className: `w-[30%] aspect-[9/19] -mb-4 z-20 shadow-2xl pointer-events-auto`,
                    children: (0, k.jsx)(G, {
                      src: `/images/projects/Project Images/Updated/Rune1.PNG`,
                      className: `h-full w-full`,
                    }),
                  }),
                  (0, k.jsx)(a.div, {
                    style: { y: u, rotate: f },
                    className: `w-[26%] aspect-[9/19] -ml-12 mb-8 z-10 origin-bottom-left pointer-events-auto`,
                    children: (0, k.jsx)(G, {
                      src: `/images/projects/Project Images/Updated/RuneLearn1.PNG`,
                      className: `h-full w-full`,
                    }),
                  }),
                ],
              }),
            ],
          }),
          (0, k.jsxs)(`div`, {
            className: `flex lg:hidden absolute left-1/2 -translate-x-1/2 top-[38%] items-center justify-center pointer-events-none z-30`,
            children: [
              (0, k.jsx)(`div`, {
                className: `w-[80px] h-[160px] -mr-3 z-10 pointer-events-auto flex-shrink-0`,
                style: { transform: `rotate(-8deg) translateY(8px)` },
                children: (0, k.jsx)(G, {
                  src: `/images/projects/Project Images/Updated/RuneHub1.PNG`,
                  className: `h-full w-full`,
                  compact: !0,
                }),
              }),
              (0, k.jsx)(`div`, {
                className: `w-[88px] h-[176px] z-20 shadow-2xl pointer-events-auto flex-shrink-0`,
                children: (0, k.jsx)(G, {
                  src: `/images/projects/Project Images/Updated/Rune1.PNG`,
                  className: `h-full w-full`,
                  compact: !0,
                }),
              }),
              (0, k.jsx)(`div`, {
                className: `w-[80px] h-[160px] -ml-3 z-10 pointer-events-auto flex-shrink-0`,
                style: { transform: `rotate(8deg) translateY(8px)` },
                children: (0, k.jsx)(G, {
                  src: `/images/projects/Project Images/Updated/RuneLearn1.PNG`,
                  className: `h-full w-full`,
                  compact: !0,
                }),
              }),
            ],
          }),
        ],
      })
    );
  }),
  J = (0, w.memo)(() => {
    let [e, t] = (0, w.useState)(!1);
    return (
      (0, w.useEffect)(() => {
        t(!0);
      }, []),
      (0, k.jsx)(`div`, {
        className: `relative w-full min-h-screen bg-transparent flex flex-col lg:justify-center lg:items-center overflow-visible lg:overflow-hidden`,
        children: (0, k.jsx)(`div`, {
          className: `relative w-full h-auto lg:h-0 lg:pb-[75%]`,
          children: (0, k.jsx)(`div`, {
            className: `relative lg:absolute inset-0 bg-transparent flex flex-col gap-6 p-4 pb-20 lg:p-0 lg:pb-0 lg:block`,
            children:
              e &&
              (0, k.jsxs)(k.Fragment, {
                children: [
                  (0, k.jsx)(N, {}),
                  (0, k.jsx)(P, {}),
                  (0, k.jsx)(`div`, {
                    className: `hidden lg:block`,
                    children: (0, k.jsx)(I, {}),
                  }),
                  (0, k.jsx)(W, {}),
                  (0, k.jsx)(`div`, {
                    className: `order-last lg:order-none`,
                    children: (0, k.jsx)(F, {}),
                  }),
                  (0, k.jsx)(`div`, {
                    className: `order-last lg:order-none`,
                    children: (0, k.jsx)(q, {}),
                  }),
                ],
              }),
          }),
        }),
      })
    );
  });
function ae() {
  return (0, k.jsx)(`div`, {
    className: `bg-neutral-50 dark:bg-black`,
    children: (0, k.jsx)(ee, {}),
  });
}
var oe = (0, w.memo)(ae),
  se = [
    {
      name: `ReactJS`,
      icon: `/icons/React_dark.svg`,
      iconLight: `/icons/React_light.svg`,
      ariaLabel: `ReactJS`,
    },
    {
      name: `NextJS`,
      icon: `/icons/nextjs_icon_dark.svg`,
      ariaLabel: `NextJS`,
      invertInLight: !0,
    },
    {
      name: `TypeScript`,
      icon: `/icons/typescript.svg`,
      ariaLabel: `TypeScript`,
    },
    {
      name: `Tailwind CSS`,
      icon: `/icons/tailwindcss.svg`,
      ariaLabel: `Tailwind CSS`,
    },
    {
      name: `Motion`,
      icon: `/icons/Motion_dark.svg`,
      iconLight: `/icons/Motion_light.svg`,
      ariaLabel: `Motion`,
    },
    {
      name: `Sanity`,
      icon: `/icons/Sanity_dark.svg`,
      iconLight: `/icons/Sanity_light.svg`,
      ariaLabel: `Sanity`,
    },
    {
      name: `Contentful`,
      icon: `/icons/contentful.svg`,
      ariaLabel: `Contentful`,
      invertInDark: !0,
    },
    { name: `NodeJS`, icon: `/icons/nodejs.svg`, ariaLabel: `NodeJS` },
    {
      name: `ExpressJS`,
      icon: `/icons/Express.js_dark.svg`,
      iconLight: `/icons/Express.js_light.svg`,
      ariaLabel: `ExpressJS`,
    },
    {
      name: `PostgreSQL`,
      icon: `/icons/postgresql.svg`,
      ariaLabel: `PostgreSQL`,
    },
    {
      name: `MongoDB`,
      icon: `/icons/MongoDB_dark.svg`,
      iconLight: `/icons/MongoDB_light.svg`,
      ariaLabel: `MongoDB`,
    },
    {
      name: `Prisma`,
      icon: `/icons/Prisma_dark.svg`,
      iconLight: `/icons/Prisma_light.svg`,
      ariaLabel: `Prisma`,
    },
    {
      name: `Zustand`,
      icon: `/icons/zustand-original.svg`,
      ariaLabel: `Zustand`,
    },
    { name: `Zod`, icon: `/icons/zod.svg`, ariaLabel: `Zod` },
    {
      name: `pnpm`,
      icon: `/icons/Pnpm_dark.svg`,
      iconLight: `/icons/Pnpm_light.svg`,
      ariaLabel: `pnpm`,
    },
    { name: `Bun`, icon: `/icons/bun.svg`, ariaLabel: `Bun` },
    { name: `Git`, icon: `/icons/git.svg`, ariaLabel: `Git` },
    {
      name: `GitHub`,
      icon: `/icons/GitHub_dark.svg`,
      iconLight: `/icons/GitHub_light.svg`,
      ariaLabel: `GitHub`,
    },
    {
      name: `Vercel`,
      icon: `/icons/Vercel_dark.svg`,
      iconLight: `/icons/Vercel_light.svg`,
      ariaLabel: `Vercel`,
    },
    {
      name: `AWS`,
      icon: `/icons/Amazon Web Services_dark.svg`,
      iconLight: `/icons/Amazon Web Services_light.svg`,
      ariaLabel: `AWS`,
    },
    { name: `Docker`, icon: `/icons/docker.svg`, ariaLabel: `Docker` },
    {
      name: `Expo`,
      icon: `/icons/expo.svg`,
      ariaLabel: `Expo`,
      invertInDark: !0,
    },
    {
      name: `Clerk`,
      icon: `/icons/Clerk_dark.svg`,
      iconLight: `/icons/Clerk_light.svg`,
      ariaLabel: `Clerk`,
    },
    { name: `Linux`, icon: `/icons/linux.svg`, ariaLabel: `Linux` },
  ],
  ce = () => {
    let e = (0, w.useRef)(null),
      { scrollYProgress: t } = v({
        target: e,
        offset: [`start end`, `end start`],
      }),
      n = y(t, [0, 1], [28, 720]),
      r = b(n, { stiffness: 50, damping: 20, mass: 0.5 }),
      i = (0, w.memo)(({ skill: e }) => {
        let t = (t, n) =>
            (0, k.jsx)(s, {
              height: 18,
              width: 18,
              alt: e.name,
              src: t,
              className: n,
              unoptimized: !0,
              loading: `lazy`,
            }),
          n = `w-3.5 h-3.5 md:w-4 md:h-4 lg:w-5 lg:h-5 object-contain`;
        return (0, k.jsxs)(`li`, {
          "aria-label": e.ariaLabel,
          className: `relative flex items-center justify-center gap-2 rounded-lg bg-muted dark:bg-[#111111] px-2 py-1 font-geist-mono text-[#111111] dark:text-neutral-300 border border-black/10 dark:border-white/10 shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.8)] transition-colors duration-300 hover:bg-muted/80 dark:hover:bg-[#111111] hover:text-[#111111] dark:hover:text-white dark:shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.2)]`,
          children: [
            e.iconLight
              ? (0, k.jsxs)(k.Fragment, {
                  children: [
                    t(e.iconLight, `${n} dark:hidden`),
                    t(e.icon, `${n} hidden dark:block`),
                  ],
                })
              : e.invertInLight
                ? t(e.icon, `${n} invert dark:invert-0`)
                : e.invertInDark
                  ? t(e.icon, `${n} dark:invert`)
                  : t(e.icon, n),
            (0, k.jsx)(`span`, { className: `text-sm`, children: e.name }),
          ],
        });
      });
    i.displayName = `SkillBadge`;
    let o = (0, w.useMemo)(
      () =>
        se.map((e, t) => (0, k.jsx)(i, { skill: e }, `skill-${e.name}-${t}`)),
      [],
    );
    return (0, k.jsx)(`section`, {
      ref: e,
      id: `skills`,
      className: `relative mx-auto -mt-[50px] md:-mt-[150px] lg:-mt-[200px] flex h-full flex-col rounded-3xl py-0 px-4 md:px-10 max-w-[1400px]`,
      children: (0, k.jsxs)(`div`, {
        className: `relative w-full`,
        children: [
          (0, k.jsx)(`div`, {
            className: `flower-container absolute left-1/2 -translate-x-1/2 top-0 z-0 pointer-events-none`,
            children: (0, k.jsx)(a.div, {
              className: `w-[250px] h-[250px] md:w-[320px] md:h-[320px] lg:w-[420px] lg:h-[420px]`,
              style: {
                rotate: r,
                willChange: `transform`,
                transform: `translateZ(0)`,
              },
              children: (0, k.jsx)(s, {
                src: `/images/skills/steel-flower.webp`,
                draggable: `false`,
                alt: `skills cover rotating image`,
                className: `w-full h-full opacity-65 select-none object-contain invert dark:invert-0 transition-[filter] duration-500`,
                width: 420,
                height: 420,
                unoptimized: !0,
              }),
            }),
          }),
          (0, k.jsxs)(`div`, {
            className: `relative z-10 pt-[150px] md:pt-[210px] lg:pt-[280px]`,
            children: [
              (0, k.jsx)(`div`, {
                className: `absolute inset-x-0 pointer-events-none transition-colors duration-500`,
                style: {
                  top: `100px`,
                  height: `calc(100% - 100px)`,
                  background: `var(--skill-flower-overlay)`,
                },
              }),
              (0, k.jsxs)(`h2`, {
                style: { textShadow: `var(--skill-text-shadow)` },
                className: `relative z-10 text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-balance text-center mb-6 md:mb-8`,
                children: [
                  (0, k.jsx)(`p`, {
                    className: `mb-2 md:mb-3 text-[10px] md:text-sm font-normal tracking-widest text-neutral-500 dark:text-white/70 uppercase font-outfit`,
                    children: `MY SKILLSET`,
                  }),
                  (0, k.jsxs)(`span`, {
                    className: ``,
                    children: [
                      (0, k.jsx)(`span`, {
                        className: `font-outfit font-semibold text-neutral-900 dark:text-white`,
                        children: `The Magic `,
                      }),
                      ` `,
                      (0, k.jsx)(`span`, {
                        className: `text-colorfull animate-gradient-x font-nyght tracking-wide`,
                        children: `Behind`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, k.jsx)(`ul`, {
                className: `relative z-10 mx-auto flex max-w-[400px] sm:max-w-[480px] md:max-w-2xl lg:max-w-4xl flex-wrap justify-center gap-2 sm:gap-2 md:gap-2 lg:gap-4`,
                children: o,
              }),
            ],
          }),
        ],
      }),
    });
  },
  le = [
    `User-Friendly`,
    `Adaptive`,
    `Fluid`,
    `Future-Proof`,
    `SEO-Ready`,
    `Immersive`,
    `Protected`,
    `Dependable`,
    `Captivating`,
  ],
  Y = () =>
    (0, k.jsx)(`div`, {
      className: `flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row`,
      children: le.map((e, t) =>
        (0, k.jsxs)(
          `div`,
          {
            className: `inline-flex items-center gap-2 lg:gap-4`,
            children: [
              (0, k.jsx)(`span`, {
                className: `text-sm leading-6 font-semibold tracking-[0.2em] text-gray-50 uppercase md:text-lg lg:text-xl font-outfit`,
                children: e,
              }),
              (0, k.jsx)(s, {
                alt: `star`,
                loading: `lazy`,
                width: 28,
                height: 28,
                decoding: `async`,
                src: `/star.svg`,
                className: `w-5 lg:w-7`,
                style: { color: `transparent` },
              }),
            ],
          },
          t,
        ),
      ),
    });
function X() {
  return (0, k.jsxs)(`section`, {
    className: `relative w-full z-30 my-20 py-10`,
    children: [
      (0, k.jsx)(`div`, {
        className: `z-0 translate-y-10 rotate-6 bg-gradient-to-r from-red-600 to-red-700 py-4 opacity-60 md:rotate-3 lg:translate-y-16 lg:py-8`,
      }),
      (0, k.jsx)(`div`, {
        className: `z-2 -mx-1 flex -rotate-3 items-center justify-center overflow-x-clip bg-gradient-to-r from-red-600 to-red-700 py-1.5 lg:py-3`,
        children: (0, k.jsxs)(`div`, {
          className: `group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] [--duration:30s]`,
          children: [(0, k.jsx)(Y, {}), (0, k.jsx)(Y, {})],
        }),
      }),
    ],
  });
}
var Z = [
    {
      id: 1,
      content: `Parth's attention to detail and focus on creating smooth interfaces helped refine our work significantly. His frontend skills stand out clearly.`,
      author: `Gulshan Sharma`,
      position: `SDE II, Big4`,
      avatar: `/images/testimonials/gulshan.png`,
      Logo: () =>
        (0, k.jsxs)(`svg`, {
          viewBox: `0 0 24 24`,
          className: `w-full h-full fill-current`,
          children: [
            (0, k.jsx)(`path`, {
              d: `M21 7L13 15L9 11L3 17`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, k.jsx)(`path`, {
              d: `M21 7H15`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, k.jsx)(`path`, {
              d: `M21 7V13`,
              stroke: `currentColor`,
              strokeWidth: `2`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
          ],
        }),
    },
    {
      id: 2,
      content: `Working with Parth has been genuinely positive. He brings strong frontend knowledge and fresh perspective to every problem, making collaboration smooth.`,
      author: `Shashank Kumar`,
      position: `Senior Software Engineer, Cognizant`,
      avatar: `/images/testimonials/shashank.png`,
      Logo: () =>
        (0, k.jsx)(`svg`, {
          viewBox: `0 0 24 24`,
          className: `w-full h-full fill-current`,
          children: (0, k.jsx)(`path`, {
            d: `M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2zm4 8h-2V9h2v8z`,
          }),
        }),
    },
    {
      id: 3,
      content: `Parth contributed solid improvements through structured approach and clear communication. He's someone you can rely on when building quality interfaces.`,
      author: `Armaan Singh`,
      position: `Technical Lead, Infosys`,
      avatar: `/images/testimonials/armaan.jpg`,
      Logo: () =>
        (0, k.jsx)(`svg`, {
          viewBox: `0 0 24 24`,
          className: `w-full h-full fill-current`,
          children: (0, k.jsx)(`path`, {
            d: `M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5`,
          }),
        }),
    },
    {
      id: 4,
      content: `Parth stands out as a reliable frontend contributor. His clean code and user-friendly interfaces consistently add value with dependable initiative.`,
      author: `Akshit Malik`,
      position: `Software Engineer III, Google`,
      avatar: `/images/testimonials/akshit.jpg`,
      Logo: () =>
        (0, k.jsxs)(`svg`, {
          viewBox: `0 0 24 24`,
          className: `w-full h-full fill-current`,
          children: [
            (0, k.jsx)(`path`, {
              d: `M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z`,
            }),
            (0, k.jsx)(`path`, {
              d: `M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z`,
            }),
            (0, k.jsx)(`path`, {
              d: `M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z`,
            }),
            (0, k.jsx)(`path`, {
              d: `M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z`,
            }),
          ],
        }),
    },
    {
      id: 5,
      content: `Parth is a great frontend developer who understood our needs and improved things effectively. His attention to detail made collaboration comfortable.`,
      author: `Yuvika Bhat`,
      position: `Product Manager, Amazon`,
      avatar: `/images/testimonials/yuvika.png`,
      Logo: () =>
        (0, k.jsxs)(`svg`, {
          viewBox: `0 0 24 24`,
          className: `w-full h-full fill-current`,
          children: [
            (0, k.jsx)(`path`, {
              d: `M.045 18.02c.072-.116.187-.124.348-.022 3.636 2.11 7.594 3.166 11.87 3.166 2.852 0 5.668-.533 8.447-1.595l.315-.14c.138-.06.234-.1.293-.13.226-.088.39-.046.525.13.12.174.09.336-.12.48-.256.19-.6.41-1.006.654-1.244.743-2.64 1.316-4.185 1.726a17.617 17.617 0 01-10.951-.577 17.88 17.88 0 01-5.43-3.35c-.275-.248-.36-.476-.106-.34zM22.248 16.09l-.508-.143c-1.78-.508-3.648-.762-5.605-.762-2.92 0-5.73.61-8.435 1.83-.432.195-.72.074-.864-.365-.137-.416.034-.663.51-.764.48-.1.96-.187 1.437-.262 2.07-.32 4.184-.48 6.343-.48 1.962 0 3.91.21 5.843.633.477.104.71.34.704.703-.005.304-.168.503-.425.61z`,
            }),
            (0, k.jsx)(`path`, {
              d: `M14.338 7.088c0-1.275-.317-2.327-.952-3.158-.635-.83-1.47-1.246-2.506-1.246-.996 0-1.79.398-2.385 1.194-.593.796-.89 1.838-.89 3.128 0 1.264.313 2.294.94 3.094.628.8 1.473 1.2 2.536 1.2.996 0 1.79-.406 2.385-1.217.594-.81.872-1.85.872-3.005z`,
            }),
          ],
        }),
    },
    {
      id: 6,
      content: `Parth brings balanced technical understanding and practical thinking to collaborations. His full-stack knowledge simplified complex ideas into usable, elegant interfaces.`,
      author: `Gaurav Pandey`,
      position: `Senior Developer, Microsoft`,
      avatar: `/images/testimonials/gaurav.png`,
      Logo: () =>
        (0, k.jsx)(`svg`, {
          viewBox: `0 0 24 24`,
          className: `w-full h-full fill-current`,
          children: (0, k.jsx)(`path`, {
            d: `M11.4 24H0V12.6h11.4V24zM24 24H12.6V12.6H24V24zM11.4 11.4H0V0h11.4v11.4zm12.6 0H12.6V0H24v11.4z`,
          }),
        }),
    },
    {
      id: 7,
      content: `I've worked with Parth on challenging tasks. His structured, calm approach and understanding of frontend concepts helps move work forward efficiently.`,
      author: `Awdhesh Mishra`,
      position: `Engineering Manager, Meta`,
      avatar: `/images/testimonials/Awdhesh.png`,
      Logo: () =>
        (0, k.jsx)(`svg`, {
          viewBox: `0 0 24 24`,
          className: `w-full h-full fill-current`,
          children: (0, k.jsx)(`path`, {
            d: `M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 .706.07 1.369.21 1.973a4.118 4.118 0 001.115 1.962c.58.59 1.243.962 1.97 1.08.605.097 1.293-.017 2.052-.354.738-.327 1.505-.82 2.3-1.485.795-.665 1.605-1.47 2.433-2.42l2.92 4.04c.272.32.547.546.825.68.278.133.59.2.937.2.478 0 .9-.166 1.261-.498.361-.332.604-.777.728-1.335.054-.242.08-.537.08-.887 0-.727-.182-1.63-.548-2.71-.365-1.078-.956-2.365-1.773-3.86-.818-1.494-1.857-3.168-3.117-5.023l1.375-2.02c.473-.695.887-1.266 1.243-1.711.355-.446.73-.79 1.123-1.033.394-.243.847-.364 1.36-.364.434 0 .834.09 1.2.272.364.181.64.423.826.726.186.302.28.635.28.998 0 .398-.107.808-.32 1.23-.213.423-.606 1.036-1.178 1.838l1.433 1.985c.478-.626.87-1.2 1.178-1.72.308-.52.538-1.035.692-1.546.154-.51.23-1.037.23-1.578 0-.829-.19-1.548-.57-2.157a3.776 3.776 0 00-1.585-1.402C19.39 4.15 18.694 4 17.93 4c-.696 0-1.318.108-1.868.323-.55.216-1.043.504-1.479.865-.436.361-.855.805-1.256 1.332-.4.528-.82 1.128-1.258 1.801l-.98 1.47-.961-1.47c-.453-.69-.888-1.3-1.305-1.83a7.27 7.27 0 00-1.32-1.356 4.014 4.014 0 00-1.587-.77z`,
          }),
        }),
    },
  ],
  ue = ({ testimonial: e }) => {
    let t = e.Logo;
    return (0, k.jsxs)(`div`, {
      className: `flex flex-col h-[330px] w-[528px] rounded-[10px] border border-black/10 dark:border-[rgb(22,22,22)] bg-neutral-100 dark:bg-[rgb(10,10,10)] flex-shrink-0`,
      children: [
        (0, k.jsxs)(`div`, {
          className: `flex items-center justify-between px-6 py-5`,
          children: [
            (0, k.jsxs)(`div`, {
              className: `flex items-center gap-4`,
              children: [
                (0, k.jsxs)(`div`, {
                  className: `relative flex-shrink-0`,
                  children: [
                    (0, k.jsx)(`div`, {
                      className: `absolute -inset-1 rounded-full bg-gradient-to-tr from-blue-600 to-transparent opacity-50 animate-spin-slow`,
                    }),
                    (0, k.jsx)(s, {
                      src: e.avatar,
                      alt: e.author,
                      width: 64,
                      height: 64,
                      className: `relative rounded-full object-cover border-2 border-black/10 dark:border-black`,
                    }),
                  ],
                }),
                (0, k.jsxs)(`div`, {
                  className: `flex flex-col gap-1`,
                  children: [
                    (0, k.jsx)(`h6`, {
                      className: `text-neutral-900 dark:text-white text-[18px] font-semibold leading-tight uppercase tracking-wide font-clash`,
                      children: e.author,
                    }),
                    (0, k.jsx)(`p`, {
                      className: `text-neutral-500 dark:text-[rgb(128,128,128)] text-[13px] leading-tight uppercase tracking-wider font-clash`,
                      children: e.position,
                    }),
                  ],
                }),
              ],
            }),
            (0, k.jsx)(`div`, {
              className: `w-[50px] h-[50px] flex items-center justify-center opacity-60 text-neutral-900 dark:text-white`,
              children: (0, k.jsx)(t, {}),
            }),
          ],
        }),
        (0, k.jsxs)(`div`, {
          className: `flex-1 relative rounded-[10px] border border-black/5 dark:border-[rgb(22,22,22)] mx-6 mb-4 overflow-hidden`,
          style: { minHeight: `200px` },
          children: [
            (0, k.jsx)(`div`, {
              className: `relative z-10 p-6 bg-white dark:bg-black h-full flex items-start`,
              children: (0, k.jsxs)(`h5`, {
                className: `text-neutral-800 dark:text-white font-semibold uppercase font-clash`,
                style: {
                  fontSize: `24px`,
                  lineHeight: `24px`,
                  letterSpacing: `0px`,
                  fontWeight: 600,
                },
                children: [`“`, e.content, `”`],
              }),
            }),
            (0, k.jsx)(`div`, {
              className: `absolute inset-0 opacity-[0.06] pointer-events-none`,
              style: {
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12.8' height='12.8' viewBox='0 0 12.8 12.8' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1.5' cy='1.5' r='1.5' fill='black'/%3E%3C/svg%3E")`,
                backgroundRepeat: `repeat`,
                backgroundSize: `12.8px 12.8px`,
              },
            }),
            (0, k.jsx)(`div`, {
              className: `absolute inset-0 opacity-[0.06] pointer-events-none hidden dark:block`,
              style: {
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12.8' height='12.8' viewBox='0 0 12.8 12.8' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1.5' cy='1.5' r='1.5' fill='white'/%3E%3C/svg%3E")`,
                backgroundRepeat: `repeat`,
                backgroundSize: `12.8px 12.8px`,
              },
            }),
          ],
        }),
      ],
    });
  },
  Q = () => {
    let e = (0, w.useRef)(null),
      t = T(e, { once: !0, margin: `-100px` });
    return (0, k.jsxs)(a.div, {
      ref: e,
      initial: { opacity: 0, y: 30 },
      animate: t ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
      className: `text-center mb-12 md:mb-16 px-4`,
      children: [
        (0, k.jsx)(`p`, {
          className: `mb-3 text-xs font-outfit tracking-widest text-neutral-500 dark:text-white/70 uppercase md:text-sm`,
          children: `WHAT OTHERS SAY`,
        }),
        (0, k.jsxs)(`h2`, {
          className: `font-medium tracking-tight text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl`,
          children: [
            (0, k.jsxs)(`span`, {
              className: `text-neutral-900 dark:text-white font-semibold font-outfit`,
              children: [`The Voices `, ` `],
            }),
            (0, k.jsx)(`span`, {
              className: `text-colorfull animate-gradient-x font-nyght tracking-wide`,
              children: `Behind`,
            }),
          ],
        }),
      ],
    });
  },
  de = () => {
    let e = (0, w.useRef)(null),
      t = T(e, { once: !0, margin: `-50px` });
    return (0, k.jsx)(`div`, {
      ref: e,
      className: `px-4`,
      children: (0, k.jsx)(`div`, {
        className: `flex flex-col gap-4`,
        children: Z.map((e, n) => {
          let r = e.Logo;
          return (0, k.jsx)(
            a.div,
            {
              initial: { opacity: 0, y: 20 },
              animate: t ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
              transition: {
                duration: 0.5,
                delay: n * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              },
              children: (0, k.jsxs)(`div`, {
                className: `flex flex-col rounded-[10px] border border-black/10 dark:border-[rgb(22,22,22)] bg-neutral-100 dark:bg-[rgb(10,10,10)]`,
                children: [
                  (0, k.jsxs)(`div`, {
                    className: `flex items-center justify-between px-4 py-3`,
                    children: [
                      (0, k.jsxs)(`div`, {
                        className: `flex items-center gap-3`,
                        children: [
                          (0, k.jsxs)(`div`, {
                            className: `relative flex-shrink-0`,
                            children: [
                              (0, k.jsx)(`div`, {
                                className: `absolute -inset-0.5 rounded-full bg-gradient-to-tr from-blue-600 to-transparent opacity-50 animate-spin-slow`,
                              }),
                              (0, k.jsx)(s, {
                                src: e.avatar,
                                alt: e.author,
                                width: 48,
                                height: 48,
                                className: `relative rounded-full object-cover border-2 border-black/10 dark:border-black`,
                              }),
                            ],
                          }),
                          (0, k.jsxs)(`div`, {
                            className: `flex flex-col gap-0.5`,
                            children: [
                              (0, k.jsx)(`h6`, {
                                className: `text-neutral-900 dark:text-white text-[14px] font-semibold leading-tight uppercase tracking-wide font-clash`,
                                children: e.author,
                              }),
                              (0, k.jsx)(`p`, {
                                className: `text-neutral-500 dark:text-[rgb(128,128,128)] text-[11px] leading-tight uppercase tracking-wider font-clash`,
                                children: e.position,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, k.jsx)(`div`, {
                        className: `w-[36px] h-[36px] flex items-center justify-center opacity-60 text-neutral-900 dark:text-white`,
                        children: (0, k.jsx)(r, {}),
                      }),
                    ],
                  }),
                  (0, k.jsxs)(`div`, {
                    className: `relative rounded-[10px] border border-black/5 dark:border-[rgb(22,22,22)] mx-3 mb-3 overflow-hidden`,
                    children: [
                      (0, k.jsx)(`div`, {
                        className: `relative z-10 p-4 bg-white dark:bg-black`,
                        children: (0, k.jsxs)(`p`, {
                          className: `text-neutral-800 dark:text-white font-semibold uppercase font-clash`,
                          style: {
                            fontSize: `16px`,
                            lineHeight: `20px`,
                            fontWeight: 600,
                          },
                          children: [`“`, e.content, `”`],
                        }),
                      }),
                      (0, k.jsx)(`div`, {
                        className: `absolute inset-0 opacity-[0.06] pointer-events-none dark:hidden`,
                        style: {
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='12.8' height='12.8' viewBox='0 0 12.8 12.8' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1.5' cy='1.5' r='1.5' fill='black'/%3E%3C/svg%3E")`,
                          backgroundRepeat: `repeat`,
                          backgroundSize: `12.8px 12.8px`,
                        },
                      }),
                      (0, k.jsx)(`div`, {
                        className: `absolute inset-0 opacity-[0.06] pointer-events-none hidden dark:block`,
                        style: {
                          backgroundImage: `url("data:image/svg+xml,%3Csvg width='12.8' height='12.8' viewBox='0 0 12.8 12.8' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='1.5' cy='1.5' r='1.5' fill='white'/%3E%3C/svg%3E")`,
                          backgroundRepeat: `repeat`,
                          backgroundSize: `12.8px 12.8px`,
                        },
                      }),
                    ],
                  }),
                ],
              }),
            },
            e.id,
          );
        }),
      }),
    });
  },
  $ = ({ testimonials: e, direction: t = `left`, speed: n = 40 }) => {
    let r = (0, w.useRef)(null),
      a = (0, w.useRef)(null);
    (0, w.useEffect)(() => {
      let e = r.current;
      return e
        ? (requestAnimationFrame(() => {
            let r = e.scrollWidth / 2;
            (i.set(e, { x: t === `right` ? -r : 0 }),
              (a.current = i.to(e, {
                x: t === `left` ? -r : 0,
                duration: n,
                ease: `none`,
                repeat: -1,
              })));
          }),
          () => {
            a.current?.kill();
          })
        : void 0;
    }, [t, n]);
    let o = [...e, ...e];
    return (0, k.jsx)(`div`, {
      className: `overflow-hidden`,
      style: {
        maskImage: `linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)`,
        WebkitMaskImage: `linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)`,
      },
      children: (0, k.jsx)(`div`, {
        ref: r,
        className: `flex gap-6 w-max`,
        children: o.map((e, n) =>
          (0, k.jsx)(ue, { testimonial: e }, `${t}-${e.id}-${n}`),
        ),
      }),
    });
  };
function fe() {
  let [e, t] = (0, w.useState)(!1),
    [n, r] = (0, w.useState)(!1);
  (0, w.useEffect)(() => {
    r(!0);
    let e = () => t(window.innerWidth < 768);
    return (
      e(),
      window.addEventListener(`resize`, e, { passive: !0 }),
      () => window.removeEventListener(`resize`, e)
    );
  }, []);
  let i = Z.slice(0, 4),
    a = [...Z.slice(4), Z[0]];
  return n
    ? (0, k.jsxs)(`section`, {
        className: `relative w-full z-30 py-16 md:py-24 overflow-hidden`,
        children: [
          (0, k.jsx)(Q, {}),
          e
            ? (0, k.jsx)(de, {})
            : (0, k.jsxs)(`div`, {
                className: `flex flex-col gap-6`,
                children: [
                  (0, k.jsx)($, {
                    testimonials: i,
                    direction: `left`,
                    speed: 40,
                  }),
                  (0, k.jsx)($, {
                    testimonials: a,
                    direction: `right`,
                    speed: 45,
                  }),
                ],
              }),
        ],
      })
    : (0, k.jsxs)(`section`, {
        className: `relative w-full z-30 py-16 md:py-24`,
        children: [
          (0, k.jsx)(Q, {}),
          (0, k.jsx)(`div`, { className: `h-[700px]` }),
        ],
      });
}
function pe() {
  return (0, k.jsxs)(`main`, {
    children: [
      (0, k.jsx)(ie, {}),
      (0, k.jsx)(J, {}),
      (0, k.jsx)(oe, {}),
      (0, k.jsx)(ce, {}),
      (0, k.jsx)(X, {}),
      (0, k.jsx)(x, {}),
      (0, k.jsx)(fe, {}),
      (0, k.jsx)(S, {}),
      (0, k.jsx)(C, {}),
    ],
  });
}
var me = n(pe);
export { me as default };
