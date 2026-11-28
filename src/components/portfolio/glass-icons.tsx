/* ==========================================================================
 *  Liquid-glass SVG icons — verbatim port of parthh.in's custom gradient /
 *  mask / filter SVG icons (the "nc-icon-wrapper" glass series).
 *  GlassPin  = location pin  (hero corner, identity card, globe "Remote")
 *  GlassCode = app-stack     (hero corner)
 *  Each instance needs a unique `uniqueId` because defs use url(#id).
 * ========================================================================== */

import * as React from "react";

type GlassIconProps = {
  uniqueId?: string;
  size?: number;
} & React.SVGProps<SVGSVGElement>;

const GlassSvg = ({ children, size = 24, width, height, title, ...a }: any) =>
  React.createElement(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: width || size,
      height: height || size,
      viewBox: "0 0 24 24",
      ...a,
    },
    title ? React.createElement("title", null, title) : null,
    children,
  );

export const GlassPin = ({ uniqueId = "", ...t }: GlassIconProps) =>

React.createElement(
      GlassSvg,
      { size: "24px", ...t },
      React.createElement(
        "g",
        { fill: "none", className: "nc-icon-wrapper" },
        React.createElement("path", {
          d: "M12 17C14.5847 17 16.9636 17.2231 18.7285 17.6006C19.6067 17.7884 20.3823 18.0253 20.9561 18.3154C21.5239 18.6026 22 19 22 19.5C22 20 21.5239 20.3974 20.9561 20.6846C20.3823 20.9747 19.6067 21.2116 18.7285 21.3994C16.9636 21.7769 14.5847 22 12 22C9.41532 22 7.03636 21.7769 5.27148 21.3994C4.39327 21.2116 3.61767 20.9747 3.04395 20.6846C2.47608 20.3974 2 20 2 19.5C2 19 2.47608 18.6026 3.04395 18.3154C3.61767 18.0253 4.39327 17.7884 5.27148 17.6006C7.03636 17.2231 9.41532 17 12 17ZM12 4C14.7614 4 17 6.23858 17 9C17 11.7614 14.7614 14 12 14C9.23858 14 7 11.7614 7 9C7 6.23858 9.23858 4 12 4Z",
          fill: `url(#${uniqueId}1752500502795-7643734_location_existing_0_3hck3s8is`,
          "data-glass": "origin",
          mask: `url(#${uniqueId}1752500502795-7643734_location_mask_ftozeeca8`,
        }),
        React.createElement("path", {
          d: "M12 17C14.5847 17 16.9636 17.2231 18.7285 17.6006C19.6067 17.7884 20.3823 18.0253 20.9561 18.3154C21.5239 18.6026 22 19 22 19.5C22 20 21.5239 20.3974 20.9561 20.6846C20.3823 20.9747 19.6067 21.2116 18.7285 21.3994C16.9636 21.7769 14.5847 22 12 22C9.41532 22 7.03636 21.7769 5.27148 21.3994C4.39327 21.2116 3.61767 20.9747 3.04395 20.6846C2.47608 20.3974 2 20 2 19.5C2 19 2.47608 18.6026 3.04395 18.3154C3.61767 18.0253 4.39327 17.7884 5.27148 17.6006C7.03636 17.2231 9.41532 17 12 17ZM12 4C14.7614 4 17 6.23858 17 9C17 11.7614 14.7614 14 12 14C9.23858 14 7 11.7614 7 9C7 6.23858 9.23858 4 12 4Z",
          fill: `url(#${uniqueId}1752500502795-7643734_location_existing_0_3hck3s8is`,
          "data-glass": "clone",
          filter: `url(#${uniqueId}1752500502795-7643734_location_filter_ppvzl22s3`,
          clipPath: `url(#${uniqueId}1752500502795-7643734_location_clipPath_8jsp4u6i9`,
        }),
        React.createElement("path", {
          d: "M12 1C15.8041 1 19.9998 3.68995 20 8.59375C20 11.8252 18.0301 14.6669 16.2344 16.6074C15.3187 17.5969 14.4053 18.3973 13.7227 18.9502C13.5202 19.1142 13.3124 19.2741 13.1016 19.4307C12.4477 19.9161 11.5522 19.9163 10.8984 19.4307C10.6887 19.2749 10.4813 19.1154 10.2773 18.9502C9.59466 18.3973 8.68128 17.5969 7.76562 16.6074C5.96987 14.6669 4 11.8252 4 8.59375C4.00016 3.68995 8.1959 1 12 1ZM12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5Z",
          fill: `url(#${uniqueId}1752500502795-7643734_location_existing_1_rnsdhx3ni`,
          "data-glass": "blur",
        }),
        React.createElement("path", {
          d: "M12 1C15.8041 1 19.9998 3.68995 20 8.59375C20 11.8252 18.0301 14.6669 16.2344 16.6074C15.3187 17.5969 14.4053 18.3973 13.7227 18.9502C13.5202 19.1142 13.3124 19.2741 13.1016 19.4307C12.4477 19.9161 11.5522 19.9163 10.8984 19.4307C10.6887 19.2749 10.4813 19.1154 10.2773 18.9502C9.59466 18.3973 8.68128 17.5969 7.76562 16.6074C5.96987 14.6669 4 11.8252 4 8.59375C4.00016 3.68995 8.1959 1 12 1ZM12 1.75C8.48519 1.75 4.75015 4.21892 4.75 8.59375C4.75 11.5329 6.55505 14.1943 8.31641 16.0977C9.20127 17.0538 10.086 17.8301 10.749 18.3672C10.9432 18.5245 11.1426 18.6773 11.3457 18.8281C11.7339 19.1164 12.2658 19.1166 12.6543 18.8281C12.8583 18.6767 13.0582 18.5234 13.251 18.3672C13.914 17.8301 14.7987 17.0538 15.6836 16.0977C17.4449 14.1943 19.25 11.5329 19.25 8.59375C19.2498 4.21892 15.5148 1.75 12 1.75Z",
          fill: `url(#${uniqueId}1752500502795-7643734_location_existing_2_m5o284vxa`,
        }),
        React.createElement(
          "defs",
          null,
          React.createElement(
            "linearGradient",
            {
              id: `${uniqueId}1752500502795-7643734_location_existing_0_3hck3s8is`,
              x1: "12",
              y1: "0",
              x2: "12",
              y2: "25",
              gradientUnits: "userSpaceOnUse",
            },
            React.createElement("stop", {
              stopColor: "var(--nc-gradient-1-color-1,#575757)",
            }),
            React.createElement("stop", {
              offset: "1",
              stopColor: "var(--nc-gradient-1-color-2,#151515)",
            }),
          ),
          React.createElement(
            "linearGradient",
            {
              id: `${uniqueId}1752500502795-7643734_location_existing_1_rnsdhx3ni`,
              x1: "12",
              y1: "1",
              x2: "12",
              y2: "19.795",
              gradientUnits: "userSpaceOnUse",
            },
            React.createElement("stop", {
              stopColor: "var(--nc-gradient-2-color-1,#E3E3E599)",
            }),
            React.createElement("stop", {
              offset: "1",
              stopColor: "var(--nc-gradient-2-color-2,#BBBBC099)",
            }),
          ),
          React.createElement(
            "linearGradient",
            {
              id: `${uniqueId}1752500502795-7643734_location_existing_2_m5o284vxa`,
              x1: "12",
              y1: "1",
              x2: "12",
              y2: "11.884",
              gradientUnits: "userSpaceOnUse",
            },
            React.createElement("stop", { stopColor: "var(--nc-light,#fff)" }),
            React.createElement("stop", {
              offset: "1",
              stopColor: "var(--nc-light,#fff)",
              stopOpacity: "0",
            }),
          ),
          React.createElement(
            "filter",
            {
              id: `${uniqueId}1752500502795-7643734_location_filter_ppvzl22s3`,
              x: "-100%",
              y: "-100%",
              width: "400%",
              height: "400%",
              filterUnits: "objectBoundingBox",
              primitiveUnits: "userSpaceOnUse",
            },
            React.createElement("feGaussianBlur", {
              stdDeviation: "2",
              x: "0%",
              y: "0%",
              width: "100%",
              height: "100%",
              in: "SourceGraphic",
              edgeMode: "none",
              result: "blur",
            }),
          ),
          React.createElement(
            "clipPath",
            { id: `${uniqueId}1752500502795-7643734_location_clipPath_8jsp4u6i9` },
            React.createElement("path", {
              d: "M12 1C15.8041 1 19.9998 3.68995 20 8.59375C20 11.8252 18.0301 14.6669 16.2344 16.6074C15.3187 17.5969 14.4053 18.3973 13.7227 18.9502C13.5202 19.1142 13.3124 19.2741 13.1016 19.4307C12.4477 19.9161 11.5522 19.9163 10.8984 19.4307C10.6887 19.2749 10.4813 19.1154 10.2773 18.9502C9.59466 18.3973 8.68128 17.5969 7.76562 16.6074C5.96987 14.6669 4 11.8252 4 8.59375C4.00016 3.68995 8.1959 1 12 1ZM12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5Z",
              fill: `url(#${uniqueId}1752500502795-7643734_location_existing_1_rnsdhx3ni`,
            }),
          ),
          React.createElement(
            "mask",
            { id: `${uniqueId}1752500502795-7643734_location_mask_ftozeeca8` },
            React.createElement("rect", {
              width: "100%",
              height: "100%",
              fill: "#FFF",
            }),
            React.createElement("path", {
              d: "M12 1C15.8041 1 19.9998 3.68995 20 8.59375C20 11.8252 18.0301 14.6669 16.2344 16.6074C15.3187 17.5969 14.4053 18.3973 13.7227 18.9502C13.5202 19.1142 13.3124 19.2741 13.1016 19.4307C12.4477 19.9161 11.5522 19.9163 10.8984 19.4307C10.6887 19.2749 10.4813 19.1154 10.2773 18.9502C9.59466 18.3973 8.68128 17.5969 7.76562 16.6074C5.96987 14.6669 4 11.8252 4 8.59375C4.00016 3.68995 8.1959 1 12 1ZM12 5C9.79086 5 8 6.79086 8 9C8 11.2091 9.79086 13 12 13C14.2091 13 16 11.2091 16 9C16 6.79086 14.2091 5 12 5Z",
              fill: "#000",
            }),
          ),
        ),
      ),
    );

