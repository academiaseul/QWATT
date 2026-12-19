/**
 * QWATT home page, Quantum Dawn: the hero film. A 20-second loop drawn by one WebGL fragment shader on one triangle:
 * hydrogen nuclei in a violet plasma (0 to 3 s), fusion and its golden-white pulse (3 to 6 s), the camera pulling
 * back to show the Sun (6 to 10 s), its light crossing space and opening into harmonic waves (10 to 16 s), and the
 * waves settling into evenly spaced, synchronised pulses (16 to 20 s) that dissolve back into the plasma, so the end
 * meets the beginning. Everything here is an artistic visualisation: brand art, not measured data and not a physical
 * simulation. No library is used (the site's Content-Security-Policy allows only its own scripts).
 *
 * Fallback: the canvas stays invisible until a first frame has been drawn. If WebGL is missing, the shader does not
 * compile, the context is lost or even the smallest size is too slow, the photo and the 2D field of quantum-dawn.js
 * stay in place. With prefers-reduced-motion one still frame (the Sun, revealed) is shown and nothing moves until
 * the visitor presses the motion button.
 *
 * Motion: quantum-dawn.js owns the pause button. This file reads window.QWATT_QD.paused, listens for its 'qd:motion'
 * event and answers with 'qd:gl' (detail.on) so the 2D hero field is not drawn underneath. Drawing also stops while
 * the hero is off screen or the tab is hidden; the film's clock only advances while frames are drawn, so it never
 * jumps.
 *
 * Performance: the pixel ratio is capped (1.5, or 1.25 on small screens) and the canvas is drawn at 0.8 of that and
 * enlarged by CSS. Frame time is measured while running; slow frames step the size down (and shorten the shader's
 * loops), never back up. Nothing is stored and nothing is sent.
 *
 * Test hook: window.QWATT_QDGL = { seek(seconds), running(), info() }. seek() freezes the film at that second and
 * draws one frame at full quality; pressing the motion button twice (pause, play) releases it.
 */
