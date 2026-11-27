import { a as e } from "./rolldown-runtime-BWaJ3C7D.js";
import { ct as t, t as n } from "./jsx-runtime-D_VUSgLJ.js";
import { n as r, t as i } from "./animate-DWvlvmUl.js";
import { t as a } from "./use-motion-value-9DmlGhxK.js";
import { F as o } from "./proxy-C1WP_itP.js";
import { n as s, r as c, t as l } from "./FlagIcons-eGwtedbh.js";
function u(e) {
  let t = a(e.getVelocity()),
    n = () => {
      let r = e.getVelocity();
      (t.set(r), r && o.update(n));
    };
  return (
    r(e, `change`, () => {
      o.update(n, !1, !0);
    }),
    t
  );
}
var d = e(t(), 1);
function f(e, t, n) {
  let r = e.createShader(t);
  return (
    e.shaderSource(r, n),
    e.compileShader(r),
    e.getShaderParameter(r, e.COMPILE_STATUS) ? r : (e.deleteShader(r), null)
  );
}
function p(e, t, n) {
  let r = f(e, e.VERTEX_SHADER, t),
    i = f(e, e.FRAGMENT_SHADER, n);
  if (!r || !i) return null;
  let a = e.createProgram();
  return (
    e.attachShader(a, r),
    e.attachShader(a, i),
    e.linkProgram(a),
    e.getProgramParameter(a, e.LINK_STATUS)
      ? (e.deleteShader(r), e.deleteShader(i), a)
      : (e.deleteProgram(a), null)
  );
}
function m(e, t, n) {
  let r = {};
  for (let i of n) r[i] = e.getUniformLocation(t, i);
  return r;
}
function h(e, t, n) {
  let r = {};
  for (let i of n) r[i] = e.getAttribLocation(t, i);
  return r;
}
function g(e) {
  let t = {},
    n = {},
    r = {},
    i = document.createElement(`style`);
  function a(t, n, r, i) {
    let a = t[n];
    (a ||
      ((a = document.createElement(`div`)),
      (a.style.cssText =
        `position:absolute;width:1px;height:1px;pointer-events:none;anchor-name:` +
        r),
      e.append(a),
      (t[n] = a)),
      (a.style.left = 100 * i.x + `%`),
      (a.style.top = 100 * i.y + `%`));
  }
  return (
    document.head.append(i),
    {
      m: function (e, n) {
        let i = {};
        for (let o of e) {
          let e = o.id;
          if (!e) continue;
          let s = n(o.location);
          ((i[e] = 1),
            a(t, e, `--cobe-` + e, s),
            s.visible
              ? (r[`--cobe-visible-` + e] = `N`)
              : delete r[`--cobe-visible-` + e]);
        }
        for (let e in t)
          i[e] || (t[e].remove(), delete t[e], delete r[`--cobe-visible-` + e]);
      },
      a: function (e, t) {
        let i = {};
        for (let o of e) {
          let e = o.id;
          if (!e) continue;
          let s = t(o);
          ((i[e] = 1),
            a(n, e, `--cobe-arc-` + e, s),
            s.visible
              ? (r[`--cobe-visible-arc-` + e] = `N`)
              : delete r[`--cobe-visible-arc-` + e]);
        }
        for (let e in n)
          i[e] ||
            (n[e].remove(), delete n[e], delete r[`--cobe-visible-arc-` + e]);
      },
      r: function () {
        for (let e in t) t[e].remove();
        for (let e in n) n[e].remove();
        i.remove();
      },
      s: function () {
        let e = ``;
        for (let t in r) e += t + `:` + r[t] + `;`;
        i.textContent = `:root{` + e + `}`;
      },
    }
  );
}
var { PI: _, sin: v, cos: y } = Math,
  ee = `attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}`,
  te = `precision highp float;uniform vec2 t,v,s;uniform vec3 F,w;uniform vec4 n;uniform float k,x,y;uniform sampler2D z;float u;mat3 A(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}vec3 B(vec3 c,out float G){c=c.xzy;float q=max(2.,floor(log2(2.236068*k*3.141593*(1.-c.z*c.z))*.72021));vec2 g=floor(pow(1.618034,q)/2.236068*vec2(1,1.618034)+.5),d=fract((g+1.)*.618034)*6.283185-3.883222,e=-2.*g,f=vec2(atan(c.y,c.x),c.z-1.),r=floor(vec2(e.y*f.x-d.y*(f.y*k+1.),-e.x*f.x+d.x*(f.y*k+1.))/(d.x*e.y-e.x*d.y));float o=3.141593;vec3 C;for(float h=0.;h<4.;h+=1.){vec2 D=vec2(mod(h,2.),floor(h*.5));float j=dot(g,r+D);if(j>k)continue;float a=j,b=0.;a>=16384.?(a-=16384.,b+=.868872):0.,a>=8192.?(a-=8192.,b+=.934436):0.,a>=4096.?(a-=4096.,b+=.467218):0.,a>=2048.?(a-=2048.,b+=.733609):0.,a>=1024.?(a-=1024.,b+=.866804):0.,a>=512.?(a-=512.,b+=.433402):0.,a>=256.?(a-=256.,b+=.216701):0.,a>=128.?(a-=128.,b+=.108351):0.,a>=64.?(a-=64.,b+=.554175):0.,a>=32.?(a-=32.,b+=.777088):0.,a>=16.?(a-=16.,b+=.888544):0.,a>=8.?(a-=8.,b+=.944272):0.,a>=4.?(a-=4.,b+=.472136):0.,a>=2.?(a-=2.,b+=.236068):0.,a>=1.?(a-=1.,b+=.618034):0.;float l=fract(b)*6.283185,i=1.-2.*j*u,m=sqrt(1.-i*i);vec3 p=vec3(cos(l)*m,sin(l)*m,i);float E=length(c-p);if(E<o)o=E,C=p;}G=o;return C.xzy;}void main(){u=1./k;vec2 c=1./t,b=(gl_FragCoord.xy*c*2.-1.)/x-v*vec2(1,-1)*c;b.x*=t.x*c.y;float a=dot(b,b),f=0.;vec4 l=vec4(0);if(a<=.64){float g;vec4 m=vec4(0);vec3 h=normalize(vec3(b,sqrt(.64-a)));mat3 o=A(s.y,s.x);float i=h.z;vec3 d=B(h*o,g);float j=asin(d.y),e=acos(-d.x/cos(j));e=d.z<0.?-e:e;float p=max(texture2D(z,vec2(e*.5/3.141593,-(j/3.141593+.5))).x,y),q=p*smoothstep(8e-3,0.,g)*pow(i,n.y)*n.x;m+=vec4(F*(mix((1.-q)*pow(i,.4),q,n.z)+.1)+pow(1.-i,4.)*w,1),l+=m*(1.+n.w)*.5,f=(1.-a)*(1.-a)*smoothstep(0.,1.,.2/(a-.64));}else{float r=sqrt(.2/(a-.64));f=smoothstep(.5,1.,r/(r+1.));}gl_FragColor=l+vec4(f*w,f);}`,
  ne = `varying vec2 m;varying vec3 g;varying float h;attribute vec2 n;attribute vec3 p,w;attribute float q,x;uniform vec2 b,r;uniform float i,j,k,s;void main(){float c=cos(j),d=sin(j),e=cos(i),f=sin(i);vec3 a=p*(.8+s),l=vec3(e*a.x+f*a.z,f*d*a.x+c*a.y-e*d*a.z,-f*c*a.x+d*a.y+e*c*a.z);if(l.z<0.&&length(l.xy)<.8){gl_Position=vec4(2,2,0,1);return;}float t=b.y/b.x;vec2 y=(l.xy+n*q*2.)*vec2(t,1)*k+r*vec2(1,-1)*k/b;gl_Position=vec4(y,0,1),m=n,g=w,h=x;}`,
  re = `precision highp float;varying vec2 m;varying vec3 g;varying float h;uniform vec3 v;void main(){if(length(m)>.25)discard;vec3 a=h>.5?g:v;gl_FragColor=vec4(a,1);}`,
  ie = `varying vec3 i;varying float j,s,t;attribute vec2 k;attribute vec3 l,m,N;attribute float v,w,O;uniform vec2 g,x;uniform float y,z,h,A;mat3 B(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0,c,e,f,d*-e,d*c);}vec3 C(vec3 c,vec3 d,vec3 e,float a){float b=1.-a;return b*b*c+2.*b*a*d+a*a*e;}vec3 D(vec3 c,vec3 b,vec3 d,float a){float e=1.-a;return 2.*e*(b-c)+2.*a*(d-b);}void main(){mat3 b=B(z,y);float c=.8+A;vec3 d=l*c,e=m*c,f=l+m;float n=length(f);vec3 E=n>1e-3?f/n:vec3(0,1,0),o=E*(.8+v);float p=k.x;vec3 F=C(d,o,e,p),q=b*F,G=D(d,o,e,p),H=b*G;vec2 a=H.xy;float r=length(a);vec2 I=r>1e-3?vec2(-a.y,a.x)/r:vec2(1,0);float J=g.x/g.y;vec2 K=q.xy*vec2(1./J,1)*h+x*vec2(1,-1)*h/g,P=K+I*w*k.y*h;gl_Position=vec4(P,0,1),i=N,j=O,s=q.z,t=length(q.xy);}`,
  ae = `precision highp float;varying vec3 i;varying float j,s,t;uniform vec3 M;void main(){if(s<0.&&t<.8)discard;vec3 a=j>.5?i:M;gl_FragColor=vec4(a,1);}`,
  b = 0.8;
