import { a as e } from "./rolldown-runtime-BWaJ3C7D.js";
import { ct as t, t as n } from "./jsx-runtime-D_VUSgLJ.js";
import { t as r } from "./Image-CwHwcu2j.js";
import { t as i } from "./proxy-C1WP_itP.js";
import { t as a } from "./use-motion-value-9DmlGhxK.js";
import { t as o } from "./use-spring-gNAEhcmF.js";
import { t as s } from "./use-transform-SySk1PbZ.js";
import { t as c } from "./AnimatePresence-DWpXIFFb.js";
import { t as l } from "./gsap-Dm7UF3sG.js";
import { t as u } from "./ScrollTrigger-PHyRlFVX.js";
var d = e(t(), 1),
  f = n(),
  p = () =>
    (0, f.jsxs)(`div`, {
      className: `w-full text-center mb-6 sm:mb-8 md:mb-12 relative pt-8 sm:pt-16 md:pt-28 pb-10 sm:pb-16 md:pb-20`,
      children: [
        (0, f.jsx)(`div`, {
          className: `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 sm:w-75 sm:h-75 md:w-100 md:h-100 opacity-20 pointer-events-none`,
          children: (0, f.jsx)(`div`, {
            className: `absolute inset-0 rounded-full bg-linear-to-r from-purple-500/30 to-blue-500/30 blur-[60px] animate-pulse`,
          }),
        }),
        (0, f.jsxs)(`div`, {
          className: `relative flex flex-col items-center px-4`,
          children: [
            (0, f.jsx)(`p`, {
              className: `text-xs sm:text-sm uppercase tracking-wider text-neutral-500 dark:text-gray-300 mb-1 sm:mb-2 font-outfit`,
              children: `Crafting modern experiences`,
            }),
            (0, f.jsxs)(`div`, {
              className: `flex items-center`,
              children: [
                (0, f.jsx)(`h2`, {
                  className: `font-outfit font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-neutral-900 dark:text-white`,
                  children: `VENTURE`,
                }),
                (0, f.jsx)(`h2`, {
                  className: `work-text ml-1.5 sm:ml-2 md:ml-3 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl`,
                  children: `SHOWCASE`,
                }),
              ],
            }),
          ],
        }),
      ],
    }),
  m = {
    pink: {
      bg: `bg-pink-600`,
      star: `fill-pink-600 text-pink-400 bg-pink-600/20`,
    },
    emerald: {
      bg: `bg-emerald-600`,
      star: `fill-emerald-600 text-emerald-400 bg-emerald-600/20`,
    },
    green: {
      bg: `bg-green-600`,
      star: `fill-green-600 text-green-400 bg-green-600/20`,
    },
    brown: {
      bg: `bg-amber-700`,
      star: `fill-amber-700 text-amber-600 bg-amber-700/20`,
    },
    blue: {
      bg: `bg-blue-600`,
      star: `fill-blue-600 text-blue-400 bg-blue-600/20`,
    },
    purple: {
      bg: `bg-purple-600`,
      star: `fill-purple-600 text-purple-400 bg-purple-600/20`,
    },
    orange: {
      bg: `bg-orange-600`,
      star: `fill-orange-600 text-orange-400 bg-orange-600/20`,
    },
    neutral: {
      bg: `bg-neutral-500`,
      star: `fill-neutral-400 text-neutral-300 bg-neutral-600/20`,
    },
    red: { bg: `bg-red-600`, star: `fill-red-600 text-red-400 bg-red-600/20` },
    white: { bg: `bg-white`, star: `fill-white text-white bg-white/20` },
  },
  h = (e) => m[e] || m.pink,
  g = ({ className: e = `` }) =>
    (0, f.jsx)(`svg`, {
      width: `24`,
      height: `24`,
      viewBox: `0 0 24 24`,
      xmlns: `http://www.w3.org/2000/svg`,
      className: e,
      children: (0, f.jsx)(`path`, {
        d: `M12 1C12 1 12 8 10 10C8 12 1 12 1 12C1 12 8 12 10 14C12 16 12 23 12 23C12 23 12 16 14 14C16 12 23 12 23 12C23 12 16 12 14 10C12 8 12 1 12 1Z`,
      }),
    }),
  _ = ({ className: e = `` }) =>
    (0, f.jsxs)(`svg`, {
      xmlns: `http://www.w3.org/2000/svg`,
      width: `24`,
      height: `24`,
      viewBox: `0 0 24 24`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `2`,
      strokeLinecap: `round`,
      strokeLinejoin: `round`,
      className: e,
      "aria-hidden": `true`,
      children: [
        (0, f.jsx)(`path`, { d: `M5 12h14` }),
        (0, f.jsx)(`path`, { d: `m12 5 7 7-7 7` }),
      ],
    }),
  v = `h-4 w-4 object-contain`;
