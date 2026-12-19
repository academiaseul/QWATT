/**
 * QWATT home page, Quantum Dawn: the hero film. A 20-second loop drawn with WebGL 1 and no library (the site's
 * Content-Security-Policy allows only its own scripts): hydrogen nuclei in a violet plasma (0 to 3 s), their spiral
 * into fusion and its golden-white burst (3 to 6 s), one continuous pull-back through warming plasma cells until
 * the whole Sun is in view with its field lines, loops and corona (6 to 10 s), a ray of light leaving the Sun and
 * opening into translucent sheets of harmonic waves (10 to 16 s), and the sheets settling into lanes that carry
 * evenly spaced pulses in step (16 to 20 s), which become the nuclei of second 0 again.
 * Everything here is an artistic visualisation: brand art, not measured data and not a physical simulation.
 *
 * Two programs. The background is one fragment shader on one triangle (plasma, nuclei, burst, Sun, stars); it
 * returns at once where the calm side of the hero is masked to black, and every layer whose weight is zero is
 * skipped. The waves are real geometry: a few triangle strips displaced in the vertex shader by a fundamental and
 * its 2nd, 3rd and 5th harmonics, drawn additively. Noise comes from a small texture, not from arithmetic that
 * needs high precision.
 *
 * Fallback: the canvas stays invisible until a first frame has been drawn and checked. If WebGL is missing, the
 * GPU has no high-precision numbers for pixels, a shader does not compile, the context is lost or even the smallest
 * size is too slow, the photo and the 2D field of quantum-dawn.js stay in place and the context is handed back. With prefers-reduced-motion nothing is created at all (the photo stays) until the
 * visitor presses the motion button.
 *
 * Motion: quantum-dawn.js owns the pause button; without its window.QWATT_QD this file does nothing. It reads
 * QWATT_QD.paused, listens for the 'qd:motion' event and answers with 'qd:gl' (detail.on) so the 2D hero field is
 * not drawn underneath. Drawing also stops while the hero is off screen or the tab is hidden; the film's clock
 * only advances while frames are drawn, so it never jumps.
 *
 * Performance: the canvas is drawn below screen resolution (pixel ratio capped at 1.5 times 0.8) and never above
 * about 1.5 million pixels; CSS enlarges it. On small screens the canvas covers only the top of the hero, where the
 * film plays, so its 0.33 million pixels are sharp there (pixel ratio up to 2). Frame time is measured while
 * running, every frame counted: two slow measurements in a row (over 40 ms a frame, so a screen held at 30 frames a
 * second is left alone) step the size and the shader's detail down, a long fast stretch steps back up (at most
 * twice between long steady stretches), and if the smallest size still gives under 15 frames a second the film
 * gives the hero back to the photo. Nothing is stored and nothing is sent.
 *
 * Test hook (for the automated checks only, the page itself never calls it): window.QWATT_QDGL = { seek(seconds),
 * running(), info() }. seek() draws that second of the film and holds it there; it changes nothing else (not the
 * paused state, not the size), and the next 'qd:motion' event, that is the next press of the motion button,
 * releases the hold. info() reports the size, the quality step and the film's clock.
 */
