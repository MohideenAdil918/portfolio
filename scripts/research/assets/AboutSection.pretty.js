import { a as e } from "./rolldown-runtime-BWaJ3C7D.js";
import { ct as t, t as n } from "./jsx-runtime-D_VUSgLJ.js";
import { t as r } from "./Image-CwHwcu2j.js";
import { t as i } from "./navigation-CwnPgtv4.js";
var a = e(t(), 1),
  o = n(),
  s = ({ image: e, position: t, isActive: n }) =>
    (0, o.jsx)(`div`, {
      className: `absolute inset-0 transition-all duration-1000 ease-in-out`,
      style: ((e) => {
        let t = (e * 120) % 360,
          n = e >= 0 && e < 3,
          r = n ? 150 : 0,
          i = +!!n;
        return {
          transform: `rotateY(${t}deg) translateZ(${r}px) scale(${n ? (e === 1 ? 1.1 : 0.9) : 0.8})`,
          opacity: i,
          zIndex: e === 1 ? 10 : 5,
        };
      })(t),
      children: (0, o.jsx)(`div`, {
        className: `relative h-full w-full overflow-hidden rounded-3xl bg-white/10 backdrop-blur-sm`,
        children: (0, o.jsx)(r, {
          src: e.src,
          alt: e.alt,
          fill: !0,
          className: `object-cover`,
          sizes: `(max-width: 640px) 180px, (max-width: 1024px) 200px, 270px`,
          priority: t <= 1,
        }),
      }),
    }),
  c = () => {
    let [e, t] = (0, a.useState)(0),
      n = [
        {
          src: `/images/webp/EAT.webp`,
          alt: `Food and dining experiences`,
          title: `I Eat`,
        },
        {
          src: `/images/webp/TRAVEL.webp`,
          alt: `Travel and exploration adventures`,
          title: `I Travel`,
        },
        {
          src: `/images/webp/CODE.webp`,
          alt: `Coding and development passion`,
          title: `I Code`,
        },
      ];
    return (
      (0, a.useEffect)(() => {
        let e = setInterval(() => {
          t((e) => (e + 1) % n.length);
        }, 2e3);
        return () => clearInterval(e);
      }, [n.length]),
      (0, o.jsx)(`div`, {
        className: `relative h-full w-full`,
        style: { perspective: `1000px` },
        children: (0, o.jsx)(`div`, {
          className: `relative h-full w-full`,
          style: { transformStyle: `preserve-3d` },
          children: n.map((t, r) => {
            let i = (r - e + n.length) % n.length;
            return (0, o.jsx)(
              s,
              { image: t, position: i, isActive: i === 1 },
              r,
            );
          }),
        }),
      })
    );
  },
  l = {
    label: `A QUICK GLANCE`,
    headline: `Building the bridge between ideas and `,
    headlineHighlight: `experiences`,
    paragraphs: [
      `I'm Parth Sharma, an engineering-driven developer who turns complex technical challenges into high-speed web products. I manage the entire stack with a focus on clean, reusable code and seamless performance. I excel in Next.js and full-stack architecture, always delivering modern solutions that actually solve problems for every user.`,
      `As the founder of Rune, I manage platforms like Rune AI and Rune Hub. Building a startup ecosystem has taught me how to ship products that scale.`,
      `My code is built to last, helping your startup reach the next level !`,
    ],
    ctaText: `Dive in deeper`,
    ctaLink: `/about`,
    showSocialLinks: !0,
    showCarousel: !0,
  };