function y({ src: e }) {
  if (e.includes(`_dark`) && !e.includes(`nextjs_icon_dark`)) {
    let t = e.replace(`_dark`, `_light`);
    return (0, f.jsxs)(`span`, {
      "aria-hidden": `true`,
      className: `relative h-4 w-4 shrink-0`,
      children: [
        (0, f.jsx)(r, {
          alt: ``,
          "aria-hidden": `true`,
          className: `${v} dark:hidden`,
          height: 16,
          src: t,
          unoptimized: !0,
          width: 16,
        }),
        (0, f.jsx)(r, {
          alt: ``,
          "aria-hidden": `true`,
          className: `hidden ${v} dark:block`,
          height: 16,
          src: e,
          unoptimized: !0,
          width: 16,
        }),
      ],
    });
  }
  let t = e.includes(`nextjs_icon_dark`)
    ? `invert dark:invert-0`
    : e.includes(`RuneLogo`)
      ? `dark:invert`
      : ``;
  return (0, f.jsx)(r, {
    alt: ``,
    "aria-hidden": `true`,
    className: `${v} ${t}`,
    height: 16,
    src: e,
    unoptimized: !0,
    width: 16,
  });
}
var b = ({ details: e }) => {
    let t = h(e.color);
    return (0, f.jsxs)(`div`, {
      className: `mobile-project-info mt-4 sm:mt-5 p-4 sm:p-5 bg-neutral-100 dark:bg-white/5 rounded-xl sm:rounded-2xl border border-black/10 dark:border-white/10 lg:hidden`,
      children: [
        (0, f.jsxs)(`div`, {
          className: `flex items-center mb-2 sm:mb-3`,
          children: [
            (0, f.jsx)(`div`, {
              "aria-hidden": `true`,
              className: `mr-2 sm:mr-3 h-1 w-5 sm:w-6 rounded-full ${t.bg}`,
            }),
            (0, f.jsx)(`h3`, {
              className: `text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-white font-outfit`,
              children: e.title,
            }),
          ],
        }),
        (0, f.jsx)(`p`, {
          className: `text-neutral-600 dark:text-gray-300 mb-3 sm:mb-4 leading-relaxed font-outfit text-sm sm:text-base`,
          children: e.description,
        }),
        (0, f.jsx)(`ul`, {
          className: `list-none p-0 mb-4 sm:mb-5`,
          children: e.features.map((e, n) =>
            (0, f.jsxs)(
              `li`,
              {
                className: `flex items-start mb-1.5 sm:mb-2 text-neutral-600 dark:text-gray-300 text-xs sm:text-sm font-outfit`,
                children: [
                  (0, f.jsx)(g, {
                    className: `w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 mt-0.5 shrink-0 rounded-full p-0.5 ${t.star}`,
                  }),
                  e,
                ],
              },
              n,
            ),
          ),
        }),
        (0, f.jsx)(`div`, {
          className: `flex flex-wrap gap-1.5 sm:gap-2`,
          children: e.tech
            .slice(0, 6)
            .map((e, t) =>
              (0, f.jsxs)(
                `div`,
                {
                  className: `flex items-center gap-2 rounded-lg bg-muted dark:bg-[#111111] px-2 py-1 font-geist-mono text-[#111111] dark:text-neutral-300 border border-black/10 dark:border-white/10 shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.8)] transition-colors duration-300 hover:bg-muted/80 dark:hover:bg-[#111111] hover:text-[#111111] dark:hover:text-white dark:shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.2)]`,
                  children: [
                    (0, f.jsx)(y, { src: e.icon }),
                    (0, f.jsx)(`span`, {
                      className: `text-sm`,
                      children: e.name,
                    }),
                  ],
                },
                t,
              ),
            ),
        }),
      ],
    });
  },
  x = ({ x: e, y: t, isVisible: n }) =>
    (0, f.jsx)(c, {
      children:
        n &&
        (0, f.jsx)(i.div, {
          className: `pointer-events-none fixed z-50`,
          style: { left: e, top: t },
          initial: { opacity: 0, scale: 0.5 },
          animate: { opacity: 1, scale: 1 },
          exit: { opacity: 0, scale: 0.5 },
          transition: {
            opacity: { duration: 0.15 },
            scale: { duration: 0.15 },
          },
          children: (0, f.jsx)(`div`, {
            className: `-translate-x-1/2 -translate-y-1/2`,
            children: (0, f.jsxs)(`div`, {
              className: `pointer-events-none rounded-full border border-neutral-200/50 dark:border-white/10 bg-white/90 dark:bg-black/80 backdrop-blur-md shadow-xl text-neutral-900 dark:text-white`,
              children: [
                (0, f.jsx)(i.div, {
                  className: `rounded-full font-medium leading-none bg-transparent size-[96px] relative`,
                  animate: { rotate: 360 },
                  transition: { duration: 8, repeat: 1 / 0, ease: `linear` },
                  children: (0, f.jsx)(`div`, {
                    className: `absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2`,
                    children: (0, f.jsxs)(`svg`, {
                      viewBox: `0 0 100 100`,
                      overflow: `visible`,
                      fill: `transparent`,
                      className: `w-full h-full absolute inset-0`,
                      children: [
                        (0, f.jsx)(`path`, {
                          id: `curve-viewdetails`,
                          d: `M 0 50 L 0 50 A 1 1 0 0 1 100 50 L 100 50 L 100 50 A 1 1 0 0 1 0 50 L 0 50`,
                          strokeWidth: `none`,
                          fill: `transparent`,
                        }),
                        (0, f.jsx)(`text`, {
                          children: (0, f.jsx)(`textPath`, {
                            href: `#curve-viewdetails`,
                            startOffset: `0`,
                            dominantBaseline: `hanging`,
                            style: {
                              fontSize: `14px`,
                              fontWeight: 500,
                              wordSpacing: `4px`,
                              letterSpacing: `1.8px`,
                            },
                            className: `fill-neutral-900 dark:fill-[rgba(255,255,255,0.95)]`,
                            children: `VISIT PROJECT · VISIT PROJECT ·`,
                          }),
                        }),
                      ],
                    }),
                  }),
                }),
                (0, f.jsxs)(`svg`, {
                  xmlns: `http://www.w3.org/2000/svg`,
                  width: 24,
                  height: 24,
                  viewBox: `0 0 24 24`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  className: `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-12 rounded-full bg-neutral-100 dark:bg-white/15 p-3 text-neutral-900 dark:text-white shadow-sm`,
                  "aria-hidden": `true`,
                  children: [
                    (0, f.jsx)(`path`, {
                      d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,
                    }),
                    (0, f.jsx)(`circle`, { cx: `12`, cy: `12`, r: `3` }),
                  ],
                }),
              ],
            }),
          }),
        }),
    }),
  S = ({ imageSrc: e, alt: t, gradient: n, delay: a = 0 }) =>
    (0, f.jsx)(i.div, {
      className: `relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg`,
      style: { background: n, height: `190.41px` },
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, delay: a },
      children: (0, f.jsx)(`div`, {
        className: `absolute inset-x-0 top-4 sm:top-5 flex justify-center`,
        children: (0, f.jsxs)(`div`, {
          className: `relative w-[55%] max-w-[190px]`,
          style: { padding: `2px` },
          children: [
            (0, f.jsx)(`div`, {
              className: `absolute inset-0 rounded-[18px] sm:rounded-[22px]`,
              style: {
                background: `linear-gradient(145deg, #5a5a5a 0%, #2a2a2a 20%, #1a1a1a 40%, #3a3a3a 60%, #4a4a4a 80%, #2a2a2a 100%)`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1px 0 rgba(0,0,0,0.5), 0 8px 20px rgba(0,0,0,0.4)`,
              },
            }),
            (0, f.jsx)(`div`, {
              className: `absolute left-0 top-[10%] bottom-0 w-[2px] rounded-l-full`,
              style: {
                background: `linear-gradient(180deg, #666 0%, #999 20%, #777 40%, #aaa 60%, #888 80%, #555 100%)`,
              },
            }),
            (0, f.jsx)(`div`, {
              className: `absolute right-0 top-[10%] bottom-0 w-[2px] rounded-r-full`,
              style: {
                background: `linear-gradient(180deg, #555 0%, #888 20%, #666 40%, #999 60%, #777 80%, #666 100%)`,
              },
            }),
            (0, f.jsx)(`div`, {
              className: `absolute top-0 left-[15%] right-[15%] h-[2px] rounded-t-full`,
              style: {
                background: `linear-gradient(90deg, #444 0%, #888 30%, #bbb 50%, #888 70%, #444 100%)`,
              },
            }),
            (0, f.jsx)(`div`, {
              className: `absolute top-[18%] -left-[1.5px] w-[3px] h-[8%] rounded-l-sm`,
              style: { background: `linear-gradient(90deg, #777, #333)` },
            }),
            (0, f.jsx)(`div`, {
              className: `absolute top-[30%] -left-[1.5px] w-[3px] h-[12%] rounded-l-sm`,
              style: { background: `linear-gradient(90deg, #777, #333)` },
            }),
            (0, f.jsx)(`div`, {
              className: `absolute top-[25%] -right-[1.5px] w-[3px] h-[15%] rounded-r-sm`,
              style: { background: `linear-gradient(270deg, #777, #333)` },
            }),
            (0, f.jsx)(`div`, {
              className: `absolute top-1.5 left-1/2 -translate-x-1/2 w-10 sm:w-12 h-2.5 sm:h-3 bg-black rounded-full z-20`,
              style: { boxShadow: `inset 0 1px 2px rgba(0,0,0,0.8)` },
            }),
            (0, f.jsxs)(`div`, {
              className: `relative bg-white rounded-[14px] sm:rounded-[18px] overflow-hidden`,
              style: { border: `1px solid rgba(0,0,0,0.8)` },
              children: [
                (0, f.jsx)(r, {
                  src: e,
                  alt: t,
                  width: 280,
                  height: 580,
                  className: `w-full h-auto object-cover object-top`,
                  unoptimized: !0,
                }),
                (0, f.jsx)(`div`, {
                  className: `absolute inset-0 bg-gradient-to-br from-white/6 via-transparent to-transparent pointer-events-none`,
                }),
              ],
            }),
          ],
        }),
      }),
    }),
  C = ({
    imageSrc: e,
    alt: t,
    gradient: n,
    isHovered: a,
    imageFit: o = `cover`,
  }) =>
    (0, f.jsx)(i.div, {
      className: `relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg h-full`,
      style: { background: n },
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.5, delay: 0.1 },
      children: (0, f.jsx)(`div`, {
        className: `p-3 sm:p-4 lg:p-5 h-full flex items-center justify-center`,
        children: (0, f.jsx)(`div`, {
          className: `relative w-full h-full flex flex-col items-center justify-center`,
          children: (0, f.jsxs)(`div`, {
            className: `relative w-full aspect-[16/10] bg-[#1a1a1a] rounded-lg sm:rounded-xl shadow-2xl p-[1.5%] sm:p-[1.2%] ring-1 ring-white/10 group transform-gpu`,
            children: [
              (0, f.jsxs)(`div`, {
                className: `relative w-full h-full bg-black rounded-md sm:rounded-lg overflow-hidden ring-1 ring-white/5`,
                children: [
                  (0, f.jsxs)(`div`, {
                    className: `absolute top-0 left-1/2 -translate-x-1/2 w-[14%] sm:w-[12%] h-[6%] sm:h-[7%] bg-black rounded-b-md sm:rounded-b-lg z-20 flex items-end justify-center pb-1 border-b border-x border-white/10 shadow-sm`,
                    children: [
                      (0, f.jsx)(`div`, {
                        className: `w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#111] ring-1 ring-white/20 opacity-80 shadow-inner`,
                      }),
                      (0, f.jsx)(`div`, {
                        className: `absolute right-[25%] top-[50%] w-0.5 h-0.5 rounded-full bg-blue-900/40`,
                      }),
                    ],
                  }),
                  (0, f.jsxs)(`div`, {
                    className: `relative w-full h-full bg-white`,
                    children: [
                      (0, f.jsx)(r, {
                        src: e,
                        alt: t,
                        width: 1200,
                        height: 750,
                        className: `w-full h-full object-${o} object-top`,
                        unoptimized: !0,
                        priority: !0,
                      }),
                      (0, f.jsx)(`div`, {
                        className: `absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none mix-blend-overlay z-10 opacity-50`,
                      }),
                    ],
                  }),
                ],
              }),
              (0, f.jsx)(`div`, {
                className: `absolute bottom-[-2px] left-1/2 -translate-x-1/2 w-[20%] h-[3px] bg-[#333] rounded-b-lg opacity-80`,
              }),
            ],
          }),
        }),
      }),
    }),
  w = (0, d.forwardRef)(
    ({ project: e, style: t, details: n, isIPad: r }, i) => {
      let [o, s] = (0, d.useState)(!1),
        [c, l] = (0, d.useState)(!1),
        u = (0, d.useRef)(null),
        p = a(0),
        m = a(0);
      (0, d.useEffect)(() => {
        let e = () => {
          l(window.innerWidth < 1024);
        };
        return (
          e(),
          window.addEventListener(`resize`, e),
          () => window.removeEventListener(`resize`, e)
        );
      }, []);
      let h = (e) => {
          if (c || !u.current) return;
          let t = u.current.getBoundingClientRect(),
            n = Math.max(t.left + 48, Math.min(e.clientX, t.right - 48)),
            r = Math.max(t.top + 48, Math.min(e.clientY, t.bottom - 48));
          (p.set(n), m.set(r));
        },
        g = (e) => {
          if (c || !u.current) return;
          let t = u.current.getBoundingClientRect(),
            n = Math.max(t.left + 48, Math.min(e.clientX, t.right - 48)),
            r = Math.max(t.top + 48, Math.min(e.clientY, t.bottom - 48));
          (p.set(n), m.set(r), s(!0));
        },
        _ = () => {
          s(!1);
        },
        v = t.gradient;
      return (0, f.jsxs)(f.Fragment, {
        children: [
          !c && (0, f.jsx)(x, { x: p, y: m, isVisible: o }),
          (0, f.jsx)(`div`, {
            ref: i,
            className: `project-card w-full ${r ? `` : `lg:project-card-animate`}`,
            children: (0, f.jsxs)(`div`, {
              className: `flex flex-col w-full lg:max-w-[865px]`,
              style: { margin: 0, border: 0 },
              children: [
                (0, f.jsx)(`a`, {
                  href: e.url,
                  draggable: `false`,
                  className: `project-frame group relative block w-full lg:max-w-[865px] lg:h-auto lg:min-h-[350px]`,
                  style: { background: `transparent` },
                  children: (0, f.jsxs)(`div`, {
                    ref: u,
                    className: `relative w-full h-full`,
                    onMouseMove: h,
                    onMouseEnter: g,
                    onMouseLeave: _,
                    children: [
                      (0, f.jsxs)(`div`, {
                        className: `hidden sm:grid sm:grid-cols-[minmax(160px,28%)_minmax(0,1fr)] lg:grid-cols-[minmax(200px,262px)_minmax(400px,1fr)] gap-3 sm:gap-4 lg:gap-5 h-full justify-center w-full`,
                        children: [
                          (0, f.jsxs)(`div`, {
                            className: `flex flex-col gap-4 lg:gap-[30px]`,
                            children: [
                              (0, f.jsx)(S, {
                                imageSrc: e.mobile1,
                                alt: `${e.title} Mobile View 1`,
                                gradient: v,
                                delay: 0,
                              }),
                              (0, f.jsx)(S, {
                                imageSrc: e.mobile2,
                                alt: `${e.title} Mobile View 2`,
                                gradient: v,
                                delay: 0.15,
                              }),
                            ],
                          }),
                          (0, f.jsx)(`div`, {
                            className: `h-full`,
                            children: (0, f.jsx)(C, {
                              imageSrc: e.image,
                              alt: e.title,
                              gradient: v,
                              isHovered: o,
                              imageFit: e.imageFit,
                            }),
                          }),
                        ],
                      }),
                      (0, f.jsx)(`div`, {
                        className: `sm:hidden aspect-[16/10]`,
                        children: (0, f.jsx)(C, {
                          imageSrc: e.image,
                          alt: e.title,
                          gradient: v,
                          isHovered: o,
                          imageFit: e.imageFit,
                        }),
                      }),
                    ],
                  }),
                }),
                (0, f.jsx)(b, { details: n }),
              ],
            }),
          }),
        ],
      });
    },
  );