(function (root) {
  'use strict';
  var d = root.document, M = Math, QD = root.QWATT_QD;
  if (!d || !QD) return;                       /* no owner of the pause button: no film */
  var cv = d.getElementById('qdGl'), html = d.documentElement, hero = d.getElementById('top');
  if (!cv || !cv.getContext || !hero) return;

  var LOOP = 20, ZF = 3.2, KP = 5;             /* ZF: how far away the Sun end of the waves is; KP: pulses per unit of depth */
  var gl = null, bg = null, rb = null, quad = null, strip = null, on = false, dead = false, raf = 0, T = 0, prev = 0, held = false, seen = true;
  var small = false, W = 0, H = 0, unit = 1, cx = 0, cy = 0, kpx = 1, band = 0.13, frac = 1, NR = 7, NS = 160, meshKey = '';
  var LEVELS = [[1, 2], [0.8, 1], [0.64, 1], [0.5, 0], [0.4, 0]], level = 0, acc = 0, cnt = 0, skip = 8, slow = 0, fast = 0, ups = 0, calm = 0, ms = 0;
  var NUC = new Float32Array(18);

  var HEAD = 'precision highp float;\n';         /* build() refuses a GPU without it: the photo is the better picture there */
  var MASK = 'float ax=step(.001,uE.w),co=mix(gl_FragCoord.x/uV.y,gl_FragCoord.y/uV.z,ax),m2=mix(1.,smoothstep(0.,max(uE.w,.001),co),ax),mk=(uM.z+(1.-uM.z)*smoothstep(uM.x,uM.y,co))*m2;';
  var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  var FS = HEAD + [
    'precision mediump sampler2D;',
    'uniform sampler2D uN,uT;uniform float uI;',          /* uT: the photograph of the Sun (NASA/SDO); uI: 1 once it has loaded */
    'uniform vec2 uC;',          /* the focus point, in buffer pixels */
    'uniform vec4 uV;',          /* pixels per unit, buffer width, buffer height, quality 0..2 */
    'uniform vec4 uA;',          /* film time, plasma weight, plasma zoom, plasma time */
    'uniform vec4 uB;',          /* burst, sun weight, stars, camera zoom */
    'uniform vec4 uS;',          /* sun x, y, radius, flare */
    'uniform vec4 uG;',          /* zoom detail: first octave, its fraction; inside the Sun 0..1; warmth 0..1 */
    'uniform vec4 uR;',          /* ray weight, light front, ray direction x, y */
    'uniform vec4 uM;',          /* calm side: start, end, floor; overall level */
    'uniform vec4 uE;',          /* nucleus size, shock radius, swirl; w: 0 on wide screens (the mask runs across), on small ones the height of the fade at the foot of the canvas (the mask runs up) */
    'uniform vec3 uK[6];',       /* nuclei: x, y, strength */
    'const vec3 GOLD=vec3(1.,.78,.42);const vec3 ORAN=vec3(1.,.46,.14);const vec3 VIOL=vec3(.50,.32,1.);',
    /* value noise from a 64x64 texture: one fetch gives four independent channels */
    'vec4 nz(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return texture2D(uN,(mod(i,64.)+f+.5)/64.);}',
    'vec2 fbm(vec2 x){vec2 s=vec2(0.);float a=.5;for(int i=0;i<4;i++){s+=a*nz(x).rg;x=mat2(1.6,1.2,-1.2,1.6)*x+7.3;a*=.5;if(i==2&&uV.w<.5)break;}return s;}',

    /* sparse points of light: one cell, one fetch */
    'float stars(vec2 p){vec2 g=p*26.,i=floor(g);vec4 r=texture2D(uN,(i+.5)/64.);vec2 o=fract(g)-.2-.6*r.gb;',
    '  return step(.86,r.r)*exp(-dot(o,o)*(90.+260.*r.a))*(.35+.65*r.a)*(.75+.25*sin(uA.x*6.2832*floor(1.+r.g*3.)/20.*8.+r.b*40.));}',

    /* 0 to 6 s: the violet plasma inside the Sun, a domain-warped fbm. As the nuclei gather (uE.z) the plasma is
       wound into a vortex around the focus and spiral arms light up in it. */
    'vec3 plasma(vec2 p){',
    '  float t=uA.w,l=length(p),sw=uE.z,arm=0.;',
    '  if(sw>.003){float a=sw*2.8*exp(-l*2.),cs=cos(a),sn=sin(a);p=mat2(cs,sn,-sn,cs)*p*(1.+sw*1.1*exp(-l*2.4));',
    '    arm=.5+.5*cos(2.*atan(p.y,p.x)+5.5*log(l+.04)+4.*sw);arm=arm*arm*sw*exp(-l*2.6)*smoothstep(.0,.08,l);}',
    '  vec2 q=p*uA.z;',
    '  vec2 w=fbm(q*1.25+vec2(t*.05,-t*.035));',
    '  vec2 f=fbm(q*1.9+2.6*w+vec2(-t*.03,t*.045)+3.1);',
    '  vec2 g=fbm(q*4.6+3.2*f-vec2(t*.06,t*.02));',
    '  float wisp=pow(max(1.-abs(2.1*f.x-1.),0.),5.),fine=pow(max(1.-abs(2.1*g.x-1.),0.),7.);',
    '  vec3 c=vec3(.24,.12,.6)*pow(f.y*1.25,3.)*1.7+vec3(.6,.44,1.)*wisp*(.25+w.x)*.6+vec3(.8,.66,1.)*fine*f.y*.5;',
    '  c+=vec3(1.,.6,.32)*pow(max(g.y-.58,0.)*2.6,3.)*f.x*1.6;',
    '  c+=vec3(.8,.7,1.)*stars(q*.55+vec2(t*.012,-t*.008))*.5;',
    '  c+=mix(vec3(.62,.4,1.),vec3(1.,.72,.36),sw*sw)*arm*(.4+1.6*f.y+wisp)*2.2;',
    '  return c*(.5+.5*smoothstep(1.4,.1,l));',
    '}',

    /* 6 to 20 s: the Sun. Inside the disc: granulation whose octaves fade in and out with the zoom (so the pull-back
       from deep inside is one continuous zoom), sunspots and limb darkening. Outside: corona and streamers, the lines
       of a tilted dipole field, and three loops on the limb, the first of which flares. */
    'vec3 heat(float h){return vec3(1.,.36,.07)*smoothstep(0.,.55,h)+vec3(.75,.52,.2)*smoothstep(.32,.85,h)+vec3(.8,.75,.62)*smoothstep(.68,1.15,h);}',
    'vec4 sun(vec2 p,float pxu,float fo){',
    '  vec2 sp=p-uS.xy;float R=uS.z,r=length(sp)/R,t=uA.x;vec3 c=vec3(0.),co=vec3(0.);',
    '  float cover=smoothstep(1.,1.-3.*pxu/R-.006,r);',
    /* the photograph, made to look alive: it is sampled twice along a slow flow and cross-faded, so the surface creeps
       without ever tearing, and its bright regions flicker. The picture's own corona and eruption add outside the disc. */
    '  vec3 ph=vec3(0.);vec2 q=sp/R;float e=max(abs(q.x),abs(q.y));',
    '  if(uI>.5&&e<1.27){',
    '    vec2 fl=(nz(q*5.+t*.03).rg-.5)*(.012+.03*smoothstep(.9,1.25,r)),u=vec2(.506+q.x*.3925,.495-q.y*.3925);float f1=fract(t*.1),f2=fract(t*.1+.5);',
    '    ph=mix(texture2D(uT,u-fl*f1).rgb,texture2D(uT,u-fl*f2).rgb,abs(1.-2.*f1));',
    '    float lu=dot(ph,vec3(.4,.5,.1));ph*=(1.+lu*lu*(.1+.7*nz(q*9.+t*.5).b))*smoothstep(1.27,1.1,e);}',
    '  if(r<1.){',
    '    float z=sqrt(1.-r*r);vec2 uv=sp/R/(1.+z)+vec2(t*.01,0.);',
    '    vec2 w=fbm(uv*5.+t*.04);vec2 g=fbm(uv*10.+w*1.7-t*.025);',
    '    float cells=nz(uv*44.+g*3.+t*.05).b;',
    '    float h=(.26+.8*g.x+.2*cells-.3*smoothstep(.6,.78,g.y))*(.36+.64*pow(z,.5));',
    '    c=heat(h)*1.25+ORAN*pow(1.-z,3.)*.35;',
    '    if(uI>.5)c=ph;',
    '    if(uG.z>.003){',                /* deep inside: plasma cells with bright filaments between, violet warming to gold */
    '      vec2 zd=vec2(0.),zu=uv;',
    '      for(int i=0;i<3;i++){float fi=float(i),x=sin(1.0472*(fi+uG.y)),k=uG.x+fi;zd+=x*x*nz(zu*exp2(k)+g*1.5+vec2(k*17.3,k*9.1)+t*.04).ba;zu=mat2(.8,.6,-.6,.8)*zu;}',
    '      zd/=1.5;',
    '      float ce=smoothstep(.3,.75,zd.x*.6+g.x*.4),la=pow(max(1.-abs(2.2*zd.y-1.1),0.),4.);',
    '      vec3 ci=mix(vec3(.3,.16,.8),vec3(1.,.55,.16),uG.w)*(.12+1.3*ce*ce)+mix(vec3(.66,.5,1.),vec3(1.,.84,.56),uG.w)*la*(.3+g.y)*.8;',
    '      c=mix(c,ci*(.15+1.25*exp(-fo*3.2)),uG.z);}',
    '  }',
    '  if(r>.96&&r<7.){',
    '    float dd=max(r-1.,0.);vec2 dir=sp/(r*R+1e-5);',
    '    float ray=nz(dir*3.5+vec2(t*.04,r*.2)).r*.65+nz(dir*9.-vec2(r*.3,t*.06)).g*.35;',
    '    co=mix(GOLD,ORAN,.5)*exp(-dd*5.)*(.5+1.3*ray)*1.3+mix(VIOL,ORAN,.25)*(.3/(1.+5.*dd))*(.2+ray*ray*1.6+ray*ray*ray*ray*3.)+GOLD*.1/(1.+60.*dd*dd*R*R);',
    '    if(r<3.6){',
    '      float s=dir.y*.878-dir.x*.479,s2=s*s,gq=fract(log(r/max(s2,.03))*3.2+.3*sin(t*.21))-.5;',
    '      co+=vec3(1.,.8,.56)*exp(-gq*gq*90.)*smoothstep(1.,1.12,r)*exp(-dd*1.5)*sqrt(s2)*.22;}',
    '    if(r<1.8){',
    '      for(int j=0;j<3;j++){float fj=float(j),a=1.1+fj*2.3+.2*sin(t*.1+fj);vec2 n=vec2(cos(a),sin(a)),q=sp/R;',
    '        float xl=dot(q,vec2(-n.y,n.x)),yl=dot(q,n)-.97,wj=.15+.05*fj,hj=.2+.08*fj+.03*sin(t*.5+fj*2.);',
    '        float el=length(vec2(xl/wj,yl/hj)),arc=exp(-pow((el-1.)*8.,2.))+.5*exp(-pow((el-.66)*10.,2.));',
    '        co+=vec3(1.,.5,.16)*arc*smoothstep(-.01,.05,yl)*(.3+.3*ray+(j==0?uS.w*1.1:0.));}',
    '    }',
    '  }',
    '  if(uI>.5)co=co*.4+ph;',
    '  return vec4(mix(co,c,cover),cover);',
    '}',

    'void main(){',
    '  vec2 f=gl_FragCoord.xy;',
    '  ' + MASK,
    '  if(mk<.004){gl_FragColor=vec4(vec3(.063,.035,.11)*(1.-m2),1.);return;}',       /* the calm side costs nothing */
    '  vec2 p=(f-uC)/uV.x,pz=p/uB.w;float pxu=1./(uV.x*uB.w),d=length(p);',
    '  vec3 c=vec3(.026,.017,.05);',
    '  if(uB.z>.003)c+=vec3(.85,.8,1.)*stars(pz)*uB.z;',
    /* the Sun comes and goes through the noise, eaten away in patches, not dimmed like a lamp */
    '  if(uB.y>.003){float w=uB.y;if(w<.99)w=smoothstep(0.,1.,w*1.9-nz(pz*9.).g*.6-nz(pz*21.).r*.3);if(w>.003){vec4 s=sun(pz,pxu,d*d);c=mix(c,s.rgb,w*s.a)+s.rgb*(1.-s.a)*w;}}',
    /* the ray of light that leaves the Sun, before it opens into the sheets */
    '  if(uR.x>.003){vec2 q=pz-uS.xy;float u=dot(q,uR.zw),v=dot(q,vec2(-uR.w,uR.z));',
    '    if(u>0.)c+=GOLD*exp(-v*v/(.00025+.006*u*u))*exp(-u*1.7)*.7*smoothstep(uR.y,uR.y-.3,u)*smoothstep(0.,.06,u)*uR.x;}',
    '  if(uA.y>.003)c+=plasma(p)*uA.y;',
    /* the nuclei: soft lights that pool together when they meet, no rings and no orbits */
    '  if(uK[0].z+uK[3].z>.003&&d<1.5){float F=0.,G=0.;float r=uE.x;',
    '    for(int i=0;i<6;i++){vec2 o=p-uK[i].xy;float d2=dot(o,o);F+=uK[i].z*r*r/(d2+r*r*.35);G+=uK[i].z*exp(-d2/(r*r*30.));}',
    '    c+=vec3(1.,.95,.9)*smoothstep(.9,2.6,F)*1.6+mix(vec3(.72,.5,1.),vec3(1.,.74,.4),uE.z*uE.z)*min(F,3.)*.3+mix(VIOL,GOLD,uE.z*uE.z)*G*.28;}',
    '  c=1.-exp(-c*mk*uM.w*1.25);',
    /* the fusion burst: a white-hot core in a gold glow, a shock shell and long rays. It is laid over the finished
       picture with its own tone curve so the gold stays gold instead of bleaching to cream. */
    '  if(uB.x>.003&&d<1.7){float fl=uB.x,rq=1.-smoothstep(5.3,6.3,uA.x);',
    '    vec2 dir=p/(d+1e-5)+(nz(p*2.6+uA.x*.1).ba-.5)*.5*smoothstep(0.,.6,d);',     /* the rays bend with the plasma and are gone by 6.3 s */
    '    float ry=nz(dir*4.+uA.x*.12).r*nz(dir*10.-uA.x*.16+4.).g;ry=pow(ry*2.4,1.6)*rq;',
    '    float fine=nz(dir*23.+7.).b;',
    '    float sh=d-uE.y,ring=exp(-sh*sh*60.)*step(0.,uE.y);',
    '    float Ig=fl*(1.3/(1.+d*d*16.)+ry*(.35+.65*fine)*exp(-d*1.5)*3.4+ring*(.25+ry*2.+fine*.3)*1.2)*smoothstep(1.7,1.1,d);',
    '    float Iw=fl*(exp(-d*d/(.002+fl*.012))*3.+ry*exp(-d*7.)*2.);',
    '    vec3 b=mix(vec3(1.,.5,.12),vec3(1.,.74,.3),clamp(Ig*.55,0.,1.))*(1.-exp(-Ig*1.4));',
    '    b=mix(b,vec3(1.,.96,.84),1.-exp(-Iw));',
    '    c=1.-(1.-c)*(1.-b*mk*uM.w);}',
    '  c=mix(vec3(.063,.035,.11),c,m2)+(texture2D(uN,f/64.).a-.5)/170.;',       /* the foot of a small screen's canvas meets the page's own dark */
    '  gl_FragColor=vec4(c,1.);',
    '}'
  ].join('\n');

  /* 10 to 20 s: the waves. Each strip is a sheet between the Sun (far, small) and the viewer (near, large), with
     its own wavelength, frequency, amplitude, mix of harmonics and plane; the plane turns slowly along the way,
     so the sheets cross. With the lock (uW.z) they take one wavelength and one phase and lie side by side as
     lanes, and the pulses on them (vB.x counts them) travel in step. */
  var RV = [
    'attribute vec3 a;',
    'uniform vec2 uC;',
    'uniform vec4 uV;',          /* pixels per unit, buffer width, buffer height, camera zoom */
    'uniform vec4 uS;',          /* the far end (the Sun) x, y; the near end x, y */
    'uniform vec4 uW;',          /* time, opening 0..1, lock 0..1, plane of the lanes */
    'uniform vec4 uP;',          /* pulse phase, pulses per unit of depth, middle lane, lane spacing */
    'uniform float uZ;',         /* how wide the sheets are on this screen */
    'varying vec4 vA,vB;',
    'void main(){',
    '  float u=a.x,id=a.z,iz=mix(' + (1 / ZF).toFixed(4) + ',1.,u),s=' + ZF.toFixed(1) + '-1./iz,L=uW.z,un=1.-L,t=uW.x;',
    '  float h1=fract(id*.618+.13),h2=fract(id*.371+.47);',
    '  float kk=mix(4.5+7.5*h1,9.,L),om=mix(1.4+1.9*h2,2.4,L),ph=kk*s-om*t+id*2.4*un;',
    '  float A2=.3*h2*un,A3=(.2+.35*h1)*un,A5=(.06+.12*h2)*un;',
    '  float hh=sin(ph)+A2*sin(2.*ph+id)+A3*sin(3.*ph+id*1.3)/1.5+A5*sin(5.*ph-id)/2.;',
    '  float op=smoothstep(.02,.62,u)*(.12+.88*uW.y);',
    '  float amp=(.07+.07*h2)*op*(1.-.85*L);',
    '  float lat=mix((h1-.5)*.07*op,(id-uP.z)*uP.w*smoothstep(0.,.3,u),L);',
    '  float th=mix(mod(id*2.4,3.1416)+.6*sin(s*1.3-t*.3+id),uW.w,L),cs=cos(th),sn=sin(th);',
    /* unlocked, the strip spans from the axis to the wave (a field sheet); locked, it is a narrow lane */
    '  vec2 P=mix(uS.xy,uS.zw,u)+(vec2(cs,sn)*(lat+a.y*.012*L)+vec2(-sn,cs)*hh*amp*mix(.5+.5*a.y,1.,L))*iz*uZ;',
    '  vA=vec4(u,a.y,id,s);vB=vec4(mix(ph/12.566+h1,s*uP.y-uP.x,L),op,mix(kk/12.566,uP.y,L),mix(abs(hh)*amp,.024,L)*iz*uZ*uV.w*uV.x);',
    '  gl_Position=vec4((uC+P*uV.w*uV.x)/uV.yz*2.-1.,0.,1.);',
    '}'
  ].join('\n');
  var RF = HEAD + [
    'uniform vec4 uV,uM;',
    'uniform vec4 uE;',          /* only w is used: the mask axis, as in the background */
    'uniform vec4 uF;',          /* light front, its bright head, weight, pulse weight */
    'uniform vec4 uX;',          /* gate lines, lock; z and w are not used */
    'uniform vec2 uC;uniform vec3 uQ;',          /* the focus; the Sun: x, y, radius */
    'varying vec4 vA,vB;',
    'void main(){',
    '  ' + MASK,
    '  float u=vA.x,v=vA.y,id=floor(vA.z+.5),L=uX.y,e=1.-v*v,g=.5+.5*v;',
    '  float hatch=.55+.45*cos(vA.w*64.+id*2.);',                  /* fine lines across the sheet, like field vectors */
    /* the bright edge of a sheet is never thinner than a pixel and a half of the buffer, so it does not break into dashes */
    '  float ew=clamp(1.5/max(vB.w,.5),.04,.45),ed=(g-1.+2.*ew)/ew,sheet=pow(g,1.5)*(.24+.36*hatch)*smoothstep(1.,1.-2.5*ew,g)+exp(-ed*ed)*.85*sqrt(.04/ew);',
    /* the light comes out from behind the Sun's limb: nothing is drawn across its face */
    '  float vis=smoothstep(uF.x,uF.x-.12,u)*smoothstep(0.,.05,u)*smoothstep(1.,.66,u)*smoothstep(.92,1.45,length((gl_FragCoord.xy-uC)/(uV.x*uV.w)-uQ.xy)/uQ.z);',
    '  float head=exp(-pow((u-uF.x+.05)/.05,2.))*uF.y;',
    '  float I=mix(sheet,e*(.07+.15*e),L)*mix(.5,1.,vB.y);',
    '  float vb=mix(v-.84,v,L),du=(fract(vB.x)-.5)/vB.z,r2=du*du/mix(.0011,.0004,L)+vb*vb*mix(30.,1.6,L);',
    '  float bead=(exp(-r2)*1.5+exp(-r2*.14)*.3)*uF.w*smoothstep(.08,.34,u)+exp(-du*du/.00002)*e*uX.x*.7;',
    '  float ty=mod(id,2.);',
    '  vec3 col=mix(mix(vec3(1.,.74,.36),vec3(1.,.5,.18),fract(id*.37)*.7),vec3(.56,.38,1.),ty);',
    '  vec3 c=col*I+mix(col,vec3(1.,.95,.84),.72)*(bead+head*e);',
    '  gl_FragColor=vec4(c*vis*uF.z*mk*uM.w,1.);',
    '}'
  ].join('\n');

  /* == the film: every scene weight and camera value as a smooth function of the second. tt is the same clock
        counted from -10 to 10, so anything that spans the join between 20 s and 0 s is one continuous curve. == */
  function ss(a, b, x) { x = (x - a) / (b - a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x * x * (3 - 2 * x); }
  var BASE = [[0.30, 0.4], [0.22, 1.5], [0.33, 2.55], [0.25, 3.6], [0.31, 4.65], [0.21, 5.7]], GRID = null, GKEY = '';
  var PH_END = 1.4 * (7.6 + 0.6), LANE = 0.046;
  /* where things sit, in units from the focus: the Sun once the camera has drawn back (sx, sy), the near end of the
     waves (nx, ny), the Sun's radius when revealed (R), how much it shrinks as it recedes (far), the width of the sheets (k) */
  function geo() {
    return small ? { sx: 0.1, sy: 0.02, nx: -0.83, ny: -0.08, R: 0.14, far: 0.55, k: 0.95 } : { sx: -0.04, sy: 0.3, nx: 0.33, ny: -0.38, R: 0.3, far: 0.36, k: 1.5 };
  }
  /* the same projection as the wave vertex shader, for a point on a locked lane: depth s, lane offset lat */
  function proj(g, s, lat) {
    var iz = 1 / (ZF - s), u = (iz - 1 / ZF) / (1 - 1 / ZF), ex = g.nx - g.sx, ey = g.ny - g.sy, el = M.sqrt(ex * ex + ey * ey), k = lat * ss(0, 0.3, u) * iz * g.k;
    return [g.sx + ex * u - ey / el * k, g.sy + ey * u + ex / el * k, u];
  }
  function grid(g) {                         /* the six pulses that become the six nuclei: nearest free pulse to each */
    var key = small + ',' + NR;
    if (GRID && GKEY === key) return GRID;
    var out = [], used = {}, i, j, k, best, bd, q, bx, by, dd, id;
    for (i = 0; i < 6; i++) {
      bx = BASE[i][0] * M.cos(BASE[i][1]) * (small ? 0.75 : 1); by = BASE[i][0] * M.sin(BASE[i][1]) * (small ? 0.36 : 1); bd = 1e9; best = [0, 0, ''];
      for (j = 0; j < 12; j++) for (k = 0; k < NR; k++) {
        id = j + '_' + k; if (used[id]) continue;
        q = proj(g, (j + 0.5 + PH_END % 1) / KP, (k - (NR - 1) / 2) * LANE);
        if (q[2] < 0.22 || q[2] > 0.82) continue;
        dd = (q[0] * 2.2 - bx) * (q[0] * 2.2 - bx) + (q[1] * 2.2 - by) * (q[1] * 2.2 - by);
        if (dd < bd) { bd = dd; best = [q[0], q[1], id]; }
      }
      used[best[2]] = 1; out.push(best);
    }
    GRID = out; GKEY = key;
    return out;
  }
  function film(t) {
    var tt = t > 10 ? t - 20 : t, g = geo(), i, a, b, c, m, x, y, r, G, lz, n;
    /* plasma, and the vortex that winds it up as the nuclei gather */
    var pW = ss(-1.6, -0.1, tt) * (1 - ss(5, 5.4, tt));
    var pZ = tt < 0 ? 1 + 1.3 * (1 - ss(-1.7, 0, tt)) : (1 - 0.03 * tt) * (1 + 5 * M.pow(ss(4.8, 5.5, tt), 2));
    var sw = tt < 2.4 ? 0 : M.pow(ss(2.4, 5.05, tt), 1.4);
    /* fusion burst */
    var fl = tt < 4.4 || t > 10 ? 0 : tt < 5.15 ? M.pow(ss(4.4, 5.15, tt), 3) : M.exp(-(tt - 5.15) / 0.8) * (1 - ss(7.2, 9.4, tt));
    /* sun and camera: the radius falls evenly in the logarithm, which is what makes the pull-back one zoom */
    a = ss(5.4, 9.6, t); b = ss(10.2, 15.6, t);
    var R = M.exp(M.log(12) + (M.log(g.R) - M.log(12)) * a + M.log(g.far) * b);
    var sW = ss(5.15, 5.6, t) * (1 - ss(17.8, 19.3, t));
    var Z = 1 + 2.6 * M.pow(ss(18.3, 20, t), 2);
    var flare = M.exp(-M.pow((t - 8.9) / 0.6, 2)) + 0.6 * M.exp(-M.pow((t - 12.6) / 0.8, 2));
    var stars = ss(7.6, 9.5, t) * (1 - ss(18.1, 19, t));
    lz = M.log(R) / M.LN2 + 3.4; n = M.ceil(lz);
    var ins = ss(M.log(0.5), M.log(2.4), M.log(R)), warm = ss(4.6, 6, t);        /* the cells are already gold when the burst uncovers them */
    /* light and waves */
    var sx = g.sx * b, sy = g.sy * b, ex = g.nx - sx, ey = g.ny - sy, el = M.sqrt(ex * ex + ey * ey);
    var rW = ss(10.3, 11, t) * (1 - ss(18.5, 19.6, t));
    var front = 1.15 * ss(10.3, 12.8, t);
    var dev = ss(10.8, 13.8, t), L = ss(15.6, 16.9, t);
    var pu = 0.3 * ss(12.5, 14.5, t) + 0.7 * L;
    c = M.min(M.max(t - 17.6, 0), 1.2);
    var ph = t < 17.6 ? 1.4 * (t - 10) : 1.4 * (7.6 + c - c * c / 2.4);
    var gate = ss(16.6, 17.4, t) * (1 - ss(18.6, 19.4, t));
    /* nuclei: they drift, then spiral in; at the end of the loop they are born from six of the pulses */
    var nI = tt > -1.7 && tt < 5.4 ? ss(-1.4, -0.2, tt) * (1 - ss(4.95, 5.25, tt)) : 0;
    c = M.pow(ss(2.4, 5.1, tt), 1.5);
    m = ss(-1.7, 0, tt); G = grid(g);
    for (i = 0; i < 6; i++) {
      r = BASE[i][0] * (1 - c); a = BASE[i][1] + 4.2 * c + 0.05 * tt;
      x = r * M.cos(a) + 0.014 * (1 - c) * M.sin(tt * 1.7 + i * 2.1); y = r * M.sin(a) + 0.014 * (1 - c) * M.cos(tt * 1.3 + i * 1.3);
      if (small) { x *= 0.75; y *= 0.36; }
      if (tt < 0) { x = G[i][0] * Z + (x - G[i][0] * Z) * m; y = G[i][1] * Z + (y - G[i][1] * Z) * m; }
      NUC[i * 3] = x; NUC[i * 3 + 1] = y; NUC[i * 3 + 2] = nI * (1 + 0.9 * c);
    }
    return {
      A: [t, pW, pZ, tt], B: [fl, sW, stars, Z], S: [sx, sy, R, flare], G: [n, n - lz, ins, warm],
      R: [rW * (1 - 0.6 * ss(13, 15, t)) * (1 - L), front * el, ex / el, ey / el],
      E: [(tt < 0 ? 0.012 + 0.012 * m : 0.024) * (small ? 1.15 : 1), (tt - 5.1) * 0.8, sw, small ? 0.2 / frac : 0],
      rw: rW, RS: [sx, sy, g.nx, g.ny], RW: [t, dev, L, M.atan2(ex, -ey)], RP: [ph, KP, (NR - 1) / 2, LANE],
      RF: [front, 1 - ss(12.1, 12.8, t), rW, pu], RX: [gate, L, 0, 0]
    };
  }

  /* == WebGL plumbing == */
  function program(vs, fs, names) {
    var p = gl.createProgram(), o = { p: p }, i, s, src = [vs, fs];
    for (i = 0; i < 2; i++) {
      s = gl.createShader(i ? gl.FRAGMENT_SHADER : gl.VERTEX_SHADER);
      if (!s) return null;
      gl.shaderSource(s, src[i]); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      gl.attachShader(p, s);
    }
    gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    names.split(' ').forEach(function (n) { o[n] = gl.getUniformLocation(p, n === 'uK' ? 'uK[0]' : n); });
    return o;
  }
  function build() {
    /* antialiasing only on small screens, where the canvas is small and the sheets are a few pixels wide */
    var pf, opts = { alpha: false, antialias: root.innerWidth <= 800, depth: false, stencil: false, preserveDrawingBuffer: false, powerPreference: 'default' };
    try { gl = cv.getContext('webgl', opts) || cv.getContext('experimental-webgl', opts); } catch (e) { gl = null; }
    if (!gl || gl.isContextLost()) return false;
    pf = gl.getShaderPrecisionFormat && gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER, gl.HIGH_FLOAT);
    if (!pf || !pf.precision) return false;
    bg = program(VS, FS, 'uN uT uI uC uV uA uB uS uG uR uM uE uK');
    rb = bg && program(RV, RF, 'uC uV uS uW uP uZ uM uE uF uX uQ');
    if (!bg || !rb) return false;
    quad = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    strip = gl.createBuffer(); meshKey = '';
    gl.enableVertexAttribArray(0);
    /* the noise texture: fixed pseudo-random bytes, so every visit and every frame of the hook is the same picture */
    var n = 64 * 64 * 4, px = new Uint8Array(n), s = 20261219, i;
    for (i = 0; i < n; i++) { s = (s * 1664525 + 1013904223) >>> 0; px[i] = s >>> 24; }
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 64, 64, 0, gl.RGBA, gl.UNSIGNED_BYTE, px);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    gl.useProgram(bg.p); gl.uniform1i(bg.uN, 0); gl.uniform1i(bg.uT, 1); gl.uniform1f(bg.uI, 0);
    /* the Sun's face: NASA/SDO image, loaded after the film has started; until then the drawn Sun stands in */
    var im = new Image(), g0 = gl;
    im.onload = function () {
      if (gl !== g0 || gl.isContextLost()) return;
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.activeTexture(gl.TEXTURE0); gl.useProgram(bg.p); gl.uniform1f(bg.uI, 1);
    };
    im.src = '/assets/img/sun-nasa-sdo-' + (root.innerWidth <= 800 ? 512 : 1024) + '.jpg';
    gl.disable(gl.DEPTH_TEST); gl.blendFunc(gl.ONE, gl.ONE);
    return true;
  }
  function mesh() {                          /* the wave sheets: NR strips of NS segments; each vertex is (along, across, sheet) */
    var key = NR + 'x' + NS, a, k = 0, r, i;
    if (key === meshKey) return;
    meshKey = key; a = new Float32Array(NR * (NS + 1) * 6);
    for (r = 0; r < NR; r++) for (i = 0; i <= NS; i++) { a[k++] = i / NS; a[k++] = -1; a[k++] = r; a[k++] = i / NS; a[k++] = 1; a[k++] = r; }
    gl.bindBuffer(gl.ARRAY_BUFFER, strip); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW);
  }
  function size() {
    if (!gl) return;
    var dpr = root.devicePixelRatio || 1, box = hero.querySelector('.qd-hero-in'), kid = box && box.firstElementChild, hh = hero.offsetHeight, r, w, h, v;
    small = root.innerWidth <= 800;            /* the same width at which the stylesheet changes */
    /* Small screens: the film plays in the band above the headline (band: its height as a share of the hero) and
       fades out behind the text, so the canvas only covers that band and the 30% of the hero below it (frac), and
       all its pixels go there. The band is read from the layout (offsetTop), which the scroll effect does not move. */
    frac = 1;
    if (small) { band = kid && hh ? M.min(0.3, M.max(0.08, (box.offsetTop + kid.offsetTop) / hh)) : 0.13; frac = band + 0.3; }
    v = small ? (frac * 100).toFixed(1) + '%' : '';
    if (cv.style.height !== v) cv.style.height = v;
    hero.style.setProperty('--qdb', (band * 100).toFixed(1) + '%');     /* the stylesheet's veil lets go of the band, wherever it ends */
    r = cv.getBoundingClientRect(); w = M.max(1, r.width); h = M.max(1, r.height);
    /* the pixel budget: the capped pixel ratio times 0.8, and never more than about 1.5 MP (0.33 MP on small screens) */
    kpx = M.min(M.min(dpr, small ? 2.5 : 1.5) * 0.8, M.sqrt((small ? 3.3e5 : 1.5e6) / (w * h))) * LEVELS[level][0];
    W = M.max(2, M.round(w * kpx)); H = M.max(2, M.round(h * kpx));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    gl.viewport(0, 0, W, H);
    NR = small ? 5 : 7; NS = small ? 96 : 160; mesh();
    /* the focus. Wide screens: centre-right, and the left third is masked dark for the headline. Small screens: in the
       upper half of the band, to the right, clear of the line of text that closes the band. */
    unit = (small ? w : M.min(h, w * 0.7)) * kpx;
    cx = W * (small ? 0.8 : 0.715); cy = H * (small ? 1 - band * 0.45 / frac : 0.5);
  }
  function draw() {
    if (!gl || !bg || gl.isContextLost()) return;
    var f = film(T), mk = small ? [1 - (band - 0.015) / frac, 1 - (band - 0.07) / frac, 0.24, 1] : [0.34, 0.72, 0, 1], i, n = (NS + 1) * 2;
    gl.disable(gl.BLEND);
    gl.useProgram(bg.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(bg.uC, cx, cy);
    gl.uniform4f(bg.uV, unit, W, H, LEVELS[level][1]);
    gl.uniform4fv(bg.uA, f.A); gl.uniform4fv(bg.uB, f.B); gl.uniform4fv(bg.uS, f.S); gl.uniform4fv(bg.uG, f.G);
    gl.uniform4fv(bg.uR, f.R); gl.uniform4fv(bg.uM, mk); gl.uniform4fv(bg.uE, f.E);
    gl.uniform3fv(bg.uK, NUC);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (f.rw < 0.003) return;
    gl.enable(gl.BLEND);
    gl.useProgram(rb.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, strip); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.uniform2f(rb.uC, cx, cy);
    gl.uniform4f(rb.uV, unit, W, H, f.B[3]);
    gl.uniform4fv(rb.uS, f.RS); gl.uniform4fv(rb.uW, f.RW); gl.uniform4fv(rb.uP, f.RP); gl.uniform4fv(rb.uM, mk);
    gl.uniform4fv(rb.uE, f.E); gl.uniform1f(rb.uZ, geo().k); gl.uniform4fv(rb.uF, f.RF); gl.uniform4fv(rb.uX, f.RX); gl.uniform3f(rb.uQ, f.S[0], f.S[1], f.S[2]);
    for (i = 0; i < NR; i++) gl.drawArrays(gl.TRIANGLE_STRIP, i * n, n);
  }

  /* == running, pausing, slowing down, giving up == */
  function tell(v) {
    if (on === v) return;
    on = v;
    html.classList.toggle('qd-glon', v);
    var ev;
    try { ev = new root.CustomEvent('qd:gl', { detail: { on: v } }); } catch (e) { ev = null; }
    if (ev) d.dispatchEvent(ev);
  }
  function stop() { if (raf) root.cancelAnimationFrame(raf); raf = 0; }
  function giveUp() {                        /* for good: back to the photo, and the context is handed back */
    var x;
    dead = true; stop(); tell(false);
    try { x = gl && gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) { x = null; }
  }
  function frame(now) {
    raf = 0;
    var dt = prev ? now - prev : 0; prev = now;
    if (dt > 0) {
      T = (T + M.min(dt, 250) / 1000) % LOOP;                /* the clock never takes a step longer than a quarter second */
      if (skip > 0) skip--; else { acc += dt; cnt++; }       /* every frame is measured, however slow */
      if (cnt >= 30) {
        ms = acc / cnt; acc = 0; cnt = 0;
        if (ms > 40) {
          fast = calm = 0; slow++;
          if (level < LEVELS.length - 1) { if (slow > 1) { slow = 0; level++; skip = 4; size(); } }
          else if (ms > 66 && slow > 2) { giveUp(); return; }
        } else {
          slow = 0;
          if (++calm >= 120) calm = ups = 0;                 /* a long steady stretch: stepping up is allowed again */
          if (ms < 20 && level > 0 && ups < 2) { if (++fast >= 20) { fast = 0; ups++; level--; skip = 4; size(); } } else fast = 0;
        }
      }
    }
    draw();
    if (can()) raf = root.requestAnimationFrame(frame);
  }
  function can() { return on && !held && seen && !d.hidden && !QD.paused; }
  function sync() {
    if (!can()) stop();
    else if (!raf) { prev = 0; skip = M.max(skip, 2); raf = root.requestAnimationFrame(frame); }   /* prev = 0: the clock resumes where it stopped */
  }
  /* create everything, draw one frame, and only show the canvas if that frame came out without an error */
  function start() {
    if (dead || on) return;
    var ok = false;
    try { ok = build(); } catch (e) { ok = false; }
    if (!ok) { if (!gl || !gl.isContextLost()) giveUp(); return; }
    size();
    try { draw(); } catch (e2) { giveUp(); return; }
    if (gl.isContextLost()) return;
    if (gl.getError() !== gl.NO_ERROR) { giveUp(); return; }
    tell(true); sync();
  }

  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); stop(); bg = rb = null; tell(false); });
  cv.addEventListener('webglcontextrestored', function () { if (!QD.paused) start(); });
  d.addEventListener('qd:motion', function () { held = false; if (!on && !QD.paused) start(); else sync(); });
  d.addEventListener('visibilitychange', sync);
  if (root.IntersectionObserver) new root.IntersectionObserver(function (es) { seen = es[es.length - 1].isIntersecting; sync(); }).observe(hero);
  /* measure again whenever the window or the hero's text changes size (a turn of the phone, another language, a late font) */
  var rt = 0, ro, box0 = hero.querySelector('.qd-hero-in');
  function again() { root.clearTimeout(rt); rt = root.setTimeout(function () { if (!on) return; size(); if (!raf) draw(); }, 140); }
  root.addEventListener('resize', again);
  if (root.ResizeObserver) { ro = new root.ResizeObserver(again); ro.observe(hero); if (box0) ro.observe(box0); }

  root.QWATT_QDGL = {
    seek: function (s) {
      if (!on) start();
      if (!on) return false;
      held = true; stop();
      T = ((+s % LOOP) + LOOP) % LOOP;
      draw();
      return true;
    },
    running: function () { return !!raf; },
    info: function () { return { on: on, dead: dead, level: level, scale: kpx, width: W, height: H, ms: ms, time: T }; }
  };

  /* with reduced motion the page starts paused: nothing is created until the visitor presses play */
  if (!QD.paused) start();
})(typeof window !== 'undefined' ? window : this);
