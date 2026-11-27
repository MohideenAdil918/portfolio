import{a as e}from"./rolldown-runtime-BWaJ3C7D.js";import{ct as t,t as n}from"./jsx-runtime-D_VUSgLJ.js";import{t as r}from"./navigation-CwnPgtv4.js";import{t as i}from"./Image-CwHwcu2j.js";import{a,n as o,o as s,s as c,t as l}from"./Triangle-C_J_Ttb2.js";import{c as u,l as d,t as f,u as p}from"./proxy-C1WP_itP.js";import{n as m}from"./dist-DIQVZnay.js";var h=e(t(),1);function g(){!d.current&&u();let[e]=(0,h.useState)(p.current);return e}var _=n();function v({hue:e=0,hoverIntensity:t=.2,rotateOnHover:n=!0,forceHoverState:r=!1,backgroundColor:i=`#000000`}){let u=(0,h.useRef)(null);return(0,h.useEffect)(()=>{let d=u.current;if(!d)return;let f=window.matchMedia(`(pointer: coarse)`).matches,p=Math.min(window.devicePixelRatio||1,f?1.5:2),m=new a({alpha:!0,premultipliedAlpha:!1}),h=m.gl;h.clearColor(0,0,0,0),d.appendChild(h.canvas);let g=new l(h),_=new s(h,{vertex:`
    precision highp float;
    attribute vec2 position;
    attribute vec2 uv;
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position, 0.0, 1.0);
    }
  `,fragment:`
    precision highp float;

    uniform float iTime;
    uniform vec3 iResolution;
    uniform float hue;
    uniform float hover;
    uniform float rot;
    uniform float hoverIntensity;
    uniform vec3 backgroundColor;
    varying vec2 vUv;

    vec3 rgb2yiq(vec3 c) {
      float y = dot(c, vec3(0.299, 0.587, 0.114));
      float i = dot(c, vec3(0.596, -0.274, -0.322));
      float q = dot(c, vec3(0.211, -0.523, 0.312));
      return vec3(y, i, q);
    }

    vec3 yiq2rgb(vec3 c) {
      float r = c.x + 0.956 * c.y + 0.621 * c.z;
      float g = c.x - 0.272 * c.y - 0.647 * c.z;
      float b = c.x - 1.106 * c.y + 1.703 * c.z;
      return vec3(r, g, b);
    }

    vec3 adjustHue(vec3 color, float hueDeg) {
      float hueRad = hueDeg * 3.14159265 / 180.0;
      vec3 yiq = rgb2yiq(color);
      float cosA = cos(hueRad);
      float sinA = sin(hueRad);
      float i = yiq.y * cosA - yiq.z * sinA;
      float q = yiq.y * sinA + yiq.z * cosA;
      yiq.y = i;
      yiq.z = q;
      return yiq2rgb(yiq);
    }

    vec3 hash33(vec3 p3) {
      p3 = fract(p3 * vec3(0.1031, 0.11369, 0.13787));
      p3 += dot(p3, p3.yxz + 19.19);
      return -1.0 + 2.0 * fract(vec3(
        p3.x + p3.y,
        p3.x + p3.z,
        p3.y + p3.z
      ) * p3.zyx);
    }

    float snoise3(vec3 p) {
      const float K1 = 0.333333333;
      const float K2 = 0.166666667;
      vec3 i = floor(p + (p.x + p.y + p.z) * K1);
      vec3 d0 = p - (i - (i.x + i.y + i.z) * K2);
      vec3 e = step(vec3(0.0), d0 - d0.yzx);
      vec3 i1 = e * (1.0 - e.zxy);
      vec3 i2 = 1.0 - e.zxy * (1.0 - e);
      vec3 d1 = d0 - (i1 - K2);
      vec3 d2 = d0 - (i2 - K1);
      vec3 d3 = d0 - 0.5;
      vec4 h = max(0.6 - vec4(
        dot(d0, d0),
        dot(d1, d1),
        dot(d2, d2),
        dot(d3, d3)
      ), 0.0);
      vec4 n = h * h * h * h * vec4(
        dot(d0, hash33(i)),
        dot(d1, hash33(i + i1)),
        dot(d2, hash33(i + i2)),
        dot(d3, hash33(i + 1.0))
      );
      return dot(vec4(31.316), n);
    }

    vec4 extractAlpha(vec3 colorIn) {
      float a = max(max(colorIn.r, colorIn.g), colorIn.b);
      return vec4(colorIn.rgb / (a + 1e-5), a);
    }

    const vec3 baseColor1 = vec3(0.611765, 0.262745, 0.996078);
    const vec3 baseColor2 = vec3(0.298039, 0.760784, 0.913725);
    const vec3 baseColor3 = vec3(0.062745, 0.078431, 0.600000);
    const float innerRadius = 0.6;
    const float noiseScale = 0.65;

    float light1(float intensity, float attenuation, float dist) {
      return intensity / (1.0 + dist * attenuation);
    }

    float light2(float intensity, float attenuation, float dist) {
      return intensity / (1.0 + dist * dist * attenuation);
    }

    vec4 draw(vec2 uv) {
      vec3 color1 = adjustHue(baseColor1, hue);
      vec3 color2 = adjustHue(baseColor2, hue);
      vec3 color3 = adjustHue(baseColor3, hue);

      float ang = atan(uv.y, uv.x);
      float len = length(uv);
      float invLen = len > 0.0 ? 1.0 / len : 0.0;

      float bgLuminance = dot(backgroundColor, vec3(0.299, 0.587, 0.114));

      float n0 = snoise3(vec3(uv * noiseScale, iTime * 0.5)) * 0.5 + 0.5;
      float r0 = mix(mix(innerRadius, 1.0, 0.4), mix(innerRadius, 1.0, 0.6), n0);
      float d0 = distance(uv, (r0 * invLen) * uv);
      float v0 = light1(1.0, 10.0, d0);

      v0 *= smoothstep(r0 * 1.05, r0, len);
      float innerFade = smoothstep(r0 * 0.8, r0 * 0.95, len);
      v0 *= mix(innerFade, 1.0, bgLuminance * 0.7);
      float cl = cos(ang + iTime * 2.0) * 0.5 + 0.5;

      float a = iTime * -1.0;
      vec2 pos = vec2(cos(a), sin(a)) * r0;
      float d = distance(uv, pos);
      float v1 = light2(1.5, 5.0, d);
      v1 *= light1(1.0, 50.0, d0);

      float v2 = smoothstep(1.0, mix(innerRadius, 1.0, n0 * 0.5), len);
      float v3 = smoothstep(innerRadius, mix(innerRadius, 1.0, 0.5), len);

      vec3 colBase = mix(color1, color2, cl);
      float fadeAmount = mix(1.0, 0.1, bgLuminance);

      vec3 darkCol = mix(color3, colBase, v0);
      darkCol = (darkCol + v1) * v2 * v3;
      darkCol = clamp(darkCol, 0.0, 1.0);

      vec3 lightCol = (colBase + v1) * mix(1.0, v2 * v3, fadeAmount);
      lightCol = mix(backgroundColor, lightCol, v0);
      lightCol = clamp(lightCol, 0.0, 1.0);

      vec3 finalCol = mix(darkCol, lightCol, bgLuminance);

      return extractAlpha(finalCol);
    }

    vec4 mainImage(vec2 fragCoord) {
      vec2 center = iResolution.xy * 0.5;
      float size = min(iResolution.x, iResolution.y);
      vec2 uv = (fragCoord - center) / size * 2.0;

      float angle = rot;
      float s = sin(angle);
      float c = cos(angle);
      uv = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);

      uv.x += hover * hoverIntensity * 0.1 * sin(uv.y * 10.0 + iTime);
      uv.y += hover * hoverIntensity * 0.1 * sin(uv.x * 10.0 + iTime);

      return draw(uv);
    }

    void main() {
      vec2 fragCoord = vUv * iResolution.xy;
      vec4 col = mainImage(fragCoord);
      gl_FragColor = vec4(col.rgb * col.a, col.a);
    }
  `,uniforms:{iTime:{value:0},iResolution:{value:new c(h.canvas.width,h.canvas.height,h.canvas.width/h.canvas.height)},hue:{value:e},hover:{value:0},rot:{value:0},hoverIntensity:{value:t},backgroundColor:{value:b(i)}}}),v=new o(h,{geometry:g,program:_}),y=!0,x=new IntersectionObserver(([e])=>{y=e.isIntersecting},{rootMargin:`100px`});x.observe(d);let S=()=>{y=document.visibilityState===`visible`};document.addEventListener(`visibilitychange`,S);function C(){if(!d)return;let e=d.clientWidth,t=d.clientHeight;m.setSize(e*p,t*p),h.canvas.style.width=e+`px`,h.canvas.style.height=t+`px`,_.uniforms.iResolution.value.set(h.canvas.width,h.canvas.height,h.canvas.width/h.canvas.height)}window.addEventListener(`resize`,C),C();let w=0,T=0,E=0,D=e=>{let t=d.getBoundingClientRect(),n=e.clientX-t.left,r=e.clientY-t.top,i=t.width,a=t.height,o=Math.min(i,a),s=i/2,c=a/2,l=(n-s)/o*2,u=(r-c)/o*2;w=+(Math.sqrt(l*l+u*u)<.8)},O=()=>{w=0};d.addEventListener(`mousemove`,D),d.addEventListener(`mouseleave`,O);let k,A=a=>{if(k=requestAnimationFrame(A),!y)return;let o=(a-T)*.001;T=a,_.uniforms.iTime.value=a*.001,_.uniforms.hue.value=e,_.uniforms.hoverIntensity.value=t;let s=r?1:w;_.uniforms.hover.value+=(s-_.uniforms.hover.value)*.1,n&&s>.5&&(E+=o*.3),_.uniforms.rot.value=E,_.uniforms.backgroundColor.value=b(i),m.render({scene:v})};return k=requestAnimationFrame(A),()=>{cancelAnimationFrame(k),window.removeEventListener(`resize`,C),d.removeEventListener(`mousemove`,D),d.removeEventListener(`mouseleave`,O),x.disconnect(),document.removeEventListener(`visibilitychange`,S),d.removeChild(h.canvas),h.getExtension(`WEBGL_lose_context`)?.loseContext()}},[e,t,n,r,i]),(0,_.jsx)(`div`,{ref:u,className:`w-full h-full`})}function y(e,t,n){let r,i,a;if(t===0)r=i=a=n;else{let o=(e,t,n)=>(n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e),s=n<.5?n*(1+t):n+t-n*t,c=2*n-s;r=o(c,s,e+1/3),i=o(c,s,e),a=o(c,s,e-1/3)}return new c(r,i,a)}function b(e){if(e.startsWith(`#`)){let t=parseInt(e.slice(1,3),16)/255,n=parseInt(e.slice(3,5),16)/255,r=parseInt(e.slice(5,7),16)/255;return new c(t,n,r)}let t=e.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);if(t)return new c(parseInt(t[1])/255,parseInt(t[2])/255,parseInt(t[3])/255);let n=e.match(/hsla?\((\d+),\s*(\d+)%,\s*(\d+)%/);return n?y(parseInt(n[1])/360,parseInt(n[2])/100,parseInt(n[3])/100):new c(0,0,0)}var x={general:[{name:`Home`,href:`/`},{name:`Blogs`,href:`/blogs`},{name:`Guestbook`,href:`/guestbook`},{name:`Uses`,href:`/uses`}],about:[{name:`About Me`,href:`/about`},{name:`Projects`,href:`/projects`},{name:`Contact`,href:`/book-call`}],rune:[{name:`Rune`,href:`https://rune.codes`},{name:`RuneHub`,href:`https://rune.codes/hub`},{name:`RuneLearn`,href:`https://rune.codes/learn`},{name:`RuneCareer`,href:`https://rune.codes/career`},{name:`RuneAI`,href:`https://ai.rune.codes`}],products:[{name:`Wensity`,href:`https://wensity.com`},{name:`Wensity UI`,href:`https://ui.wensity.com`}],legal:[{name:`Privacy Policy`,href:`/privacy`},{name:`Terms & Conditions`,href:`/terms`}]},S=()=>{let e=g(),t=e?{duration:0}:{duration:5.2,ease:`easeInOut`},n=e?{duration:0}:{duration:1.2,delay:4.2,ease:`easeOut`};return(0,_.jsx)(`div`,{className:`relative -ml-2 w-fit`,"aria-label":`Parth Sharma signature`,children:(0,_.jsxs)(f.svg,{version:`1.1`,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 620 165`,className:`h-20 w-[290px] text-neutral-900 dark:text-white sm:h-24 sm:w-[350px]`,role:`img`,children:[(0,_.jsx)(`title`,{children:`Parth Sharma`}),(0,_.jsx)(f.text,{x:`12`,y:`104`,initial:{strokeDashoffset:e?0:920,fillOpacity:+!!e},whileInView:{strokeDashoffset:0,fillOpacity:1},viewport:{once:!0,amount:.65},transition:{strokeDashoffset:t,fillOpacity:n},style:{fontFamily:`var(--font-autography), var(--font-snell-roundhand), cursive`,fontSize:112,strokeDasharray:920},stroke:`currentColor`,strokeWidth:`1.45`,fill:`currentColor`,strokeLinecap:`round`,strokeLinejoin:`round`,children:`Parth Sharma`})]})})};function C(){let{resolvedTheme:e}=m(),t=e===`dark`,[n,a]=(0,h.useState)(!1);return(0,h.useEffect)(()=>{a(!0)},[]),n?(0,_.jsxs)(`footer`,{className:`w-full bg-neutral-100 dark:bg-black pt-10 md:pt-20 pb-6 md:pb-10 px-4 md:px-10 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500`,children:[(0,_.jsxs)(`div`,{className:`flex flex-col md:flex-row justify-between items-start md:items-end gap-2 md:gap-10 mb-12 md:mb-32`,children:[(0,_.jsxs)(`div`,{className:`flex flex-row items-end justify-between w-full md:w-2/3 gap-2`,children:[(0,_.jsx)(`div`,{className:`flex flex-col gap-4 md:gap-8 flex-1`,children:(0,_.jsxs)(`h2`,{className:`text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium text-neutral-900 dark:text-white tracking-tight leading-[0.9] font-clash`,children:[(0,_.jsxs)(`span`,{className:`inline-flex items-center gap-2 md:gap-4`,children:[(0,_.jsx)(f.div,{whileHover:{scale:1.1,rotate:5},transition:{type:`spring`,stiffness:300,damping:15},children:(0,_.jsx)(i,{src:`/images/my-image/Main-Avatar.jpeg`,alt:`Avatar`,width:80,height:80,className:`rounded-full cursor-pointer w-12 h-12 md:w-20 md:h-20 border-2 border-white dark:border-transparent shadow-lg dark:shadow-none`})}),`Let's create`]}),(0,_.jsx)(`br`,{}),(0,_.jsx)(`span`,{className:`text-neutral-500`,children:`something real.`})]})}),(0,_.jsx)(`div`,{className:`flex-shrink-0 md:hidden -mb-2`,children:(0,_.jsx)(`div`,{className:`relative w-[70px] h-[70px] rounded-full overflow-hidden`,children:n&&(0,_.jsx)(v,{hoverIntensity:.2,backgroundColor:t?`#000000`:`#f5f5f5`})})})]}),(0,_.jsx)(`div`,{className:`hidden md:flex w-auto justify-end pb-2`,children:(0,_.jsx)(`div`,{className:`relative w-[200px] h-[200px] rounded-full overflow-hidden`,children:n&&(0,_.jsx)(v,{hoverIntensity:.2,backgroundColor:t?`#000000`:`#f5f5f5`})})})]}),(0,_.jsx)(`div`,{className:`bg-white dark:bg-[#0A0A0A] rounded-3xl py-6 px-4 md:py-10 md:px-10 mb-10 md:mb-20 shadow-sm dark:shadow-none transition-colors duration-500`,children:(0,_.jsxs)(`div`,{className:`flex flex-col lg:flex-row justify-between gap-12 lg:gap-16`,children:[(0,_.jsxs)(`div`,{className:`flex flex-col gap-6 max-w-lg`,children:[(0,_.jsx)(S,{}),(0,_.jsx)(`p`,{className:`text-neutral-500 dark:text-neutral-400 text-sm md:text-base leading-relaxed font-fjalla max-w-md`,children:`Building digital experiences that matter, one line of code at a time. Crafting interfaces that feel alive, solving problems that make a difference, and turning ideas into reality. Every pixel has a purpose. Every interaction tells a story.`})]}),(0,_.jsxs)(`div`,{className:`grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-12 w-full lg:w-auto`,children:[(0,_.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,_.jsx)(`h4`,{className:`text-neutral-400 font-medium mb-2 font-outfit`,children:`General`}),(0,_.jsx)(`div`,{className:`flex flex-col gap-3`,children:x.general.map(e=>(0,_.jsxs)(r,{href:e.href,className:`group flex items-center gap-2 w-fit`,children:[(0,_.jsxs)(`span`,{className:`relative inline-block text-sm md:text-base text-neutral-600 dark:text-white tracking-wide font-fjalla`,children:[e.name,(0,_.jsx)(`span`,{className:`absolute left-0 bottom-0 w-full h-[1px] bg-black dark:bg-white origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100`})]}),(0,_.jsx)(`svg`,{className:`w-3 h-3 text-neutral-900 dark:text-white opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:2,children:(0,_.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3`})})]},e.name))})]}),(0,_.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,_.jsx)(`h4`,{className:`text-neutral-400 font-medium mb-2 font-outfit`,children:`About`}),(0,_.jsx)(`div`,{className:`flex flex-col gap-3`,children:x.about.map(e=>(0,_.jsxs)(r,{href:e.href,className:`group flex items-center gap-2 w-fit`,children:[(0,_.jsxs)(`span`,{className:`relative inline-block text-sm md:text-base text-neutral-600 dark:text-white tracking-wide font-fjalla`,children:[e.name,(0,_.jsx)(`span`,{className:`absolute left-0 bottom-0 w-full h-[1px] bg-black dark:bg-white origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100`})]}),(0,_.jsx)(`svg`,{className:`w-3 h-3 text-neutral-900 dark:text-white opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:2,children:(0,_.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3`})})]},e.name))})]}),(0,_.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,_.jsx)(`h4`,{className:`text-neutral-400 font-medium mb-2 font-outfit`,children:`Startup`}),(0,_.jsx)(`div`,{className:`flex flex-col gap-3`,children:x.rune.map(e=>(0,_.jsxs)(r,{href:e.href,className:`group flex items-center gap-2 w-fit`,children:[(0,_.jsxs)(`span`,{className:`relative inline-block text-sm md:text-base text-neutral-600 dark:text-white tracking-wide font-fjalla`,children:[e.name,(0,_.jsx)(`span`,{className:`absolute left-0 bottom-0 w-full h-[1px] bg-black dark:bg-white origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100`})]}),(0,_.jsx)(`svg`,{className:`w-3 h-3 text-neutral-900 dark:text-white opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:2,children:(0,_.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3`})})]},e.name))})]}),(0,_.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,_.jsx)(`h4`,{className:`text-neutral-400 font-medium mb-2 font-outfit`,children:`Products`}),(0,_.jsx)(`div`,{className:`flex flex-col gap-3`,children:x.products.map(e=>(0,_.jsxs)(r,{href:e.href,className:`group flex items-center gap-2 w-fit`,children:[(0,_.jsxs)(`span`,{className:`relative inline-block text-sm md:text-base text-neutral-600 dark:text-white tracking-wide font-fjalla`,children:[e.name,(0,_.jsx)(`span`,{className:`absolute left-0 bottom-0 w-full h-[1px] bg-black dark:bg-white origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100`})]}),(0,_.jsx)(`svg`,{className:`w-3 h-3 text-neutral-900 dark:text-white opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:2,children:(0,_.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3`})})]},e.name))})]}),(0,_.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,_.jsx)(`h4`,{className:`text-neutral-400 font-medium mb-2 font-outfit`,children:`Legal`}),(0,_.jsx)(`div`,{className:`flex flex-col gap-3`,children:x.legal.map(e=>(0,_.jsxs)(r,{href:e.href,className:`group flex items-center gap-2 w-fit`,children:[(0,_.jsxs)(`span`,{className:`relative inline-block text-sm md:text-base text-neutral-600 dark:text-white tracking-wide font-fjalla`,children:[e.name,(0,_.jsx)(`span`,{className:`absolute left-0 bottom-0 w-full h-[1px] bg-black dark:bg-white origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100`})]}),(0,_.jsx)(`svg`,{className:`w-3 h-3 text-neutral-900 dark:text-white opacity-0 -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0`,fill:`none`,viewBox:`0 0 24 24`,stroke:`currentColor`,strokeWidth:2,children:(0,_.jsx)(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3`})})]},e.name))}),(0,_.jsxs)(`div`,{className:`mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800`,children:[(0,_.jsx)(`a`,{href:`https://www.dmca.com/Protection/Status.aspx?ID=76ded1bc-fdea-4259-ac3d-31817178320f&refurl=https://parthh.in/`,title:`DMCA.com Protection Status`,className:`dmca-badge inline-block opacity-70 hover:opacity-100 transition-opacity duration-300`,target:`_blank`,rel:`noopener noreferrer`,children:(0,_.jsx)(i,{src:`https://images.dmca.com/Badges/dmca_protected_sml_120m.png?ID=76ded1bc-fdea-4259-ac3d-31817178320f`,alt:`DMCA.com Protection Status`,width:120,height:20,unoptimized:!0,className:`h-5 w-auto`})}),(0,_.jsxs)(`p`,{className:`text-[10px] text-neutral-400 dark:text-neutral-500 mt-2 leading-relaxed font-outfit`,children:[`This site is protected. Read our`,` `,(0,_.jsx)(r,{href:`/privacy`,className:`underline hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors`,children:`Privacy Policy`}),` `,`&`,` `,(0,_.jsx)(r,{href:`/terms`,className:`underline hover:text-neutral-600 dark:hover:text-neutral-300 transition-colors`,children:`Terms`}),`.`]})]})]})]}),` `]})}),` `,(0,_.jsxs)(`div`,{className:`flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500`,children:[(0,_.jsx)(`p`,{className:`text-neutral-500 text-sm font-fjalla`,children:`© 2026 PARTH SHARMA. ALL RIGHTS RESERVED.`}),(0,_.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,_.jsx)(f.a,{href:`https://github.com/ksparth12`,target:`_blank`,rel:`noopener noreferrer`,className:`text-neutral-500 hover:text-green-600 dark:hover:text-green-500 transition-colors duration-300`,whileHover:{y:-3,scale:1.1},whileTap:{scale:.9},children:(0,_.jsx)(`svg`,{className:`w-5 h-5`,fill:`currentColor`,viewBox:`0 0 24 24`,children:(0,_.jsx)(`path`,{d:`M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z`})})}),(0,_.jsx)(f.a,{href:`https://linkedin.com/in/ksparth12`,target:`_blank`,rel:`noopener noreferrer`,className:`text-neutral-500 hover:text-[#0A66C2] transition-colors duration-300`,whileHover:{y:-3,scale:1.1},whileTap:{scale:.9},children:(0,_.jsx)(`svg`,{className:`w-5 h-5`,fill:`currentColor`,viewBox:`0 0 24 24`,children:(0,_.jsx)(`path`,{d:`M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z`})})}),(0,_.jsx)(f.a,{href:`https://x.com/ksparth12`,target:`_blank`,rel:`noopener noreferrer`,className:`text-neutral-500 hover:text-black dark:hover:text-white transition-colors duration-300`,whileHover:{y:-3,scale:1.1},whileTap:{scale:.9},children:(0,_.jsx)(`svg`,{className:`w-5 h-5`,fill:`currentColor`,viewBox:`0 0 24 24`,children:(0,_.jsx)(`path`,{d:`M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z`})})}),(0,_.jsx)(f.a,{href:`https://t.me/ksparth12`,target:`_blank`,rel:`noopener noreferrer`,className:`text-neutral-500 hover:text-[#26A5E4] transition-colors duration-300`,whileHover:{y:-3,scale:1.1},whileTap:{scale:.9},children:(0,_.jsx)(`svg`,{className:`w-5 h-5`,fill:`currentColor`,viewBox:`0 0 24 24`,children:(0,_.jsx)(`path`,{d:`M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z`})})}),(0,_.jsx)(f.a,{href:`https://instagram.com/ksparth12`,target:`_blank`,rel:`noopener noreferrer`,className:`text-neutral-500 hover:text-[#E4405F] transition-colors duration-300`,whileHover:{y:-3,scale:1.1},whileTap:{scale:.9},children:(0,_.jsx)(`svg`,{className:`w-5 h-5`,fill:`currentColor`,viewBox:`0 0 24 24`,children:(0,_.jsx)(`path`,{d:`M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z`})})})]})]})]}):(0,_.jsx)(`footer`,{className:`w-full bg-neutral-100 dark:bg-black pt-10 md:pt-20 pb-6 md:pb-10 px-4 md:px-10 border-t border-black/5 dark:border-neutral-900 transition-colors duration-500`})}export{C as t};