(function (root) {
  'use strict';
  var d = root.document, M = Math;
  if (!d) return;
  var cv = d.getElementById('qdGl'), html = d.documentElement, hero = d.getElementById('top');
  if (!cv || !cv.getContext || !hero) return;

  var LOOP = 20, STILL = 9.4;
  var reduced = !!(root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var gl = null, prog = null, U = {}, on = false, raf = 0, T = reduced ? STILL : 0, prev = 0, frozen = false, seen = true;
  var small = false, W = 0, H = 0, unit = 1, cx = 0, cy = 0, kpx = 1;
  var LEVELS = [[1, 2], [0.8, 1], [0.64, 1], [0.5, 0], [0.4, 0]], level = 0, acc = 0, cnt = 0, skip = 8, strikes = 0, ms = 0;
  var NUC = new Float32Array(18);

  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = [
    '#ifdef GL_FRAGMENT_PRECISION_HIGH',
    'precision highp float;',
    '#else',
    'precision mediump float;',
    '#endif',
    'precision mediump sampler2D;',
    'uniform sampler2D uN;',
    'uniform vec2 uC;',          /* the focus point, in buffer pixels */
    'uniform vec4 uV;',          /* pixels per unit, buffer width, buffer height, quality 0..2 */
    'uniform vec4 uA;',          /* film time, plasma weight, plasma zoom, plasma time */
    'uniform vec4 uB;',          /* flash, sun weight, stars, camera zoom */
    'uniform vec4 uS;',          /* sun x, y, radius, flare */
    'uniform vec4 uR;',          /* ribbons weight, light front, opening, lock */
    'uniform vec4 uP;',          /* pulse weight, pulse phase, gate lines, shock radius */
    'uniform vec4 uM;',          /* calm side: start, end (fractions of the width), floor; overall level */
    'uniform vec4 uE;',          /* ribbon direction x, y; nucleus size; lower fade */
    'uniform vec3 uK[6];',       /* nuclei: x, y, strength */
    'const vec3 GOLD=vec3(1.,.78,.42);const vec3 ORAN=vec3(1.,.46,.14);const vec3 VIOL=vec3(.50,.32,1.);',
    /* value noise from a 64x64 texture: one fetch gives four independent channels */
    'vec4 nz(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture2D(uN,(i+f+.5)/64.);}',
    'vec2 fbm(vec2 x){vec2 s=vec2(0.);float a=.5;for(int i=0;i<4;i++){s+=a*nz(x).rg;x=mat2(1.6,1.2,-1.2,1.6)*x+7.3;a*=.5;if(i==2&&uV.w<.5)break;}return s;}',

    /* sparse points of light: one cell, one fetch */
    'float stars(vec2 p){vec2 g=p*26.,i=floor(g);vec4 r=texture2D(uN,(i+.5)/64.);vec2 o=fract(g)-.2-.6*r.gb;',
    '  return step(.86,r.r)*exp(-dot(o,o)*(90.+260.*r.a))*(.35+.65*r.a)*(.75+.25*sin(uA.x*6.2832*floor(1.+r.g*3.)/20.*8.+r.b*40.));}',

    /* 0 to 6 s: the violet plasma inside the Sun, a domain-warped fbm */
    'vec3 plasma(vec2 p){',
    '  vec2 q=p*uA.z;float t=uA.w;',
    '  vec2 w=fbm(q*1.25+vec2(t*.05,-t*.035));',
    '  vec2 f=fbm(q*1.9+2.6*w+vec2(-t*.03,t*.045)+3.1);',
    '  vec2 g=fbm(q*4.6+3.2*f-vec2(t*.06,t*.02));',
    '  float wisp=pow(max(1.-abs(2.1*f.x-1.),0.),5.),fine=pow(max(1.-abs(2.1*g.x-1.),0.),7.);',
    '  vec3 c=vec3(.24,.12,.6)*pow(f.y*1.25,3.)*1.7+vec3(.6,.44,1.)*wisp*(.25+w.x)*.6+vec3(.8,.66,1.)*fine*f.y*.5;',
    '  c+=vec3(1.,.6,.32)*pow(max(g.y-.58,0.)*2.6,3.)*f.x*1.6;',
    '  c+=vec3(.8,.7,1.)*stars(q*.55+vec2(t*.012,-t*.008))*.5;',
    '  return c*(.5+.5*smoothstep(1.4,.1,length(p)));',
    '}',

    /* 6 to 20 s: the Sun. Granulation and limb darkening inside the disc; corona, streamers and loop arcs outside */
    'vec3 heat(float h){return vec3(1.,.36,.07)*smoothstep(0.,.55,h)+vec3(.75,.52,.2)*smoothstep(.32,.85,h)+vec3(.8,.75,.62)*smoothstep(.68,1.15,h);}',
    'vec4 sun(vec2 p,float pxu){',
    '  vec2 sp=p-uS.xy;float R=uS.z,r=length(sp)/R,t=uA.x;vec3 c=vec3(0.);',
    '  float cover=smoothstep(1.,1.-3.*pxu/R-.006,r);',
    '  if(r<1.){',
    '    float z=sqrt(1.-r*r);vec2 uv=sp/R/(1.+z)+vec2(t*.01,0.);',
    '    vec2 w=fbm(uv*5.+t*.04);vec2 g=fbm(uv*10.+w*1.7-t*.025);',
    '    float cells=nz(uv*44.+g*3.+t*.05).b;',
    '    float h=(.26+.8*g.x+.2*cells-.3*smoothstep(.6,.78,g.y))*(.36+.64*pow(z,.5));',
    '    c=heat(h)*1.25+ORAN*pow(1.-z,3.)*.35;',
    '  }',
    '  float dd=max(r-1.,0.);vec2 dir=sp/(r*R+1e-5);',
    '  float ray=nz(dir*3.5+vec2(t*.04,r*.2)).r*.65+nz(dir*9.-vec2(r*.3,t*.06)).g*.35;',
    '  vec3 co=mix(GOLD,ORAN,.5)*exp(-dd*5.)*(.5+1.3*ray)*1.3+mix(VIOL,ORAN,.25)*(.3/(1.+5.*dd))*(.25+ray*ray*2.2)+GOLD*.1/(1.+60.*dd*dd*R*R);',
    '  float lp=0.;',
    '  for(int i=0;i<5;i++){',
    '    if(i>2&&uV.w<.5)break;',
    '    float fi=float(i),a=fi*1.37+.7+.22*sin(t*.11+fi*2.);',
    '    vec2 n=vec2(cos(a),sin(a)),q=sp/R-n*.97;',
    '    float ra=dot(q,n),ta=dot(q,vec2(-n.y,n.x));',
    '    float sz=.33+.13*sin(fi*5.3+1.)+.02*sin(t*.5+fi);',
    '    float k=length(vec2(ra/(1.25+.45*sin(fi*3.1)),ta))/sz;',
    '    float li=abs(fract(k*5.+.4*sin(t*.2+fi))-.5),lw=pxu/(R*sz)*6.;',
    '    float e=smoothstep(1.,.7,k)*smoothstep(.3,.62,k)*smoothstep(-.02,.1,ra)*(.55+.45*sin(k*16.+fi));',
    '    lp+=(smoothstep(lw+.03,lw*.3,li)*.7+.5*exp(-k*k*2.5)*smoothstep(-.02,.1,ra))*e*(i==0?1.+2.6*uS.w:.7);',
    '  }',
    '  co+=mix(GOLD,ORAN,.3)*lp*.36;',
    '  return vec4(mix(co,c,cover),cover);',
    '}',

    /* 10 to 20 s: the light leaves as a tight bundle and opens into ribbons. Each ribbon is one wave with its 3rd and
       5th harmonics, its own wavelength, amplitude and frequency, drawn as a bright edge with a translucent sheet that
       twists as it travels. With the lock (uR.w) they take one wavelength and one phase, in evenly spaced rows. */
    'vec3 ribbons(vec2 p,float pxu){',
    '  vec2 e=uE.xy,q=p-uS.xy;float u=dot(q,e),v=dot(q,vec2(-e.y,e.x));',
    '  float t=uA.x,L=uR.w,dev=uR.z;vec3 c=vec3(0.);',
    '  float op=smoothstep(.04,.8,u),NR=3.+2.*uV.w;',
    '  for(int i=0;i<7;i++){',
    '    float fi=float(i);if(fi>=NR)break;',
    '    float h=fract(fi*.618+.13),dep=fi/(NR-1.);',
    '    float kk=mix(8.+13.*h,14.,L),om=mix(1.5+2.2*fract(h*7.3),2.4,L);',
    '    float a=kk*u-om*t+fi*2.4*(1.-L);',
    '    float h3=(.25+.35*fract(h*3.7))*(1.-L),h5=(.12+.2*fract(h*5.1))*(1.-L);',
    '    float A=mix(.03+.07*fract(h*9.1),.02,L)*op*dev;',
    '    float off=mix((h-.5)*.36*op*(.2+.8*dev),(fi-(NR-1.)*.5)*.062*smoothstep(0.,.35,u),L);',
    '    float y=off+A*(sin(a)+h3*sin(3.*a+fi)/1.5+h5*sin(5.*a-fi)/2.);',
    '    float dy=A*kk*(cos(a)+h3*2.*cos(3.*a+fi)+h5*2.5*cos(5.*a-fi));',
    '    float dv=v-y,dd=abs(dv)/sqrt(1.+dy*dy);',
    '    float w=pxu*mix(1.5,.9,dep),core=w/(dd+w);core*=core;',
    '    float tw=cos(a*.5+fi*1.7+t*.3),Hh=(.07+.08*h)*op*dev*(1.-.8*L);',
    '    float s=dv/(Hh*tw+(tw<0.?-1e-4:1e-4));',
    '    float sheet=step(0.,s)*step(s,1.)*(1.-s)*abs(tw)*((1.-s)*(.65+.35*sin(u*150.+fi*9.+v*70.))+.8*smoothstep(.38,.5,abs(fract(s*4.)-.5)));',
    '    vec3 col=mix(mix(GOLD,ORAN,fract(h*4.3)*.8),VIOL,smoothstep(.25,.95,dep));',
    '    float al=mix(1.,.45,dep);',
    '    c+=col*al*(core*.8+exp(-dd*mix(45.,90.,dep))*.28+sheet*.55);',
    '    float fq=mix(kk/12.566,9.,L),cp=mix(a/12.566+h,u*9.-uP.y,L),du=(fract(cp)-.5)/fq;',
    '    float r2=du*du+dd*dd,pr=pxu*mix(3.2,2.,dep);',
    '    c+=mix(col,vec3(1.,.95,.86),.7)*(exp(-r2/(pr*pr))*1.8+exp(-r2/(pr*pr*14.))*.45)*uP.x*al;',
    '  }',
    '  float du=(fract(u*9.-uP.y)-.5)/9.,hf=(NR-1.)*.031+.03;',
    '  c+=GOLD*uP.z*.3*(pxu/(abs(du)+pxu))*smoothstep(hf,hf-.02,abs(v))*smoothstep(.2,.45,u);',
    '  c+=GOLD*exp(-v*v/(.0004+.01*u*u))*exp(-u*1.6)*.5;',
    '  return c*smoothstep(uR.y,uR.y-.3,u)*smoothstep(0.,.06,u)*uR.x;',
    '}',

    'void main(){',
    '  vec2 f=gl_FragCoord.xy,p=(f-uC)/uV.x,pz=p/uB.w;float pxu=1./(uV.x*uB.w);',
    '  vec3 c=vec3(.026,.017,.05);',
    '  if(uB.z>.003)c+=vec3(.85,.8,1.)*stars(pz)*uB.z;',
    '  if(uB.y>.003){vec4 s=sun(pz,pxu);c=mix(c,s.rgb,uB.y*max(s.a,.0))+s.rgb*(1.-s.a)*uB.y;}',
    '  if(uR.x>.003)c+=ribbons(pz,pxu);',
    '  if(uA.y>.003)c+=plasma(p)*uA.y;',
    /* the nuclei: soft lights that pool together when they meet, no rings and no orbits */
    '  float d=length(p);',
    '  if(uK[0].z+uK[3].z>.003){float F=0.,G=0.;float r=uE.z;',
    '    for(int i=0;i<6;i++){vec2 o=p-uK[i].xy;float d2=dot(o,o);F+=uK[i].z*r*r/(d2+r*r*.35);G+=uK[i].z*exp(-d2/(r*r*30.));}',
    '    c+=vec3(1.,.95,.9)*smoothstep(.9,2.6,F)*1.6+vec3(.72,.5,1.)*min(F,3.)*.3+VIOL*G*.28;}',
    /* the fusion pulse: a core, an expanding shell and soft rays */
    '  if(uB.x>.003){float fl=uB.x;vec2 dir=p/(d+1e-5);',
    '    float ry=nz(dir*5.+uA.x*.2).r*.6+nz(dir*13.-uA.x*.3).g*.4;',
    '    c+=vec3(1.,.9,.74)*fl*exp(-d*d/(.004+fl*.06))*2.4+vec3(1.,.7,.34)*fl*(exp(-d*d/(.015+fl*fl*.7))*1.5+exp(-(d-uP.w)*(d-uP.w)*49.)*.7+ry*exp(-d*2.2)*1.2);}',
    '  float m=uM.z+(1.-uM.z)*smoothstep(uM.x,uM.y,f.x/uV.y);',
    '  m*=mix(1.,smoothstep(0.,.55,f.y/uV.z),uE.w);',
    '  c=1.-exp(-c*m*uM.w*1.25);',
    '  c+=(texture2D(uN,f/64.).a-.5)/170.;',
    '  gl_FragColor=vec4(c,1.);',
    '}'
  ].join('\n');

  /* == the film: every scene weight and camera value as a smooth function of the second. tt is the same clock
        counted from -10 to 10, so anything that spans the join between 20 s and 0 s is one continuous curve. == */
  function ss(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  var BASE = [[0.30, 0.4], [0.22, 1.5], [0.33, 2.55], [0.25, 3.6], [0.31, 4.65], [0.21, 5.7]], GRID = null, GKEY = '';
  var PH_END = 1.4 * (7.6 + 0.6);
  function geo() {
    return small ? { sx: 0.13, sy: 0.24, ex: -0.42, ey: -0.9 } : { sx: 0.30, sy: 0.27, ex: -0.86, ey: -0.5 };
  }
  function grid(g, el) {                     /* the six pulses that become the six nuclei: nearest free pulse to each */
    var key = g.sx + ',' + small;
    if (GRID && GKEY === key) return GRID;
    var out = [], used = {}, i, j, k, best, bd, x, y, bx, by, dd, id;
    for (i = 0; i < 6; i++) {
      bx = BASE[i][0] * M.cos(BASE[i][1]); by = BASE[i][0] * M.sin(BASE[i][1]); bd = 1e9; best = null;
      for (j = 2; j < 14; j++) for (k = -1; k <= 1; k++) {
        id = j + '_' + k; if (used[id]) continue;
        var uu = (j + 0.5 + PH_END) / 9, vv = k * 0.062;
        x = g.sx + g.ex / el * uu - g.ey / el * vv; y = g.sy + g.ey / el * uu + g.ex / el * vv;
        dd = (x * 2 - bx) * (x * 2 - bx) + (y * 2 - by) * (y * 2 - by);
        if (dd < bd) { bd = dd; best = [x, y, id]; }
      }
      used[best[2]] = 1; out.push(best);
    }
    GRID = out; GKEY = key;
    return out;
  }
  function film(t) {
    var tt = t > 10 ? t - 20 : t, g = geo(), el = M.sqrt(g.ex * g.ex + g.ey * g.ey), i, a, b, c, m, x, y, r, G;
    /* plasma */
    var pW = ss(-1.5, -0.1, tt) * (1 - ss(5.0, 6.3, tt));
    var pZ = tt < 0 ? 1 + 1.3 * (1 - ss(-1.7, 0, tt)) : (1 - 0.03 * tt) * (1 + 5 * M.pow(ss(4.9, 6.4, tt), 2));
    /* fusion pulse */
    var fl = tt < 4.4 || t > 10 ? 0 : tt < 5.15 ? M.pow(ss(4.4, 5.15, tt), 3) : M.exp(-(tt - 5.15) / 0.75) * (1 - ss(7.5, 10, tt));
    /* sun and camera */
    a = ss(5.3, 9.8, t); a = 1 - (1 - a) * (1 - a) * (1 - a);
    b = ss(10.2, 15.6, t);
    var R = M.exp(M.log(7) + (M.log(0.3) - M.log(7)) * a + M.log(0.36) * b);
    var sW = ss(5.0, 5.5, t) * (1 - ss(18.7, 19.7, t));
    var Z = 1 + 2.6 * M.pow(ss(18.3, 20, t), 2);
    var flare = M.exp(-M.pow((t - 8.7) / 0.6, 2)) + 0.6 * M.exp(-M.pow((t - 12.6) / 0.8, 2));
    var stars = ss(6.8, 9.5, t) * (1 - ss(18.6, 19.6, t));
    /* light and waves */
    var rW = ss(10.3, 11, t) * (1 - ss(18.5, 19.6, t));
    var front = t > 10.3 ? (1 - M.exp(-(t - 10.3) * 0.8)) * 2.6 + (t - 10.3) * 0.12 : 0;
    var dev = ss(11, 15, t), L = ss(16, 17.7, t);
    var pu = 0.3 * ss(12.5, 14.5, t) + 0.7 * L;
    c = M.min(M.max(t - 17.6, 0), 1.2);
    var ph = t < 17.6 ? 1.4 * (t - 10) : 1.4 * (7.6 + c - c * c / 2.4);
    var gate = ss(17.0, 18.0, t) * (1 - ss(18.6, 19.4, t));
    /* nuclei */
    var nI = tt > -1.7 && tt < 5.4 ? ss(-1.4, -0.2, tt) * (1 - ss(4.95, 5.25, tt)) : 0;
    c = ss(2.8, 5.1, tt); c = c * c;
    m = ss(-1.7, 0, tt); G = grid(g, el);
    for (i = 0; i < 6; i++) {
      r = BASE[i][0] * (1 - c); a = BASE[i][1] + 2.4 * c + 0.05 * tt;
      x = r * M.cos(a) + 0.014 * (1 - c) * M.sin(tt * 1.7 + i * 2.1); y = r * M.sin(a) + 0.014 * (1 - c) * M.cos(tt * 1.3 + i * 1.3);
      if (tt < 0) { x = G[i][0] * Z + (x - G[i][0] * Z) * m; y = G[i][1] * Z + (y - G[i][1] * Z) * m; }
      NUC[i * 3] = x; NUC[i * 3 + 1] = y; NUC[i * 3 + 2] = nI * (1 + 0.9 * c);
    }
    return {
      A: [t, pW, pZ, tt], B: [fl, sW, stars, Z], S: [g.sx * b, g.sy * b, R, flare], R: [rW, front, dev, L],
      P: [pu, ph, gate, (tt - 5.1) * 0.85], E: [g.ex / el, g.ey / el, (tt < 0 ? 0.012 + 0.012 * m : 0.024) * (small ? 1.15 : 1), small ? 1 : 0]
    };
  }

  /* == WebGL plumbing == */
  function build() {
    var opts = { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'default' };
    try { gl = cv.getContext('webgl', opts) || cv.getContext('experimental-webgl', opts); } catch (e) { gl = null; }
    if (!gl) return false;
    function sh(type, src) {
      var s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src); gl.compileShader(s);
      return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
    }
    var v = sh(gl.VERTEX_SHADER, VS), f = sh(gl.FRAGMENT_SHADER, FS);
    if (!v || !f) return false;
    prog = gl.createProgram();
    gl.attachShader(prog, v); gl.attachShader(prog, f); gl.bindAttribLocation(prog, 0, 'a'); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
    gl.useProgram(prog);
    ['uN', 'uC', 'uV', 'uA', 'uB', 'uS', 'uR', 'uP', 'uM', 'uE', 'uK'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n === 'uK' ? 'uK[0]' : n); });
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    /* the noise texture: fixed pseudo-random bytes, so every visit and every frame of the hook is the same picture */
    var n = 64 * 64 * 4, px = new Uint8Array(n), s = 20261219, i;
    for (i = 0; i < n; i++) { s = (s * 1664525 + 1013904223) >>> 0; px[i] = s >>> 24; }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 64, 64, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.uniform1i(U.uN, 0);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    return true;
  }
  function size() {
    if (!gl) return;
    var r = cv.getBoundingClientRect(), dpr = root.devicePixelRatio || 1;
    small = root.innerWidth < 800;
    kpx = M.min(dpr, small ? 1.25 : 1.5) * 0.8 * LEVELS[level][0];
    W = M.max(2, M.round(r.width * kpx)); H = M.max(2, M.round(r.height * kpx));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    gl.viewport(0, 0, W, H);
    /* the focus: centre-right on wide screens; on small screens higher and smaller, behind the top of the headline */
    unit = (small ? r.width : M.min(r.height, r.width * 0.7)) * kpx;
    cx = W * (small ? 0.76 : 0.715); cy = H * (small ? 0.76 : 0.5);
  }
  function draw() {
    if (!gl || !prog || gl.isContextLost()) return;
    var f = film(T);
    gl.uniform2f(U.uC, cx, cy);
    gl.uniform4f(U.uV, unit, W, H, LEVELS[level][1]);
    gl.uniform4fv(U.uA, f.A); gl.uniform4fv(U.uB, f.B); gl.uniform4fv(U.uS, f.S); gl.uniform4fv(U.uR, f.R); gl.uniform4fv(U.uP, f.P); gl.uniform4fv(U.uE, f.E);
    if (small) gl.uniform4f(U.uM, -0.35, 1, 0.12, 0.62); else gl.uniform4f(U.uM, 0.34, 0.72, 0, 1);
    gl.uniform3fv(U.uK, NUC);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  /* == running, pausing, slowing down, giving up == */
  function paused() { return root.QWATT_QD ? !!root.QWATT_QD.paused : reduced; }
  function tell(v) {
    on = v;
    html.classList.toggle('qd-glon', v);
    var ev;
    try { ev = new root.CustomEvent('qd:gl', { detail: { on: v } }); } catch (e) { ev = null; }
    if (ev) d.dispatchEvent(ev);
  }
  function stop() { if (raf) root.cancelAnimationFrame(raf); raf = 0; }
  function giveUp() { stop(); tell(false); }
  function frame(now) {
    raf = 0;
    var dt = prev ? now - prev : 0; prev = now;
    if (dt > 0) {
      T = (T + M.min(dt, 250) / 1000) % LOOP;
      if (skip > 0) skip--; else { acc += dt; cnt++; }
      if (cnt >= 24) {
        ms = acc / cnt; acc = 0; cnt = 0;
        if (ms > 42 && level < LEVELS.length - 1) { level++; skip = 4; size(); }
        else if (ms > 140 && level === LEVELS.length - 1 && ++strikes > 2) { giveUp(); return; }
      }
    }
    draw();
    if (can()) raf = root.requestAnimationFrame(frame);
  }
  function can() { return on && !frozen && seen && !d.hidden && !paused(); }
  function sync() {
    if (!can()) stop();
    else if (!raf) { prev = 0; skip = M.max(skip, 2); raf = root.requestAnimationFrame(frame); }   /* prev = 0: the clock resumes where it stopped */
  }

  function start() {
    var ok = false;
    try { ok = build(); } catch (e) { ok = false; }
    if (!ok) { gl = null; return; }
    size();
    try { draw(); } catch (e2) { return; }
    if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) return;
    tell(true); sync();
  }

  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); tell(false); });
  cv.addEventListener('webglcontextrestored', function () { prog = null; start(); });
  d.addEventListener('qd:motion', function (e) { if (e.detail && !e.detail.paused) frozen = false; sync(); });
  d.addEventListener('visibilitychange', sync);
  if (root.IntersectionObserver) new root.IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; sync(); }).observe(hero);
  var rt = 0;
  root.addEventListener('resize', function () { root.clearTimeout(rt); rt = root.setTimeout(function () { if (!on) return; size(); if (!raf) draw(); }, 140); });

  root.QWATT_QDGL = {
    seek: function (s) {
      if (!on) return false;
      frozen = true; stop();
      T = ((+s % LOOP) + LOOP) % LOOP;
      if (level) { level = 0; size(); }
      draw();
      return true;
    },
    running: function () { return !!raf; },
    info: function () { return { on: on, level: level, scale: kpx, width: W, height: H, ms: ms, time: T }; }
  };

  start();
})(typeof window !== 'undefined' ? window : this);