w.displayName = `ProjectCard`;
var T = ({ details: e, isActive: t, isIPad: n }) => {
    let r = h(e.color);
    return n || t
      ? (0, f.jsxs)(`div`, {
          className: `flex w-full h-auto lg:h-[400px] relative`,
          style: { paddingRight: `20px` },
          children: [
            (0, f.jsx)(`div`, {
              "aria-hidden": `true`,
              className: `my-4 mr-4 rounded-full flex-shrink-0 ${r.bg}`,
              style: { width: `24px`, height: `4px` },
            }),
            (0, f.jsxs)(`div`, {
              className: `flex flex-col items-start w-full`,
              children: [
                (0, f.jsx)(`h3`, {
                  className: `text-2xl lg:text-3xl font-bold text-neutral-900 dark:text-white font-outfit leading-tight`,
                  children: e.title,
                }),
                (0, f.jsx)(`p`, {
                  className: `my-3 text-sm lg:text-base font-light text-neutral-600 dark:text-gray-300 font-outfit leading-relaxed max-w-prose`,
                  children: e.description,
                }),
                (0, f.jsx)(`ul`, {
                  className: `mt-2 lg:mt-4 flex flex-col gap-y-2 text-sm lg:text-base text-neutral-600 dark:text-gray-200/85`,
                  children: e.features.map((e, t) =>
                    (0, f.jsxs)(
                      i.li,
                      {
                        className: `flex items-start text-sm font-outfit`,
                        initial: { opacity: 0, y: 20 },
                        animate: { opacity: 1, y: 0 },
                        transition: {
                          type: `spring`,
                          stiffness: 260,
                          damping: 15,
                          mass: 1,
                          delay: t * 0.1,
                        },
                        children: [
                          (0, f.jsx)(g, {
                            className: `mt-0.5 mr-2 size-4 lg:size-5 shrink-0 rounded-full lg:bg-white lg:dark:bg-black ${r.star}`,
                          }),
                          (0, f.jsx)(`span`, {
                            className: `leading-tight`,
                            children: e,
                          }),
                        ],
                      },
                      t,
                    ),
                  ),
                }),
                (0, f.jsx)(`div`, {
                  className: `mt-6 lg:mt-8 flex flex-wrap gap-2 lg:gap-3 text-xs lg:text-sm`,
                  children: e.tech.map((e, t) => {
                    let n = t >= 2;
                    return (0, f.jsxs)(
                      i.div,
                      {
                        initial: n ? { opacity: 0, scale: 0.5 } : !1,
                        animate: n ? { opacity: 1, scale: 1 } : !1,
                        transition: n
                          ? {
                              type: `spring`,
                              stiffness: 300,
                              damping: 20,
                              delay: 0.2 + (t - 2) * 0.1,
                            }
                          : void 0,
                        className: `flex items-center gap-2 rounded-lg bg-muted dark:bg-[#111111] px-2 py-1 font-geist-mono text-[#111111] dark:text-neutral-300 border border-black/10 dark:border-white/10 shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.8)] transition-colors duration-300 hover:bg-muted/80 dark:hover:bg-[#111111] hover:text-[#111111] dark:hover:text-white dark:shadow-[inset_0_0.7px_0_0_rgba(255,255,255,0.2)]`,
                        children: [
                          (0, f.jsx)(y, { src: e.icon }),
                          (0, f.jsx)(`span`, {
                            className: `text-sm`,
                            children: e.name,
                          }),
                        ],
                      },
                      t,
                    );
                  }),
                }),
              ],
            }),
          ],
        })
      : null;
  },
  E = ({ href: e = `https://github.com/ksparth12` }) =>
    (0, f.jsx)(`div`, {
      className: `w-full flex justify-center items-center py-6 pb-16 sm:py-8 sm:pb-20 lg:py-20 lg:pb-20`,
      children: (0, f.jsxs)(`a`, {
        className: `group flex w-fit items-center justify-center gap-2 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors duration-300 font-outfit`,
        href: e,
        target: `_blank`,
        rel: `noopener noreferrer`,
        children: [
          `See more projects`,
          (0, f.jsx)(`div`, {
            className: `size-6 overflow-hidden rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 transition-colors duration-500 group-hover:bg-black/10 dark:group-hover:bg-white/10`,
            children: (0, f.jsxs)(`div`, {
              className: `flex w-12 -translate-x-1/2 transition-transform duration-500 ease-in-out group-hover:translate-x-0`,
              children: [
                (0, f.jsx)(`span`, {
                  className: `flex size-6`,
                  children: (0, f.jsx)(_, {
                    className: `m-auto size-3.5 text-neutral-600 dark:text-neutral-300 group-hover:text-black dark:group-hover:text-white transition-colors`,
                  }),
                }),
                (0, f.jsx)(`span`, {
                  className: `flex size-6`,
                  children: (0, f.jsx)(_, {
                    className: `m-auto size-3.5 text-neutral-600 dark:text-neutral-300 group-hover:text-black dark:group-hover:text-white transition-colors`,
                  }),
                }),
              ],
            }),
          }),
        ],
      }),
    }),
  D = [
    {
      id: 1,
      title: `Rune`,
      image: `/images/projects/Project Images/runemain.png`,
      mobile1: `/images/projects/Project Images/Updated/Rune1.PNG`,
      mobile2: `/images/projects/Project Images/Updated/Rune2.PNG`,
      url: `https://rune.codes`,
    },
    {
      id: 4,
      title: `Wensity UI`,
      image: `/images/projects/Project Images/wensityui.webp`,
      mobile1: `/images/projects/Project Images/Mobile/Mobile_Wensity1.webp`,
      mobile2: `/images/projects/Project Images/Mobile/Mobile_Wensity2.webp`,
      imageFit: `contain`,
      url: `https://ui.wensity.com`,
    },
    {
      id: 3,
      title: `RuneHub`,
      image: `/images/projects/Project Images/runehub.png`,
      mobile1: `/images/projects/Project Images/Updated/RuneHub1.PNG`,
      mobile2: `/images/projects/Project Images/Updated/RuneHub2.PNG`,
      url: `https://rune.codes/hub`,
    },
    {
      id: 5,
      title: `RuneCareer`,
      image: `/images/projects/Project Images/runecareer.png`,
      mobile1: `/images/projects/Project Images/Updated/RuneCareer1.PNG`,
      mobile2: `/images/projects/Project Images/Updated/RuneCareer2.PNG`,
      url: `https://rune.codes/career`,
    },
    {
      id: 2,
      title: `RuneAI`,
      image: `/images/projects/Project Images/1runeai.png`,
      mobile1: `/images/projects/Project Images/Mobile/Mobile_RuneAI1.PNG`,
      mobile2: `/images/projects/Project Images/Mobile/Mobile_RuneAI2.PNG`,
      imageFit: `fill`,
      url: `https://ai.rune.codes`,
    },
    {
      id: 6,
      title: `Old Portfolio`,
      image: `/images/projects/1Portfolio.png`,
      mobile1: `/images/projects/Project Images/Mobile/Mobile_Porto1.PNG`,
      mobile2: `/images/projects/Project Images/Mobile/Mobile_Porto2.png`,
      url: `https://old.parthh.in`,
    },
  ],
  O = [
    {
      gradient: `linear-gradient(10deg, rgb(153, 27, 27) 49.9%, rgb(153, 27, 27) 81.7%, rgb(239, 68, 68) 99.88%, rgb(249, 215, 147) 113.5%)`,
      textColor: `text-red-300`,
      shadow: `shadow-[0_0_30px_#DC2626]`,
      headerText: `All-in-one productivity toolkit with 145+ powerful tools for learning, creating, and working smarter.`,
    },
    {
      gradient: `linear-gradient(10deg, rgb(88, 28, 135) 49.9%, rgb(88, 28, 135) 81.7%, rgb(168, 85, 247) 99.88%, rgb(233, 213, 255) 113.5%)`,
      textColor: `text-purple-200`,
      shadow: `shadow-[0_0_30px_#7E22CE]`,
      headerText: `Motion-rich, production-ready components, blocks & templates. Ship faster with Wensity CLI.`,
    },
    {
      gradient: `linear-gradient(10deg, rgb(41, 50, 203) 49.9%, rgb(41, 50, 203) 81.7%, rgb(121, 128, 255) 99.88%, rgb(249, 215, 147) 113.5%)`,
      textColor: `text-blue-300`,
      shadow: `shadow-[0_0_30px_#2932CB]`,
      headerText: `Comprehensive programming education platform with tutorials, articles, and tech trends.`,
    },
    {
      gradient: `linear-gradient(10deg, rgb(136, 19, 55) 49.9%, rgb(136, 19, 55) 81.7%, rgb(190, 24, 93) 99.88%, rgb(251, 207, 232) 113.5%)`,
      textColor: `text-rose-200`,
      shadow: `shadow-[0_0_30px_#9F1239]`,
      headerText: `Career suite with resume builder, ATS checker, LaTeX editor, and AI-powered templates.`,
    },
    {
      gradient: `linear-gradient(12deg, rgb(63, 63, 70) 49.9%, rgb(113, 113, 122) 81.7%, rgb(212, 212, 216) 99.88%, rgb(250, 250, 250) 113.5%)`,
      textColor: `text-zinc-200`,
      shadow: `shadow-[0_0_30px_#71717A]`,
      headerText: `Revolutionary AI-powered educational platform with personalized learning experiences.`,
    },
    {
      gradient: `linear-gradient(10deg, rgb(153, 27, 27) 49.9%, rgb(153, 27, 27) 81.7%, rgb(239, 68, 68) 99.88%, rgb(249, 215, 147) 113.5%)`,
      textColor: `text-red-300`,
      shadow: `shadow-[0_0_30px_#DC2626]`,
      headerText: `A stunning portfolio template showcasing creative design and modern web aesthetics.`,
    },
  ],
  k = [
    {
      title: `Rune`,
      description: `🚀 Rune is your all-in-one productivity toolkit featuring 145+ powerful tools for learning, creating, and working smarter. From text & writing tools, PDF management, image editing, video processing, to developer utilities, calculators, and AI-powered assistants—Rune empowers students, professionals, and creators with free 24/7 access to streamline their workflow.`,
      features: [
        `145+ free tools including text editors, PDF converters, and image processors`,
        `AI-powered tools for writing, summarizing, and content creation`,
        `Developer utilities with JSON formatter, regex tester, and code tools`,
      ],
      tech: [
        { name: `React`, icon: `/icons/React_dark.svg` },
        { name: `TypeScript`, icon: `/icons/typescript.svg` },
        { name: `Next.js`, icon: `/icons/nextjs_icon_dark.svg` },
        { name: `Tailwind CSS`, icon: `/icons/tailwindcss.svg` },
        { name: `RuneAI`, icon: `/icons/RuneLogo.svg` },
        { name: `Framer Motion`, icon: `/icons/framer_dark.svg` },
        { name: `Node.js`, icon: `/icons/nodejs.svg` },
        { name: `Vercel`, icon: `/icons/Vercel_dark.svg` },
      ],
      color: `red`,
    },
    {
      title: `Wensity UI`,
      description: `🚀 Wensity UI is a motion-rich component library delivering smooth, production-ready blocks, templates, and primitives. Powered by the Wensity CLI, you can scaffold entire pages in seconds — beautifully animated, fully responsive, and built on Next.js, React, Tailwind CSS, and Framer Motion.`,
      features: [
        `Motion-rich, production-ready components with smooth animations out of the box`,
        `Pre-built blocks and templates to ship entire pages in minutes`,
        `Wensity CLI for blazing-fast project scaffolding and component installation`,
      ],
      tech: [
        { name: `Next.js`, icon: `/icons/nextjs_icon_dark.svg` },
        { name: `React`, icon: `/icons/React_dark.svg` },
        { name: `TypeScript`, icon: `/icons/typescript.svg` },
        { name: `Tailwind CSS`, icon: `/icons/tailwindcss.svg` },
        { name: `Motion`, icon: `/icons/Motion_dark.svg` },
        { name: `Framer Motion`, icon: `/icons/framer_dark.svg` },
        { name: `GSAP`, icon: `/icons/gsap.svg` },
        { name: `Vercel`, icon: `/icons/Vercel_dark.svg` },
      ],
      color: `red`,
    },
    {
      title: `RuneHub`,
      description: `🚀 RuneHub is a comprehensive programming education platform featuring extensive tutorials and articles on different programming languages, frameworks, and technologies. It includes a dedicated tech trends section with the latest industry news and insights, now powered by its own powerful custom CMS.`,
      features: [
        `62+ topics to study across different programming languages and technologies`,
        `RuneAI powered key insights for accelerated learning`,
        `Developer focused UX with its own powerful custom CMS`,
      ],
      tech: [
        { name: `React`, icon: `/icons/React_dark.svg` },
        { name: `TypeScript`, icon: `/icons/typescript.svg` },
        { name: `Next.js`, icon: `/icons/nextjs_icon_dark.svg` },
        { name: `Tailwind CSS`, icon: `/icons/tailwindcss.svg` },
        { name: `RuneAI`, icon: `/icons/RuneLogo.svg` },
        { name: `Prism.js`, icon: `/icons/Prisma_dark.svg` },
        { name: `Algolia`, icon: `/icons/algolia.svg` },
        { name: `Vercel`, icon: `/icons/Vercel_dark.svg` },
        { name: `Node.js`, icon: `/icons/nodejs.svg` },
        { name: `ESLint`, icon: `/icons/ESLint_dark.svg` },
      ],
      color: `blue`,
    },
    {
      title: `RuneCareer`,
      description: `🚀 RuneCareer is a complete career suite with a resume builder, LaTeX editor, ATS checker, and AI-guided cover and resignation letters. Pro templates and Rune AI suggestions help you ship polished applications fast.`,
      features: [
        `Resume builder with pro templates and one-click formatting`,
        `LaTeX editor with live preview for academic CVs`,
        `ATS checker plus AI-assisted cover and resignation letters`,
      ],
      tech: [
        { name: `React`, icon: `/icons/React_dark.svg` },
        { name: `TypeScript`, icon: `/icons/typescript.svg` },
        { name: `Next.js`, icon: `/icons/nextjs_icon_dark.svg` },
        { name: `Tailwind CSS`, icon: `/icons/tailwindcss.svg` },
        { name: `RuneAI`, icon: `/icons/RuneLogo.svg` },
        { name: `Framer Motion`, icon: `/icons/framer_dark.svg` },
        { name: `Appwrite`, icon: `/icons/appwrite.svg` },
        { name: `Node.js`, icon: `/icons/nodejs.svg` },
        { name: `Vercel`, icon: `/icons/Vercel_dark.svg` },
      ],
      color: `red`,
    },
    {
      title: `RuneAI`,
      description: `🚀 Rune AI featuring a powerful RAG system, three specialized models (Fast, Thinking, Pro), and a massive 500K context limit. Includes advanced Web Search capable of deep research and intelligent Tool Calling automation.`,
      features: [
        `Powered by its own dedicated server for AI models hosted on Digital Ocean`,
        `Massive 500K context limit for deep document analysis`,
        `Advanced Web Search and intelligent automated Tool Calling`,
      ],
      tech: [
        { name: `RuneAI`, icon: `/icons/RuneLogo.svg` },
        { name: `LangGraph`, icon: `/icons/langgraph.svg` },
        { name: `Tavily`, icon: `/icons/tavily.svg` },
        { name: `Appwrite`, icon: `/icons/appwrite.svg` },
        { name: `Next.js`, icon: `/icons/nextjs_icon_dark.svg` },
        { name: `Vercel`, icon: `/icons/Vercel_dark.svg` },
        { name: `Tailwind CSS`, icon: `/icons/tailwindcss.svg` },
        { name: `Framer Motion`, icon: `/icons/framer_dark.svg` },
        { name: `Chart.js`, icon: `/icons/chartjs.svg` },
      ],
      color: `orange`,
    },
    {
      title: `Old Portfolio`,
      description: `🚀 A premium, high-performance portfolio crafted for the modern web. Featuring fluid GSAP animations, physics-based interactions, and a polished aesthetic, this template sets a new standard for creative developers. Built with a robust stack including Next.js, Prisma, and Zustand, it offers a seamless blend of design excellence and engineering precision.`,
      features: [
        `Premium, high-performance design with fluid GSAP animations`,
        `Physics-based interactions and advanced state management`,
        `Robust full-stack architecture with Prisma and Node.js`,
      ],
      tech: [
        { name: `React`, icon: `/icons/React_dark.svg` },
        { name: `TypeScript`, icon: `/icons/typescript.svg` },
        { name: `Next.js`, icon: `/icons/nextjs_icon_dark.svg` },
        { name: `Node.js`, icon: `/icons/nodejs.svg` },
        { name: `Tailwind CSS`, icon: `/icons/tailwindcss.svg` },
        { name: `GSAP`, icon: `/icons/gsap.svg` },
        { name: `Prisma`, icon: `/icons/Prisma_dark.svg` },
        { name: `Zustand`, icon: `/icons/zustand-original.svg` },
        { name: `Motion`, icon: `/icons/Motion_dark.svg` },
        { name: `Vercel`, icon: `/icons/Vercel_dark.svg` },
      ],
      color: `red`,
    },
  ],
  A = () => {
    let [e, t] = (0, d.useState)(!1),
      [n, r] = (0, d.useState)(!1),
      [i, a] = (0, d.useState)(!1);
    return (
      (0, d.useEffect)(() => {
        let e = () => {
          let e = window.innerWidth,
            n = e >= 820 && e <= 844,
            i = e >= 768 && e <= 1024,
            o = e < 768;
          (r(n), t(i), a(o));
        };
        return (
          e(),
          window.addEventListener(`resize`, e),
          () => {
            window.removeEventListener(`resize`, e);
          }
        );
      }, []),
      { isIPad: e, isIPad11: n, isMobile: i }
    );
  };