function x([e, t]) {
  let n = (e * _) / 180,
    r = (t * _) / 180 - _,
    i = y(n);
  return [-i * y(r), v(n), i * v(r)];
}
var S = (e, t) => {
    let n = {
        alpha: !0,
        stencil: !1,
        antialias: !0,
        depth: !1,
        preserveDrawingBuffer: !1,
        ...t.context,
      },
      r = e.getContext(`webgl2`, n),
      i = !!r;
    if (((r ||= e.getContext(`webgl`, n)), !r))
      return { destroy: () => {}, update: () => {} };
    let a = i ? null : r.getExtension(`ANGLE_instanced_arrays`),
      o = t.devicePixelRatio || 1;
    ((e.width = t.width * o), (e.height = t.height * o));
    let s = t.phi || 0,
      c = t.theta || 0,
      l = t.markers || [],
      u = t.arcs || [],
      d = t.mapSamples || 1e4,
      f = t.mapBrightness || 1,
      _ = t.mapBaseBrightness || 0,
      v = t.baseColor || [1, 1, 1],
      y = t.markerColor || [1, 0.5, 0],
      S = t.glowColor || [1, 1, 1],
      C = t.arcColor || [0.3, 0.6, 1],
      w = t.arcWidth ?? 1,
      T = t.arcHeight ?? 0.2,
      E = t.diffuse || 1,
      D = t.dark || 0,
      O = t.opacity ?? 1,
      k = t.offset || [0, 0],
      A = t.scale || 1,
      j = t.markerElevation ?? 0.05,
      M = p(r, ee, te),
      N = p(r, ne, re),
      P = p(r, ie, ae);
    if (!M) return { destroy: () => {}, update: () => {} };
    let F = r.createBuffer();
    (r.bindBuffer(r.ARRAY_BUFFER, F),
      r.bufferData(
        r.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        r.STATIC_DRAW,
      ));
    let I = r.createBuffer();
    r.bindBuffer(r.ARRAY_BUFFER, I);
    let L = [];
    for (let e = 0; e <= 32; e++) {
      let t = e / 32;
      L.push(t, -1, t, 1);
    }
    r.bufferData(r.ARRAY_BUFFER, new Float32Array(L), r.STATIC_DRAW);
    let R = r.createBuffer(),
      z = r.createBuffer(),
      B = m(r, M, [`t`, `s`, `k`, `x`, `v`, `F`, `w`, `n`, `y`, `z`]),
      V = m(r, N, [`i`, `j`, `b`, `k`, `r`, `v`, `s`]),
      H = h(r, N, [`n`, `p`, `q`, `w`, `x`]),
      U = m(r, P, [`y`, `z`, `g`, `h`, `x`, `M`, `A`]),
      W = h(r, P, [`k`, `l`, `m`, `v`, `w`, `N`, `O`]),
      G = r.getAttribLocation(M, `a`),
      K = r.createTexture();
    (r.bindTexture(r.TEXTURE_2D, K),
      r.texImage2D(
        r.TEXTURE_2D,
        0,
        r.RGB,
        1,
        1,
        0,
        r.RGB,
        r.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0]),
      ),
      r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.NEAREST),
      r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.NEAREST));
    let q = new Image();
    ((q.onload = () => {
      (r.bindTexture(r.TEXTURE_2D, K),
        r.texImage2D(r.TEXTURE_2D, 0, r.RGB, r.RGB, r.UNSIGNED_BYTE, q),
        r.generateMipmap(r.TEXTURE_2D),
        r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MIN_FILTER, r.NEAREST),
        r.texParameteri(r.TEXTURE_2D, r.TEXTURE_MAG_FILTER, r.NEAREST),
        r.activeTexture(r.TEXTURE0),
        r.bindTexture(r.TEXTURE_2D, K));
    }),
      (q.src = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACAAQAAAADMzoqnAAAECklEQVR42u3VsW4jRRzH8d94gzfF4Q0VQaC4vBLTRTp0mze4ggfAPAE5XQEFsGNAVIjwBrmW7h7gJE+giKjyABTZE4g06LKJETdRJvtD65kdz6yduKABiW+TVfzRf2bXYxtcE/59YJCz6YdbgQF6ACSRrwYKYImmh5PbwOewlV3wlQNbAN6SEExjUOO+BU0aCSnxReHABUlK4YFQeJeUT3da8IIkZ6NGoSnFY5KsMoVzMKfECUnqxgPYRArarmUCndHwzIEaQEpg5xVdBXROl8mpAQx5dUgPiHoYAAkg5w3JABR06byGAVgcRGAz5bznj6phBQNRFwyqgdxebH6gshJAesWoFhgYpApAFoG8BIZ/fEhSox5jDjQXmV0Ar5XJfAIrALi3URVs09gHIL4XJCkLC5LH9JWiArABFCSrQjdgkBzRJ0WJeUOSNyQAfJJwUSWUBRlJQ8oGHATACGlBynnzy2kEYLNjrxouigD8BZcgOeVPqh12RtufaCN5wCPVDpvQ9lsIrqndsJtDcWqBCpf4hWN7OdWHBw58FwIaNOU/n1TpMW2DFaD48cmr4185T8NHkpUFX749pQPVdgRKC/DGoQPVeAEKv+WHvY8OOWNTPRp5kHuwSf8wzXtVBKR7YwEH9H3lQUaypUfSATOALyVNu5vZJW31Bnx98nkLfDUWJaz6ixvm+RIQRdl3kmRxxiaDoGnZW4CpPfkaQadlcPim1xOSvETQo7Lv75enVAXJ3xGUlony4KQBBWUM1NiDc6qhyS8RgQs18OCMMtPDaAUIyg0PZkRWDqs+wnKJBTDI1Js6BolegOsKmUxNDBAAKqQyMQmidhegBlLZ+wwKYdv5M/8x1khkb1cgKqP2H+MKyV5vS+whrE8DQDgAlUAoRBX056EElJCjJVACeJBZgNfVp+iCCm4RBWCgKsRxASSA9KgDhDtCiTuMyfHsKXzhC6wNAIjjWb8LKAOA2ctk3FmCOlgKFy8f1N0JJtgsxinYnVAHt4t3gPzZXSCTyCWCQmBT91QE3B5yarSN40dNHYPka4TlDhTUI8zLvl0JSL3vZn6DsCFZOeB2yROEpR68sECQQA++xIGCR2X7DwlEoLRgUrZrqlUg50S1uy43YqDcN6UFBVkhAjWiCV2Q0jgQPdplMKxvBXodcOfAwJYvgdL+1etA1YJJfBcZlQV7sO1i2gHoNiyxtQ5sBsCgWyoxCHiFFd2L5nUTCqMAqGUgsQ9f5kCcCiZgRYkMgMTd5WsB1rTzj0Em14BE4r+QxN1lCEsVur2PoF5Wbg8RJXR4djgvBgauhLywoEZQrt1KKRdVS4CdlJ8qafyP+9KIj/nE/d7kKwH9jgS72e9DV+kvfTWgct4ZyP8Byb8BPG7MaaIIkAQAAAAASUVORK5CYII=`));
    let J = 0;
    function oe(t) {
      let n = Math.cos(c),
        r = Math.cos(s),
        i = Math.sin(c),
        a = Math.sin(s),
        l = r * t[0] + a * t[2],
        u = a * i * t[0] + n * t[1] - r * i * t[2];
      return [
        ((l / (e.width / e.height)) * A + (k[0] * A * o) / e.width + 1) / 2,
        (-u * A + (k[1] * A * o) / e.height + 1) / 2,
        -a * n * t[0] + i * t[1] + r * n * t[2] >= 0 || l * l + u * u >= 0.64,
      ];
    }
    function se(e) {
      let t = x(e),
        n = b + j,
        r = oe([t[0] * n, t[1] * n, t[2] * n]);
      return { x: r[0], y: r[1], visible: r[2] };
    }
    function ce(e) {
      let t = x(e.from),
        n = x(e.to),
        r = [t[0] + n[0], t[1] + n[1], t[2] + n[2]],
        i = (r[0] ** 2 + r[1] ** 2 + r[2] ** 2) ** 0.5;
      if (i < 0.001) return null;
      let a = 0.25 * (b + j) + (0.5 * (b + T + j)) / i,
        o = oe([r[0] * a, r[1] * a, r[2] * a]);
      return { x: o[0], y: o[1], visible: o[2] };
    }
    function Y(e, t, n, o, s) {
      e < 0 ||
        (r.enableVertexAttribArray(e),
        r.vertexAttribPointer(e, t, r.FLOAT, !1, n, o),
        i
          ? r.vertexAttribDivisor(e, s)
          : a && a.vertexAttribDivisorANGLE(e, s));
    }
    let X,
      Z = document.createElement(`div`);
    ((Z.style.cssText = `position:relative;width:100%;height:100%`),
      e.parentElement?.insertBefore(Z, e),
      Z.append(e));
    let Q = g(Z);
    function $(t) {
      if (
        (t.phi != X && (s = t.phi),
        t.theta != X && (c = t.theta),
        t.markers &&
          (function (e) {
            l = e;
            let t = new Float32Array(8 * l.length);
            (l.forEach((e, n) => {
              t.set(
                [
                  ...x(e.location),
                  e.size,
                  ...(e.color || [0, 0, 0]),
                  +!!e.color,
                ],
                8 * n,
              );
            }),
              r.bindBuffer(r.ARRAY_BUFFER, R),
              r.bufferData(r.ARRAY_BUFFER, t, r.DYNAMIC_DRAW));
          })(t.markers),
        t.arcs &&
          (function (e) {
            ((u = e), (J = u.length));
            let t = new Float32Array(12 * u.length);
            (u.forEach((e, n) => {
              t.set(
                [
                  ...x(e.from),
                  ...x(e.to),
                  T + j,
                  0.005 * w,
                  ...(e.color || [0, 0, 0]),
                  +!!e.color,
                ],
                12 * n,
              );
            }),
              r.bindBuffer(r.ARRAY_BUFFER, z),
              r.bufferData(r.ARRAY_BUFFER, t, r.DYNAMIC_DRAW));
          })(t.arcs),
        t.width &&
          t.height &&
          ((e.width = t.width * o), (e.height = t.height * o)),
        t.mapSamples != X && (d = t.mapSamples),
        t.mapBrightness != X && (f = t.mapBrightness),
        t.mapBaseBrightness != X && (_ = t.mapBaseBrightness),
        t.baseColor != X && (v = t.baseColor),
        t.markerColor != X && (y = t.markerColor),
        t.glowColor != X && (S = t.glowColor),
        t.arcColor != X && (C = t.arcColor),
        t.arcWidth != X && (w = t.arcWidth),
        t.arcHeight != X && (T = t.arcHeight),
        t.diffuse != X && (E = t.diffuse),
        t.dark != X && (D = t.dark),
        t.opacity != X && (O = t.opacity),
        t.offset != X && (k = t.offset),
        t.scale != X && (A = t.scale),
        t.markerElevation != X && (j = t.markerElevation),
        Q.m(l, se),
        Q.a(u, ce),
        Q.s(),
        r.viewport(0, 0, e.width, e.height),
        r.clearColor(0, 0, 0, 0),
        r.clear(r.COLOR_BUFFER_BIT),
        r.enable(r.BLEND),
        r.blendFunc(r.SRC_ALPHA, r.ONE_MINUS_SRC_ALPHA),
        r.useProgram(M),
        r.bindBuffer(r.ARRAY_BUFFER, F),
        r.enableVertexAttribArray(G),
        r.vertexAttribPointer(G, 2, r.FLOAT, !1, 0, 0),
        i ? r.vertexAttribDivisor(G, 0) : a && a.vertexAttribDivisorANGLE(G, 0),
        r.uniform2f(B.t, e.width, e.height),
        r.uniform2f(B.s, s, c),
        r.uniform1f(B.k, d),
        r.uniform1f(B.x, A),
        r.uniform2f(B.v, k[0] * o, k[1] * o),
        r.uniform3fv(B.F, v),
        r.uniform3fv(B.w, S),
        r.uniform4f(B.n, f, E, D, O),
        r.uniform1f(B.y, _),
        r.uniform1i(B.z, 0),
        r.activeTexture(r.TEXTURE0),
        r.bindTexture(r.TEXTURE_2D, K),
        r.drawArrays(r.TRIANGLES, 0, 6),
        P && J > 0)
      ) {
        if (
          (r.useProgram(P),
          r.bindBuffer(r.ARRAY_BUFFER, I),
          W.k >= 0 &&
            (r.enableVertexAttribArray(W.k),
            r.vertexAttribPointer(W.k, 2, r.FLOAT, !1, 0, 0),
            i
              ? r.vertexAttribDivisor(W.k, 0)
              : a && a.vertexAttribDivisorANGLE(W.k, 0)),
          r.bindBuffer(r.ARRAY_BUFFER, z),
          Y(W.l, 3, 48, 0, 1),
          Y(W.m, 3, 48, 12, 1),
          Y(W.v, 1, 48, 24, 1),
          Y(W.w, 1, 48, 28, 1),
          Y(W.N, 3, 48, 32, 1),
          Y(W.O, 1, 48, 44, 1),
          r.uniform1f(U.y, s),
          r.uniform1f(U.z, c),
          r.uniform2f(U.g, e.width, e.height),
          r.uniform1f(U.h, A),
          r.uniform2f(U.x, k[0] * o, k[1] * o),
          r.uniform3fv(U.M, C),
          r.uniform1f(U.A, j),
          i)
        )
          r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 66, J);
        else if (a) a.drawArraysInstancedANGLE(r.TRIANGLE_STRIP, 0, 66, J);
        else for (let e = 0; e < J; e++) r.drawArrays(r.TRIANGLE_STRIP, 0, 66);
      }
      N &&
        l.length > 0 &&
        (r.useProgram(N),
        r.bindBuffer(r.ARRAY_BUFFER, F),
        H.n >= 0 &&
          (r.enableVertexAttribArray(H.n),
          r.vertexAttribPointer(H.n, 2, r.FLOAT, !1, 0, 0),
          i
            ? r.vertexAttribDivisor(H.n, 0)
            : a && a.vertexAttribDivisorANGLE(H.n, 0)),
        r.bindBuffer(r.ARRAY_BUFFER, R),
        Y(H.p, 3, 32, 0, 1),
        Y(H.q, 1, 32, 12, 1),
        Y(H.w, 3, 32, 16, 1),
        Y(H.x, 1, 32, 28, 1),
        r.uniform1f(V.i, s),
        r.uniform1f(V.j, c),
        r.uniform2f(V.b, e.width, e.height),
        r.uniform1f(V.k, A),
        r.uniform2f(V.r, k[0] * o, k[1] * o),
        r.uniform3fv(V.v, y),
        r.uniform1f(V.s, j),
        (function (e) {
          if (i) r.drawArraysInstanced(r.TRIANGLES, 0, 6, e);
          else if (a) a.drawArraysInstancedANGLE(r.TRIANGLES, 0, 6, e);
          else for (let t = 0; t < e; t++) r.drawArrays(r.TRIANGLES, 0, 6);
        })(l.length));
    }
    return (
      $({ markers: l, arcs: u }),
      {
        update: $,
        destroy: () => {
          (r.deleteBuffer(F),
            r.deleteBuffer(I),
            r.deleteBuffer(R),
            r.deleteBuffer(z),
            r.deleteProgram(M),
            N && r.deleteProgram(N),
            P && r.deleteProgram(P),
            Q.r());
        },
      }
    );
  },
  C = n(),
  w = {
    india: [28.6139, 77.209],
    usa: [37.7749, -122.4194],
    uk: [51.5074, -0.1278],
  },
  T = (e, t) => [
    Math.PI - ((t * Math.PI) / 180 - Math.PI / 2),
    (e * Math.PI) / 180,
  ],
  E = (0, d.memo)(({ activeLocation: e, resetAndRotate: t }) => {
    let n = (0, d.useRef)(null),
      r = (0, d.useRef)(null),
      o = (0, d.useRef)(0),
      f = (0, d.useRef)(0),
      p = (0, d.useRef)(null),
      m = (0, d.useRef)(null),
      h = (0, d.useRef)(0),
      g = (0, d.useRef)(!0),
      _ = a(0),
      v = u(_),
      y = (0, d.useRef)(null);
    return (
      (0, d.useEffect)(() => {
        let e = () => {
          n.current && (h.current = n.current.offsetWidth);
        };
        if ((window.addEventListener(`resize`, e), e(), f.current === 0)) {
          let [e] = T(w.india[0], w.india[1]);
          f.current = e;
        }
        let t = S(n.current, {
            devicePixelRatio: 2,
            width: h.current * 2,
            height: h.current * 2,
            phi: f.current,
            theta: 0.3,
            dark: 1,
            diffuse: 5,
            mapSamples: 16e3,
            mapBrightness: 6,
            baseColor: [0.1, 0.1, 0.1],
            markerColor: [1, 1, 1],
            glowColor: [0.5, 0.5, 0.5],
            markers: [
              { location: [28.6139, 77.209], size: 0.04, id: `india` },
              { location: [37.7749, -122.4194], size: 0.04, id: `usa` },
              { location: [51.5074, -0.1278], size: 0.04, id: `uk` },
            ],
          }),
          r = n.current.getContext(`webgl2`) ?? n.current.getContext(`webgl`);
        p.current = t;
        let i = () => {
          (p.current &&
            g.current &&
            p.current.update({
              phi: f.current + o.current,
              width: h.current * 2,
              height: h.current * 2,
            }),
            (m.current = requestAnimationFrame(i)));
        };
        m.current = requestAnimationFrame(i);
        let a = new IntersectionObserver(
          ([e]) => {
            g.current = e.isIntersecting;
          },
          { rootMargin: `100px` },
        );
        n.current && a.observe(n.current);
        let s = () => {
          g.current = document.visibilityState === `visible`;
        };
        return (
          document.addEventListener(`visibilitychange`, s),
          () => {
            (m.current && cancelAnimationFrame(m.current),
              (m.current = null),
              t.destroy(),
              (p.current = null));
            let i = n.current;
            (setTimeout(() => {
              i &&
                !i.isConnected &&
                r?.getExtension(`WEBGL_lose_context`)?.loseContext();
            }, 0),
              a.disconnect(),
              document.removeEventListener(`visibilitychange`, s),
              window.removeEventListener(`resize`, e));
          }
        );
      }, []),
      (0, d.useEffect)(() => {
        let [t] = T(w[e][0], w[e][1]),
          n = i(f.current, t, {
            duration: 1.5,
            ease: [0.4, 0, 0.2, 1],
            onUpdate: (e) => {
              f.current = e;
            },
          });
        return () => n.stop();
      }, [e]),
      (0, C.jsxs)(`div`, {
        className: `relative w-full h-full`,
        children: [
          [
            { id: `india`, name: `India`, flag: s },
            { id: `usa`, name: `USA`, flag: c },
            { id: `uk`, name: `UK`, flag: l },
          ].map(({ id: e, name: t, flag: n }) =>
            (0, C.jsxs)(
              `span`,
              {
                className: `pointer-events-none select-none absolute flex items-center gap-1`,
                style: {
                  anchorName: `--cobe-${e}`,
                  positionAnchor: `--cobe-${e}`,
                  bottom: `anchor(top)`,
                  left: `anchor(center)`,
                  transform: `translateX(-50%) translateY(-5px)`,
                  opacity: `var(--cobe-visible-${e}, 0)`,
                  transition: `opacity 0.25s`,
                  zIndex: 20,
                  fontSize: `9px`,
                  fontFamily: `ui-monospace, monospace`,
                  fontWeight: 700,
                  letterSpacing: `0.06em`,
                  color: `#fff`,
                  background: `rgba(255,255,255,0.12)`,
                  border: `1px solid rgba(255,255,255,0.2)`,
                  borderRadius: `4px`,
                  padding: `2px 5px`,
                  whiteSpace: `nowrap`,
                  backdropFilter: `blur(4px)`,
                },
                children: [
                  (0, C.jsx)(n, {
                    className: `w-3 h-[9px] rounded-[2px] shrink-0`,
                  }),
                  t,
                ],
              },
              e,
            ),
          ),
          (0, C.jsx)(`canvas`, {
            ref: n,
            className: `w-full h-full`,
            style: { contain: `layout paint size`, cursor: `grab` },
            onPointerDown: (e) => {
              (y.current && y.current.stop(),
                (r.current = e.clientX - o.current),
                _.set(e.clientX),
                n.current && (n.current.style.cursor = `grabbing`));
            },
            onPointerUp: () => {
              if (r.current !== null) {
                let e = v.get(),
                  t = e / 200;
                if (Math.abs(t) > 0.05) {
                  let n = o.current + t;
                  y.current = i(o.current, n, {
                    type: `spring`,
                    stiffness: 30,
                    damping: 40,
                    mass: 1,
                    velocity: e / 200,
                    onUpdate: (e) => {
                      ((o.current = e), (f.current += e - o.current));
                    },
                    onComplete: () => {
                      ((f.current += o.current), (o.current = 0));
                    },
                  });
                }
              }
              ((r.current = null),
                n.current && (n.current.style.cursor = `grab`));
            },
            onPointerOut: () => {
              if (r.current !== null) {
                let e = v.get(),
                  t = e / 200;
                if (Math.abs(t) > 0.05) {
                  let n = o.current + t;
                  y.current = i(o.current, n, {
                    type: `spring`,
                    stiffness: 30,
                    damping: 40,
                    mass: 1,
                    velocity: e / 200,
                    onUpdate: (e) => {
                      ((o.current = e), (f.current += e - o.current));
                    },
                    onComplete: () => {
                      ((f.current += o.current), (o.current = 0));
                    },
                  });
                }
              }
              ((r.current = null),
                n.current && (n.current.style.cursor = `grab`));
            },
            onMouseMove: (e) => {
              r.current !== null &&
                ((o.current = (e.clientX - r.current) / 100), _.set(e.clientX));
            },
            onTouchMove: (e) => {
              r.current !== null &&
                e.touches[0] &&
                ((o.current = (e.touches[0].clientX - r.current) / 100),
                _.set(e.touches[0].clientX));
            },
          }),
        ],
      })
    );
  });
export { E as default };