export const GlassCode = ({ uniqueId = "", ...t }: GlassIconProps) =>

React.createElement(
      GlassSvg,
      { size: "24px", ...t },
      React.createElement(
        "g",
        { fill: "none", className: "nc-icon-wrapper" },
        React.createElement("path", {
          d: "M1 8.34944C1 7.31285 1 6.79455 1.15365 6.33311C1.28957 5.92492 1.5117 5.55074 1.80496 5.23595C2.13648 4.8801 2.59149 4.63191 3.50151 4.13554L7.26767 2.08127C8.82638 1.23107 9.60573 0.805964 10.2428 0.883876C10.7987 0.951865 11.3007 1.24983 11.6265 1.70532C12 2.22728 12 3.11503 12 4.89053V12.6506C12 13.6872 12 14.2054 11.8463 14.6669C11.7104 15.0751 11.4883 15.4493 11.195 15.764C10.8635 16.1199 10.4085 16.3681 9.49849 16.8645L5.73233 18.9187C4.17362 19.7689 3.39427 20.194 2.75721 20.1161C2.20129 20.0481 1.69935 19.7502 1.37346 19.2947C1 18.7727 1 17.885 1 16.1095V8.34944Z",
          fill: `url(#${uniqueId}1752500502765-1629809_app-stack_existing_0_7rc9rg3ep`,
          "data-glass": "origin",
          mask: `url(#${uniqueId}1752500502765-1629809_app-stack_mask_r8fdhnnhy`,
        }),
        React.createElement("path", {
          d: "M1 8.34944C1 7.31285 1 6.79455 1.15365 6.33311C1.28957 5.92492 1.5117 5.55074 1.80496 5.23595C2.13648 4.8801 2.59149 4.63191 3.50151 4.13554L7.26767 2.08127C8.82638 1.23107 9.60573 0.805964 10.2428 0.883876C10.7987 0.951865 11.3007 1.24983 11.6265 1.70532C12 2.22728 12 3.11503 12 4.89053V12.6506C12 13.6872 12 14.2054 11.8463 14.6669C11.7104 15.0751 11.4883 15.4493 11.195 15.764C10.8635 16.1199 10.4085 16.3681 9.49849 16.8645L5.73233 18.9187C4.17362 19.7689 3.39427 20.194 2.75721 20.1161C2.20129 20.0481 1.69935 19.7502 1.37346 19.2947C1 18.7727 1 17.885 1 16.1095V8.34944Z",
          fill: `url(#${uniqueId}1752500502765-1629809_app-stack_existing_0_7rc9rg3ep`,
          "data-glass": "clone",
          filter: `url(#${uniqueId}1752500502765-1629809_app-stack_filter_fsjf1us0i`,
          clipPath: `url(#${uniqueId}1752500502765-1629809_app-stack_clipPath_fd5fidq46`,
        }),
        React.createElement("path", {
          d: "M6.5 9.84944C6.5 8.81285 6.5 8.29455 6.65365 7.83311C6.78957 7.42492 7.0117 7.05074 7.30496 6.73595C7.63648 6.3801 8.09149 6.13191 9.00151 5.63554L12.7677 3.58127C14.3264 2.73107 15.1057 2.30596 15.7428 2.38388C16.2987 2.45187 16.8007 2.74983 17.1265 3.20532C17.5 3.72728 17.5 4.61503 17.5 6.39053V14.1506C17.5 15.1872 17.5 15.7054 17.3463 16.1669C17.2104 16.5751 16.9883 16.9493 16.695 17.264C16.3635 17.6199 15.9085 17.8681 14.9985 18.3645L11.2323 20.4187C9.67362 21.2689 8.89427 21.694 8.25721 21.6161C7.70129 21.5481 7.19935 21.2502 6.87346 20.7947C6.5 20.2727 6.5 19.385 6.5 17.6095V9.84944Z",
          fill: `url(#${uniqueId}1752500502765-1629809_app-stack_existing_1_1zg495t0r`,
          "data-glass": "blur",
        }),
        React.createElement("path", {
          d: "M15.7432 2.38348C16.2989 2.45155 16.8011 2.7495 17.127 3.20477C17.5004 3.72671 17.5 4.61505 17.5 6.39032V14.1501C17.5 15.1865 17.5002 15.7053 17.3467 16.1667L17.291 16.3181C17.1535 16.6672 16.9517 16.9881 16.6953 17.2634L16.5645 17.3932C16.3449 17.5931 16.0654 17.7693 15.6572 17.9997H14.1006L14.6396 17.7057C15.5951 17.1846 15.9176 16.9983 16.1465 16.7526C16.3663 16.5166 16.5329 16.2354 16.6348 15.9294C16.7407 15.6109 16.75 15.2382 16.75 14.1501V6.39032C16.75 5.48807 16.7488 4.86287 16.7061 4.39618C16.663 3.92695 16.5853 3.73729 16.5166 3.6413C16.3129 3.35677 15.9987 3.1701 15.6514 3.12762C15.5341 3.11341 15.3305 3.13621 14.8984 3.32294C14.4683 3.50884 13.919 3.80693 13.127 4.23895L9.36035 6.29364C8.40497 6.81476 8.08241 7.00114 7.85352 7.24677C7.63365 7.48278 7.46718 7.76398 7.36523 8.07001C7.25922 8.38856 7.25 8.7611 7.25 9.8493V17.6091C7.25 17.7997 7.25147 17.9782 7.25195 18.1452C6.96284 18.2619 6.70849 18.445 6.50488 18.6745C6.50072 18.36 6.5 18.0067 6.5 17.6091V9.8493C6.5 8.81291 6.49969 8.2941 6.65332 7.8327C6.77227 7.47559 6.95742 7.14418 7.19824 6.85614L7.30469 6.73602C7.55334 6.46917 7.87195 6.2624 8.39941 5.96649L9.00195 5.63544L12.7676 3.58075C14.3262 2.73061 15.1061 2.30559 15.7432 2.38348Z",
          fill: `url(#${uniqueId}1752500502765-1629809_app-stack_existing_2_nu478vkuo`,
        }),
        React.createElement("path", {
          d: "M12 11.3494C12 10.3128 12 9.79455 12.1537 9.33311C12.2896 8.92492 12.5117 8.55074 12.805 8.23595C13.1365 7.8801 13.5915 7.63191 14.5015 7.13554L18.2677 5.08127C19.8264 4.23107 20.6057 3.80596 21.2428 3.88388C21.7987 3.95187 22.3007 4.24983 22.6265 4.70532C23 5.22728 23 6.11503 23 7.89053V15.6506C23 16.6872 23 17.2054 22.8463 17.6669C22.7104 18.0751 22.4883 18.4493 22.195 18.764C21.8635 19.1199 21.4085 19.3681 20.4985 19.8645L16.7323 21.9187C15.1736 22.7689 14.3943 23.194 13.7572 23.1161C13.2013 23.0481 12.6993 22.7502 12.3735 22.2947C12 21.7727 12 20.885 12 19.1095V11.3494Z",
          fill: `url(#${uniqueId}1752500502765-1629809_app-stack_existing_3_ufuzjtqyg`,
        }),
        React.createElement(
          "defs",
          null,
          React.createElement(
            "linearGradient",
            {
              id: `${uniqueId}1752500502765-1629809_app-stack_existing_0_7rc9rg3ep`,
              x1: "6.5",
              y1: "-.5",
              x2: "6.5",
              y2: "21.5",
              gradientUnits: "userSpaceOnUse",
            },
            React.createElement("stop", {
              stopColor: "var(--nc-gradient-1-color-1,#575757)",
            }),
            React.createElement("stop", {
              offset: "1",
              stopColor: "var(--nc-gradient-1-color-2,#151515)",
            }),
          ),
          React.createElement(
            "linearGradient",
            {
              id: `${uniqueId}1752500502765-1629809_app-stack_existing_1_1zg495t0r`,
              x1: "12",
              y1: "1",
              x2: "12",
              y2: "23",
              gradientUnits: "userSpaceOnUse",
            },
            React.createElement("stop", {
              stopColor: "var(--nc-gradient-2-color-1,#E3E3E599)",
            }),
            React.createElement("stop", {
              offset: "1",
              stopColor: "var(--nc-gradient-2-color-2,#BBBBC099)",
            }),
          ),
          React.createElement(
            "linearGradient",
            {
              id: `${uniqueId}1752500502765-1629809_app-stack_existing_2_nu478vkuo`,
              x1: "12",
              y1: "2.375",
              x2: "12",
              y2: "17.5",
              gradientUnits: "userSpaceOnUse",
            },
            React.createElement("stop", {
              stopColor: "var(--nc-light,#fff)",
              stopOpacity: "1",
            }),
            React.createElement("stop", {
              offset: "1",
              stopColor: "var(--nc-light,#fff)",
              stopOpacity: "0",
            }),
          ),
          React.createElement(
            "linearGradient",
            {
              id: `${uniqueId}1752500502765-1629809_app-stack_existing_3_ufuzjtqyg`,
              x1: "17.5",
              y1: "2.5",
              x2: "17.5",
              y2: "24.5",
              gradientUnits: "userSpaceOnUse",
            },
            React.createElement("stop", {
              stopColor: "var(--nc-gradient-1-color-1,#575757)",
            }),
            React.createElement("stop", {
              offset: "1",
              stopColor: "var(--nc-gradient-1-color-2,#151515)",
            }),
          ),
          React.createElement(
            "filter",
            {
              id: `${uniqueId}1752500502765-1629809_app-stack_filter_fsjf1us0i`,
              x: "-100%",
              y: "-100%",
              width: "400%",
              height: "400%",
              filterUnits: "objectBoundingBox",
              primitiveUnits: "userSpaceOnUse",
            },
            React.createElement("feGaussianBlur", {
              stdDeviation: "2",
              x: "0%",
              y: "0%",
              width: "100%",
              height: "100%",
              in: "SourceGraphic",
              edgeMode: "none",
              result: "blur",
            }),
          ),
          React.createElement(
            "clipPath",
            { id: `${uniqueId}1752500502765-1629809_app-stack_clipPath_fd5fidq46` },
            React.createElement("path", {
              d: "M6.5 9.84944C6.5 8.81285 6.5 8.29455 6.65365 7.83311C6.78957 7.42492 7.0117 7.05074 7.30496 6.73595C7.63648 6.3801 8.09149 6.13191 9.00151 5.63554L12.7677 3.58127C14.3264 2.73107 15.1057 2.30596 15.7428 2.38388C16.2987 2.45187 16.8007 2.74983 17.1265 3.20532C17.5 3.72728 17.5 4.61503 17.5 6.39053V14.1506C17.5 15.1872 17.5 15.7054 17.3463 16.1669C17.2104 16.5751 16.9883 16.9493 16.695 17.264C16.3635 17.6199 15.9085 17.8681 14.9985 18.3645L11.2323 20.4187C9.67362 21.2689 8.89427 21.694 8.25721 21.6161C7.70129 21.5481 7.19935 21.2502 6.87346 20.7947C6.5 20.2727 6.5 19.385 6.5 17.6095V9.84944Z",
              fill: `url(#${uniqueId}1752500502765-1629809_app-stack_existing_1_1zg495t0r`,
            }),
          ),
          React.createElement(
            "mask",
            { id: `${uniqueId}1752500502765-1629809_app-stack_mask_r8fdhnnhy` },
            React.createElement("rect", {
              width: "100%",
              height: "100%",
              fill: "#FFF",
            }),
            React.createElement("path", {
              d: "M6.5 9.84944C6.5 8.81285 6.5 8.29455 6.65365 7.83311C6.78957 7.42492 7.0117 7.05074 7.30496 6.73595C7.63648 6.3801 8.09149 6.13191 9.00151 5.63554L12.7677 3.58127C14.3264 2.73107 15.1057 2.30596 15.7428 2.38388C16.2987 2.45187 16.8007 2.74983 17.1265 3.20532C17.5 3.72728 17.5 4.61503 17.5 6.39053V14.1506C17.5 15.1872 17.5 15.7054 17.3463 16.1669C17.2104 16.5751 16.9883 16.9493 16.695 17.264C16.3635 17.6199 15.9085 17.8681 14.9985 18.3645L11.2323 20.4187C9.67362 21.2689 8.89427 21.694 8.25721 21.6161C7.70129 21.5481 7.19935 21.2502 6.87346 20.7947C6.5 20.2727 6.5 19.385 6.5 17.6095V9.84944Z",
              fill: "#000",
            }),
          ),
        ),
      ),
    );