typeof window < `u` && l.registerPlugin(u);
var j = ({ projectCount: e, isIPad: t }) => {
    let [n, r] = (0, d.useState)(0),
      [i, a] = (0, d.useState)(0),
      o = (0, d.useRef)(Array(e).fill(null)),
      s = (0, d.useRef)(null),
      c = (0, d.useRef)(null),
      f = (0, d.useRef)([]),
      p = (0, d.useRef)(null),
      m = (0, d.useCallback)(() => {
        (f.current.forEach((e) => e.kill()),
          (f.current = []),
          (p.current &&= (p.current.kill(), null)));
      }, []);
    return (
      (0, d.useEffect)(() => {
        if (t || typeof window > `u` || !(window.innerWidth >= 1024)) return;
        let e = setTimeout(() => {
            let e = s.current,
              t = c.current,
              n = document.getElementById(`projects-section`);
            if (!e || !t || !n) return;
            m();
            let i = o.current[o.current.length - 1],
              d = e.offsetHeight || 400;
            ((p.current = u.create({
              trigger: t,
              start: `top top+=160`,
              end: () =>
                i
                  ? `+=${i.offsetTop + i.offsetHeight - d + 2}`
                  : `bottom bottom-=400`,
              pin: e,
              pinSpacing: !1,
              anticipatePin: 1,
              onUpdate: (e) => {
                a(e.progress);
              },
            })),
              o.current.forEach((e, t) => {
                if (!e) return;
                let n = u.create({
                  trigger: e,
                  start: `top center`,
                  end: `bottom center`,
                  onEnter: () => r(t),
                  onEnterBack: () => r(t),
                });
                (f.current.push(n),
                  l.fromTo(
                    e,
                    { opacity: 0, y: 50, scale: 0.95, rotation: 0.01 },
                    {
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      rotation: 0.01,
                      ease: `power2.out`,
                      force3D: !0,
                      scrollTrigger: {
                        trigger: e,
                        start: `top bottom-=50`,
                        end: `top center+=100`,
                        scrub: 0.5,
                        toggleActions: `play none none reverse`,
                      },
                    },
                  ));
                let i = e.querySelector(`.project-frame`);
                i &&
                  l.to(i, {
                    y: -20,
                    ease: `none`,
                    rotation: 0.01,
                    force3D: !0,
                    scrollTrigger: {
                      trigger: e,
                      start: `top bottom`,
                      end: `bottom top`,
                      scrub: 0.5,
                    },
                  });
              }),
              u.refresh());
          }, 200),
          n = () => {
            window.innerWidth >= 1024 && u.refresh();
          };
        return (
          window.addEventListener(`resize`, n),
          () => {
            (clearTimeout(e), window.removeEventListener(`resize`, n), m());
          }
        );
      }, [t, e, m]),
      (0, d.useEffect)(() => {
        (!t && typeof window < `u` && window.innerWidth >= 1024) ||
          o.current.forEach((e) => {
            e && ((e.style.opacity = `1`), (e.style.transform = `none`));
          });
      }, [t]),
      {
        projectRefs: o,
        stickyBoxRef: s,
        containerRef: c,
        activeProjectIndex: n,
        setProjectRef: (0, d.useCallback)(
          (e, n) => {
            ((o.current[n] = e),
              e &&
                (e.setAttribute(`data-index`, n.toString()),
                (t || (typeof window < `u` && window.innerWidth < 1024)) &&
                  ((e.style.opacity = `1`), (e.style.transform = `none`))));
          },
          [t],
        ),
        scrollProgress: i,
      }
    );
  },
  M = ({ showHeading: e = !0 }) => {
    let { isIPad: t, isIPad11: n } = A(),
      c = t || n,
      {
        projectRefs: l,
        stickyBoxRef: u,
        containerRef: m,
        activeProjectIndex: h,
        setProjectRef: g,
        scrollProgress: _,
      } = j({ projectCount: D.length, isIPad: c }),
      v = a(_ * 100),
      y = o(v, { damping: 30, stiffness: 100, mass: 0.5 }),
      b = s(y, [0, 100], [0, 1]),
      x = s(y, (e) => `${e}%`);
    return (
      d.useEffect(() => {
        v.set(_ * 100);
      }, [_, v]),
      (0, f.jsxs)(`section`, {
        id: `projects-section`,
        className: `w-full min-h-screen flex flex-col justify-start items-center z-20 font-outfit px-4 sm:px-6 lg:px-4 py-12 sm:py-16 lg:pt-16 pb-24 sm:pb-32 lg:pb-[200px]`,
        style: {
          margin: 0,
          border: 0,
          position: `relative`,
          overflow: `hidden`,
        },
        children: [
          e && (0, f.jsx)(p, {}),
          (0, f.jsxs)(`div`, {
            className: `flex flex-col w-full lg:max-w-[1488.8px]`,
            style: { margin: 0, border: 0, padding: 0, position: `relative` },
            children: [
              (0, f.jsxs)(`div`, {
                className: `flex flex-col lg:flex-row w-full relative`,
                style: {
                  gap: `clamp(2rem, 5vw, 4rem)`,
                  margin: 0,
                  border: 0,
                  padding: 0,
                  position: `relative`,
                },
                children: [
                  (0, f.jsx)(`div`, {
                    ref: m,
                    id: `left-box-container`,
                    className: `hidden lg:block lg:w-[40%] xl:w-[35%] lg:min-w-[340px] relative`,
                    children: (0, f.jsxs)(`div`, {
                      ref: u,
                      id: `sticky-box`,
                      className: `z-50 w-full relative flex`,
                      style: { height: `auto`, minHeight: `400px` },
                      children: [
                        (0, f.jsx)(`div`, {
                          className: `absolute -right-6 top-0 h-full w-8 z-10`,
                          children: (0, f.jsxs)(`div`, {
                            className: `relative h-full w-full`,
                            children: [
                              (0, f.jsx)(`div`, {
                                className: `absolute top-0 bottom-0 left-1/2 w-1.5 -translate-x-1/2 rounded-full bg-neutral-200 dark:bg-neutral-800 shadow-[inset_0_2px_1.5px_rgba(165,174,184,0.62)] dark:shadow-[inset_0_2px_1.5px_rgba(165,174,184,0.62)]`,
                                children: (0, f.jsx)(i.div, {
                                  className: `absolute inset-0 w-full origin-top rounded-full bg-gradient-to-t from-orange-600 from-[0%] via-yellow-500 via-[10%] to-transparent`,
                                  style: { scaleY: b, opacity: +(_ > 0) },
                                }),
                              }),
                              (0, f.jsx)(i.div, {
                                className: `absolute -right-0.5 z-10 flex`,
                                style: { top: x, height: `36px`, y: `-50%` },
                                children: (0, f.jsx)(i.div, {
                                  className: `relative h-9 w-9 overflow-hidden rounded-full border-2 border-white dark:border-neutral-900 bg-white dark:bg-neutral-900 shadow-md`,
                                  whileHover: { scale: 1.15 },
                                  transition: {
                                    type: `spring`,
                                    stiffness: 400,
                                    damping: 17,
                                  },
                                  children: (0, f.jsx)(r, {
                                    alt: `Profile`,
                                    src: `/images/my-image/Main-Avatar.jpeg`,
                                    fill: !0,
                                    className: `object-cover`,
                                    sizes: `36px`,
                                    priority: !0,
                                  }),
                                }),
                              }),
                            ],
                          }),
                        }),
                        (0, f.jsx)(`div`, {
                          className: `flex-1 w-full`,
                          children: k.map((e, t) =>
                            (0, f.jsx)(
                              T,
                              { details: e, isActive: h === t, isIPad: c },
                              t,
                            ),
                          ),
                        }),
                      ],
                    }),
                  }),
                  (0, f.jsx)(`div`, {
                    className: `right-container flex flex-col gap-8 sm:gap-10 lg:gap-y-24 w-full lg:flex-1 lg:min-w-0`,
                    children: D.map((e, t) => {
                      let n = O[t],
                        r = k[t];
                      return !n || !r
                        ? null
                        : (0, f.jsx)(
                            w,
                            {
                              ref: (e) => g(e, t),
                              project: e,
                              style: n,
                              details: r,
                              isIPad: c,
                            },
                            e.id,
                          );
                    }),
                  }),
                ],
              }),
              (0, f.jsx)(E, {}),
            ],
          }),
        ],
      })
    );
  };
export { M as t };