function u({
  label: e = l.label,
  headline: t = l.headline,
  headlineHighlight: n = l.headlineHighlight,
  paragraphs: r = l.paragraphs,
  ctaText: s = l.ctaText,
  ctaLink: u = l.ctaLink,
  showSocialLinks: d = l.showSocialLinks,
  showCarousel: f = l.showCarousel,
}) {
  let [p, m] = (0, a.useState)(!1);
  return (
    (0, a.useEffect)(() => {
      let e = requestAnimationFrame(() => m(!0));
      return () => cancelAnimationFrame(e);
    }, []),
    (0, o.jsx)(`section`, {
      className: `relative w-full z-30 mt-12 md:mt-20 px-4 sm:px-6 lg:px-8`,
      children:
        p &&
        (0, o.jsx)(`div`, {
          className: `max-w-7xl mx-auto`,
          children: (0, o.jsxs)(`div`, {
            className: `flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 lg:gap-12 xl:gap-16`,
            children: [
              (0, o.jsxs)(`div`, {
                className: `w-full ${f ? `lg:w-1/2 xl:w-3/5` : ``}`,
                children: [
                  (0, o.jsxs)(`h2`, {
                    className: `relative z-2 mb-6 md:mb-8 lg:mb-12 font-medium tracking-tight text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-center lg:text-left text-balance`,
                    style: {
                      textShadow: `rgba(255, 255, 255, 0.05) 0px 4px 8px, rgba(255, 255, 255, 0.25) 0px 8px 30px`,
                    },
                    children: [
                      (0, o.jsx)(`p`, {
                        className: `mb-2 md:mb-3 text-xs font-outfit tracking-widest text-white/70 uppercase md:text-sm font-semibold`,
                        children: e,
                      }),
                      (0, o.jsxs)(`span`, {
                        children: [
                          (0, o.jsx)(`span`, {
                            className: `text-neutral-900 dark:text-white font-outfit font-semibold`,
                            children: t,
                          }),
                          (0, o.jsx)(`span`, {
                            className: `text-colorfull animate-gradient-x font-nyght tracking-wide`,
                            children: n,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, o.jsxs)(`div`, {
                    className: `relative z-5 flex flex-col gap-y-4 md:gap-y-6 lg:gap-y-6 xl:gap-y-8 text-center text-sm sm:text-base md:text-lg lg:text-base xl:text-lg font-light tracking-wider text-neutral-600 dark:text-white/70 lg:text-left max-w-none lg:max-w-full xl:max-w-[550px] font-outfit leading-relaxed`,
                    children: [
                      r.map((e, t) => (0, o.jsx)(`p`, { children: e }, t)),
                      d &&
                        (0, o.jsxs)(`div`, {
                          className: `flex gap-3 justify-center lg:justify-start -mt-2 md:-mt-4`,
                          children: [
                            (0, o.jsx)(`button`, {
                              "data-state": `closed`,
                              "data-slot": `tooltip-trigger`,
                              children: (0, o.jsxs)(`a`, {
                                href: `https://linkedin.com/in/ksparth128`,
                                target: `_blank`,
                                rel: `noopener noreferrer`,
                                className: `text-neutral-400 dark:text-neutral-300 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100`,
                                children: [
                                  (0, o.jsx)(`span`, {
                                    className: `sr-only`,
                                    children: `LinkedIn`,
                                  }),
                                  (0, o.jsxs)(`svg`, {
                                    stroke: `currentColor`,
                                    fill: `none`,
                                    strokeWidth: `1.5`,
                                    viewBox: `0 0 24 24`,
                                    strokeLinecap: `round`,
                                    strokeLinejoin: `round`,
                                    height: `20`,
                                    width: `20`,
                                    xmlns: `http://www.w3.org/2000/svg`,
                                    className: `stroke-1`,
                                    children: [
                                      (0, o.jsx)(`path`, {
                                        d: `M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z`,
                                      }),
                                      (0, o.jsx)(`rect`, {
                                        width: `4`,
                                        height: `12`,
                                        x: `2`,
                                        y: `9`,
                                      }),
                                      (0, o.jsx)(`circle`, {
                                        cx: `4`,
                                        cy: `4`,
                                        r: `2`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                            (0, o.jsx)(`button`, {
                              "data-state": `closed`,
                              "data-slot": `tooltip-trigger`,
                              children: (0, o.jsxs)(`a`, {
                                href: `https://github.com/ksparth12`,
                                target: `_blank`,
                                rel: `noopener noreferrer`,
                                className: `text-neutral-400 dark:text-neutral-300 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100`,
                                children: [
                                  (0, o.jsx)(`span`, {
                                    className: `sr-only`,
                                    children: `GitHub`,
                                  }),
                                  (0, o.jsxs)(`svg`, {
                                    stroke: `currentColor`,
                                    fill: `none`,
                                    strokeWidth: `1.5`,
                                    viewBox: `0 0 24 24`,
                                    strokeLinecap: `round`,
                                    strokeLinejoin: `round`,
                                    height: `20`,
                                    width: `20`,
                                    xmlns: `http://www.w3.org/2000/svg`,
                                    className: `stroke-1`,
                                    children: [
                                      (0, o.jsx)(`path`, {
                                        d: `M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4`,
                                      }),
                                      (0, o.jsx)(`path`, {
                                        d: `M9 18c-4.51 2-5-2-7-2`,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            }),
                            (0, o.jsx)(`button`, {
                              "data-state": `closed`,
                              "data-slot": `tooltip-trigger`,
                              children: (0, o.jsxs)(`a`, {
                                href: `https://x.com/ksparth12`,
                                target: `_blank`,
                                rel: `noopener noreferrer`,
                                className: `text-neutral-400 dark:text-neutral-300 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100`,
                                children: [
                                  (0, o.jsx)(`span`, {
                                    className: `sr-only`,
                                    children: `Twitter`,
                                  }),
                                  (0, o.jsx)(`svg`, {
                                    stroke: `currentColor`,
                                    fill: `none`,
                                    strokeWidth: `1.5`,
                                    viewBox: `0 0 24 24`,
                                    strokeLinecap: `round`,
                                    strokeLinejoin: `round`,
                                    height: `20`,
                                    width: `20`,
                                    xmlns: `http://www.w3.org/2000/svg`,
                                    className: `stroke-1`,
                                    children: (0, o.jsx)(`path`, {
                                      d: `M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z`,
                                    }),
                                  }),
                                ],
                              }),
                            }),
                          ],
                        }),
                    ],
                  }),
                  s &&
                    u &&
                    (0, o.jsxs)(i, {
                      className: `group flex w-fit mx-auto lg:mx-0 font-outfit items-center justify-center gap-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-neutral-100 mt-6 md:mt-8 lg:mt-10 lg:justify-start`,
                      href: u,
                      children: [
                        s,
                        (0, o.jsx)(`div`, {
                          className: `size-6 overflow-hidden rounded-full border border-neutral-200 dark:border-white/10 bg-neutral-100 dark:bg-white/5 duration-500 group-hover:bg-neutral-200 dark:group-hover:bg-white/10`,
                          children: (0, o.jsxs)(`div`, {
                            className: `flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0`,
                            children: [
                              (0, o.jsx)(`span`, {
                                className: `flex size-6`,
                                children: (0, o.jsxs)(`svg`, {
                                  xmlns: `http://www.w3.org/2000/svg`,
                                  width: `24`,
                                  height: `24`,
                                  viewBox: `0 0 24 24`,
                                  fill: `none`,
                                  stroke: `currentColor`,
                                  strokeWidth: `2`,
                                  strokeLinecap: `round`,
                                  strokeLinejoin: `round`,
                                  className: `lucide lucide-arrow-right m-auto size-[14px]`,
                                  "aria-hidden": `true`,
                                  children: [
                                    (0, o.jsx)(`path`, { d: `M5 12h14` }),
                                    (0, o.jsx)(`path`, { d: `m12 5 7 7-7 7` }),
                                  ],
                                }),
                              }),
                              (0, o.jsx)(`span`, {
                                className: `flex size-6`,
                                children: (0, o.jsxs)(`svg`, {
                                  xmlns: `http://www.w3.org/2000/svg`,
                                  width: `24`,
                                  height: `24`,
                                  viewBox: `0 0 24 24`,
                                  fill: `none`,
                                  stroke: `currentColor`,
                                  strokeWidth: `2`,
                                  strokeLinecap: `round`,
                                  strokeLinejoin: `round`,
                                  className: `lucide lucide-arrow-right m-auto size-[14px]`,
                                  "aria-hidden": `true`,
                                  children: [
                                    (0, o.jsx)(`path`, { d: `M5 12h14` }),
                                    (0, o.jsx)(`path`, { d: `m12 5 7 7-7 7` }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                ],
              }),
              f &&
                (0, o.jsx)(`div`, {
                  className: `w-full lg:w-1/2 xl:w-2/5 flex justify-center lg:justify-end xl:justify-center`,
                  children: (0, o.jsx)(`div`, {
                    className: `relative h-[250px] w-[200px] xs:h-[280px] xs:w-[220px] sm:h-[320px] sm:w-[250px] md:h-[380px] md:w-[300px] lg:h-[400px] lg:w-[280px] xl:h-[450px] xl:w-[320px] lg:mt-24 lg:ml-8 xl:ml-12`,
                    children: (0, o.jsx)(`div`, {
                      className: `relative h-full w-full`,
                      children: (0, o.jsx)(c, {}),
                    }),
                  }),
                }),
            ],
          }),
        }),
    })
  );
}
export { u as t };
