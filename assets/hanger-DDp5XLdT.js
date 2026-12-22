var N=Object.defineProperty;var E=(e,t,o)=>t in e?N(e,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[t]=o;var h=(e,t,o)=>E(e,typeof t!="symbol"?t+"":t,o);import{G as H,l as _,V as p,B as O,m as Y,n as v,o as $,p as j,q as V,k as X,r as q,s as M,C as G,i as K,S as J,f as z,M as D,t as Q,u as U,T as Z}from"./three-D674XF7l.js";import{g as tt,h as et,i as ot,M as L,j as at,k as st,S as lt,l as nt,C as rt,p as R}from"./index-bftGz4EF.js";const F=new Map;let A=null;function it(e){A=e}function ct(e){let t=F.get(e);return t||(t=new Image,t.onload=()=>A==null?void 0:A(),t.src=e,F.set(e,t)),t.complete&&t.naturalWidth>0?t:null}function pt(e,t,o,a){const s=o/2,l=a/2;switch(e.beginPath(),t){case"Circle":case"Ellipse":e.ellipse(s,l,o/2,a/2,0,0,Math.PI*2);break;case"Rounded":e.roundRect(0,0,o,a,Math.min(o,a)*.22);break;case"Triangle":e.moveTo(s,0),e.lineTo(o,a),e.lineTo(0,a),e.closePath();break;case"Diamond":e.moveTo(s,0),e.lineTo(o,l),e.lineTo(s,a),e.lineTo(0,l),e.closePath();break;case"Pentagon":case"Hexagon":{const n=t==="Pentagon"?5:6;for(let r=0;r<n;r++){const i=r/n*Math.PI*2-Math.PI/2,c=s+Math.cos(i)*s,u=l+Math.sin(i)*l;r===0?e.moveTo(c,u):e.lineTo(c,u)}e.closePath();break}case"Star":{for(let n=0;n<10;n++){const r=n/10*Math.PI*2-Math.PI/2,i=n%2===0?1:.45,c=s+Math.cos(r)*s*i,u=l+Math.sin(r)*l*i;n===0?e.moveTo(c,u):e.lineTo(c,u)}e.closePath();break}case"Heart":{e.moveTo(s,a*.92),e.bezierCurveTo(o*.05,a*.55,o*.02,a*.18,o*.26,a*.08),e.bezierCurveTo(o*.42,a*.02,s,a*.14,s,a*.3),e.bezierCurveTo(s,a*.14,o*.58,a*.02,o*.74,a*.08),e.bezierCurveTo(o*.98,a*.18,o*.95,a*.55,s,a*.92),e.closePath();break}case"Line":e.rect(0,l-Math.max(2,a*.04),o,Math.max(4,a*.08));break;case"Arrow":{e.moveTo(0,l-a*.14),e.lineTo(o*.62,l-a*.14),e.lineTo(o*.62,a*.12),e.lineTo(o,l),e.lineTo(o*.62,a*.88),e.lineTo(o*.62,l+a*.14),e.lineTo(0,l+a*.14),e.closePath();break}default:e.rect(0,0,o,a)}}function ut(e,t,o,a){const s=o.x+t.x/100*o.w,l=o.y+t.y/100*o.h,n=t.w/100*o.w,r=t.h/100*o.h;if(e.save(),e.globalAlpha=Math.max(0,Math.min(1,t.opacity/100)),e.translate(s+n/2,l+r/2),e.rotate(t.rotation*Math.PI/180),e.scale(t.flipH?-1:1,t.flipV?-1:1),e.translate(-n/2,-r/2),t.type==="text")tt(e,t,n,r,(t.fontSize??32)*a);else if(t.type==="image"&&t.src){const i=ct(t.src);i&&et(e,t,i,n,r)}else t.type==="clipart"?ot(e,t.clipartId,n,r,t.fill??"#f4f1ea",t.stroke??"#101010"):t.type==="shape"&&(pt(e,t.shape??"Rectangle",n,r),e.fillStyle=t.fill??"#8fd0a8",e.fill(),t.stroke&&(e.strokeStyle=t.stroke,e.lineWidth=Math.max(2,n*.012),e.stroke()));e.restore()}const ft=`
  if (uStyle > 15.5 && uStyle < 16.5) {
    // Basketball: deep sleeveless armholes + scoop neck.
    if (np.y > 0.42 && adx > bbArmBound(uStyle, np.y)) discard;
    if (vLocalNormal.z > 0.15 && bbScoop(np, 0.145, 0.12, 1.0) < 1.0) discard;
  }
  if (uStyle > 16.5 && uStyle < 17.5 && vLocalNormal.z > 0.15
      && np.y > 0.905 && adx < (np.y - 0.905) * 1.15) discard; // soccer V
  if (uStyle > 18.5 && uStyle < 19.5) {
    // Apron: narrow bib up top flaring to a full skirt; sleeves cut away.
    float hw = np.y > 0.72
      ? mix(0.205, 0.155, smoothstep(0.72, 1.0, np.y))
      : mix(0.29, 0.205, smoothstep(0.55, 0.72, np.y));
    if (adx > hw) discard;
  }
  if (uStyle > 19.5 && uStyle < 20.5) {
    // Tote: rectangular bag body, two flat handle straps rising above it.
    if (adx > 0.275 || np.y < 0.07) discard;
    if (np.y > 0.78 && !(adx > 0.095 && adx < 0.165)) discard;
  }
  if (uStyle > 20.5 && uStyle < 21.5 && np.y < 0.17
      && adx > 0.125 + (np.y / 0.17) * 0.10) discard; // onesie leg openings
`,ht=`
    else if (uStyle > 15.5 && uStyle < 16.5) {
      // Basketball mesh: side panels, ribbed armhole/scoop/hem trim.
      float side = smoothstep(0.232, 0.248, adx) * smoothstep(0.82, 0.74, np.y);
      fabric = mix(fabric, uStyleB, side);
      float bound = bbArmBound(uStyle, np.y);
      float arm = smoothstep(bound - 0.030, bound - 0.020, adx)
        * smoothstep(0.44, 0.54, np.y);
      float sd = bbScoop(np, 0.145, 0.12, 1.0);
      float ring = front * smoothstep(1.15, 1.06, sd) * smoothstep(0.985, 1.005, sd);
      float hem = smoothstep(0.062, 0.052, np.y) * smoothstep(0.30, 0.285, adx);
      fabric = mix(fabric, uStyleA * bbRib(np.x + np.y), max(arm, max(ring, hem)));
      fabric *= 0.95 + 0.07 * step(0.5, fract((np.x * uAspect + np.y) * 85.0));
    } else if (uStyle > 16.5 && uStyle < 17.5) {
      // Soccer: side panels, chest stripe, V collar + cuff trim.
      float side = smoothstep(0.252, 0.266, adx) * smoothstep(0.78, 0.70, np.y);
      float chest = smoothstep(0.790, 0.798, np.y) * smoothstep(0.824, 0.816, np.y)
        * smoothstep(0.30, 0.285, adx);
      fabric = mix(fabric, uStyleB, max(side, chest));
      float cuff = smoothstep(0.422, 0.436, adx) * step(0.5, np.y);
      float vd = adx - (np.y - 0.905) * 1.15;
      float vtrim = front * smoothstep(0.042, 0.028, abs(vd - 0.018)) * step(0.885, np.y);
      float backCollar = smoothstep(-0.22, -0.45, vLocalNormal.z)
        * smoothstep(0.95, 0.968, np.y) * smoothstep(0.145, 0.12, adx);
      fabric = mix(fabric, uStyleA * bbRib(np.x), max(cuff, max(vtrim, backCollar)));
    } else if (uStyle > 17.5 && uStyle < 18.5) {
      // Cycling: side panels, sleeve bands, collar, zip tape, hem gripper.
      float side = smoothstep(0.255, 0.268, adx) * smoothstep(0.80, 0.72, np.y);
      float band = smoothstep(0.418, 0.432, adx) * step(0.5, np.y);
      fabric = mix(fabric, uStyleB, max(side, band));
      float collar = smoothstep(0.938, 0.955, np.y) * smoothstep(0.14, 0.118, adx);
      float tape = front * smoothstep(0.023, 0.019, adx)
        * step(0.07, np.y) * step(np.y, 0.968);
      float hem = smoothstep(0.058, 0.048, np.y) * smoothstep(0.30, 0.285, adx);
      fabric = mix(fabric, uStyleA, max(collar, max(tape, hem)));
      float back = smoothstep(-0.22, -0.45, vLocalNormal.z);
      float pockets = back * smoothstep(0.245, 0.232, adx)
        * smoothstep(0.155, 0.168, np.y) * smoothstep(0.338, 0.326, np.y);
      fabric = mix(fabric, fabric * 0.92, pockets);
    } else if (uStyle > 18.5 && uStyle < 19.5) {
      // Apron: neck straps, waistband, divided waist pocket, hem band.
      float strap = smoothstep(0.112, 0.122, adx) * smoothstep(0.158, 0.148, adx)
        * step(0.70, np.y);
      float waist = smoothstep(0.672, 0.682, np.y) * smoothstep(0.724, 0.714, np.y);
      float hem = smoothstep(0.052, 0.042, np.y);
      fabric = mix(fabric, uStyleA, max(strap, max(waist, hem)));
      float pocket = front * smoothstep(0.175, 0.164, adx)
        * smoothstep(0.235, 0.248, np.y) * smoothstep(0.448, 0.436, np.y);
      fabric = mix(fabric, fabric * 0.93, pocket);
      float pband = pocket * smoothstep(0.402, 0.412, np.y);
      fabric = mix(fabric, uStyleB, pband);
    } else if (uStyle > 19.5 && uStyle < 20.5) {
      // Tote: handles + top band, bottom panel, side gussets.
      float gusset = smoothstep(0.242, 0.256, adx) * step(np.y, 0.78);
      float bottom = smoothstep(0.175, 0.162, np.y);
      fabric = mix(fabric, uStyleB, max(gusset, bottom));
      float handles = step(0.78, np.y);
      float top = smoothstep(0.712, 0.724, np.y) * step(np.y, 0.782);
      fabric = mix(fabric, uStyleA, max(handles, top));
    } else if (uStyle > 20.5 && uStyle < 21.5) {
      // Onesie: contrast trim on collar, cuffs and leg openings.
      float collar = smoothstep(0.938, 0.958, np.y) * smoothstep(0.152, 0.124, adx);
      float cuff = smoothstep(0.420, 0.434, adx) * step(0.5, np.y);
      float legEdge = 0.125 + (np.y / 0.17) * 0.10;
      float leg = step(np.y, 0.205) * smoothstep(0.038, 0.026, abs(adx - legEdge + 0.018));
      float hem = smoothstep(0.045, 0.036, np.y) * smoothstep(0.14, 0.125, adx);
      fabric = mix(fabric, uStyleA * bbRib(np.x + np.y),
        max(collar, max(cuff, max(leg, hem))));
    } else if (uStyle > 21.5 && uStyle < 22.5) {
      // Camo: FBM woodland blobs in three colours over the base tone.
      float scale = mix(9.0, 3.5, clamp((uStyleWidth - 1.0) / 9.0, 0.0, 1.0));
      float n = bbFbm(vec2(np.x * uAspect, np.y) * scale + 4.7);
      float n2 = bbFbm(vec2(np.x * uAspect, np.y) * scale * 1.9 + 11.3);
      vec3 camo = mix(uStyleA, uStyleB, smoothstep(0.42, 0.50, n));
      camo = mix(camo, uStyleC, smoothstep(0.58, 0.66, n2));
      camo = mix(camo, fabric, smoothstep(0.30, 0.22, n) * 0.85);
      fabric = camo * (0.92 + 0.16 * bbNoise(np * 60.0));
    } else if (uStyle > 22.5 && uStyle < 23.5) {
      // Plaid flannel: woven-look checks + thin pinstripes.
      float freq = mix(26.0, 9.0, clamp((uStyleWidth - 1.0) / 9.0, 0.0, 1.0));
      float vx = abs(fract(np.x * uAspect * freq) - 0.5);
      float vy = abs(fract(np.y * freq) - 0.5);
      float bandX = smoothstep(0.32, 0.20, vx);
      float bandY = smoothstep(0.32, 0.20, vy);
      fabric = mix(fabric, uStyleA, bandX * 0.55);
      fabric = mix(fabric, uStyleB, bandY * 0.55);
      fabric = mix(fabric, mix(uStyleA, uStyleB, 0.5), bandX * bandY * 0.5);
      float pin = max(smoothstep(0.035, 0.018, abs(vx - 0.5)),
                      smoothstep(0.035, 0.018, abs(vy - 0.5)));
      fabric = mix(fabric, uStyleC, pin * 0.8);
      fabric *= 0.96 + 0.07 * bbNoise(np * 70.0);
    } else if (uStyle > 23.5 && uStyle < 24.5) {
      // Varsity: contrast sleeves (long-sleeve mesh), striped rib bands.
      float sleeves = smoothstep(0.282, 0.298, adx);
      fabric = mix(fabric, uStyleA, sleeves);
      float collar = smoothstep(0.928, 0.946, np.y) * smoothstep(0.15, 0.124, adx);
      float hem = smoothstep(0.095, 0.084, np.y) * smoothstep(0.278, 0.262, adx);
      float cuff = smoothstep(0.398, 0.418, adx) * smoothstep(0.178, 0.162, np.y);
      float rib = max(collar, max(hem, cuff));
      fabric = mix(fabric, uStyleB * bbRib(np.x), rib);
      float placket = front * smoothstep(0.026, 0.022, adx)
        * step(0.09, np.y) * step(np.y, 0.94);
      fabric = mix(fabric, fabric * 0.90, placket);
    } else if (uStyle > 24.5 && uStyle < 25.5) {
      // Dip-dye: ombre rising from the hem, wavy hand-dipped edge.
      float h = mix(0.16, 0.64, clamp((uStyleWidth - 1.0) / 9.0, 0.0, 1.0));
      float edge = h + (bbFbm(np * vec2(6.0, 3.0) + 2.2) - 0.5) * 0.11;
      float k = smoothstep(edge + 0.17, edge - 0.04, np.y);
      vec3 dye = uStyleA * (0.88 + 0.24 * bbFbm(np * 10.0 + 6.1));
      fabric = mix(fabric, dye, k);
      float speck = smoothstep(0.05, 0.0, abs(np.y - edge))
        * step(0.72, bbNoise(np * 90.0));
      fabric = mix(fabric, uStyleA, speck * 0.7);
    } else if (uStyle > 25.5) {
      // All-over print: repeating motif grid, edge to edge.
      float freq = mix(16.0, 6.0, clamp((uStyleWidth - 1.0) / 9.0, 0.0, 1.0));
      vec2 p = vec2(np.x * uAspect, np.y) * freq;
      vec2 cell = fract(p) - 0.5;
      float ring = smoothstep(0.34, 0.28, length(cell))
        * smoothstep(0.16, 0.21, length(cell));
      vec2 cell2 = fract(p + 0.5) - 0.5;
      float diamond = smoothstep(0.20, 0.15, abs(cell2.x) + abs(cell2.y));
      float dotC = smoothstep(0.09, 0.06, length(cell));
      fabric = mix(fabric, uStyleA, ring * 0.92);
      fabric = mix(fabric, uStyleB, max(diamond * 0.85, dotC));
    }
`,mt=`
    else if (uStyle > 15.5 && uStyle < 17.5) {
      // Basketball / soccer: stitch row inside the trim.
      float bound = bbArmBound(uStyle, np.y);
      float row = uStyle < 16.5
        ? smoothstep(0.005, 0.0025, abs(adx - bound + 0.040)) * step(0.50, np.y)
        : front * smoothstep(0.005, 0.0025,
            abs(adx - (np.y - 0.905) * 1.15 - 0.048)) * step(0.89, np.y);
      col = mix(col, thread, row * bbDash(np.y) * 0.85);
    } else if (uStyle > 17.5 && uStyle < 18.5) {
      // Cycling: zip teeth + pull, back-pocket dividers + top stitch.
      vec3 metal = vec3(0.62, 0.64, 0.66) * (0.5 + 0.6 * lum);
      float teeth = front * smoothstep(0.0085, 0.0065, adx)
        * step(0.08, np.y) * step(np.y, 0.958);
      col = mix(col, metal * (step(0.5, fract(np.y * 175.0)) > 0.5 ? 1.0 : 0.5), teeth);
      float pull = front * step(adx, 0.011) * step(0.872, np.y) * step(np.y, 0.914);
      col = mix(col, metal * 1.05, pull);
      float back = smoothstep(-0.22, -0.45, vLocalNormal.z);
      float div = back * (smoothstep(0.004, 0.002, abs(adx - 0.082))
        + smoothstep(0.004, 0.002, abs(np.y - 0.332)) * step(adx, 0.24))
        * step(0.16, np.y) * step(np.y, 0.34);
      col = mix(col, thread, clamp(div, 0.0, 1.0) * bbDash(np.x + np.y) * 0.85);
    } else if (uStyle > 18.5 && uStyle < 19.5) {
      // Apron: pocket border + centre divider stitching, strap rows.
      float border = front * (smoothstep(0.004, 0.002, abs(np.y - 0.252))
          * step(adx, 0.17)
        + smoothstep(0.004, 0.002, abs(adx - 0.158))
          * step(0.24, np.y) * step(np.y, 0.44)
        + smoothstep(0.004, 0.002, adx) * step(0.24, np.y) * step(np.y, 0.44));
      col = mix(col, thread, clamp(border, 0.0, 1.0) * bbDash(np.x + np.y) * 0.9);
      float strapRow = smoothstep(0.004, 0.002, abs(adx - 0.135))
        * step(0.72, np.y);
      col = mix(col, thread, strapRow * bbDash(np.y) * 0.8);
    } else if (uStyle > 19.5 && uStyle < 20.5) {
      // Tote: handle stitch boxes (X-box) + top-band stitch rows.
      float box = front * step(0.095, adx) * step(adx, 0.165)
        * step(0.60, np.y) * step(np.y, 0.72);
      float diag = smoothstep(0.006, 0.003,
        abs((adx - 0.13) * 1.7 - (np.y - 0.66)))
        + smoothstep(0.006, 0.003, abs((adx - 0.13) * 1.7 + (np.y - 0.66)));
      float frame = smoothstep(0.004, 0.002, abs(adx - 0.104))
        + smoothstep(0.004, 0.002, abs(adx - 0.156))
        + smoothstep(0.004, 0.002, abs(np.y - 0.608))
        + smoothstep(0.004, 0.002, abs(np.y - 0.712));
      col = mix(col, thread,
        box * clamp(diag + frame, 0.0, 1.0) * bbDash(np.x + np.y) * 0.9);
      float topRow = smoothstep(0.004, 0.002, abs(np.y - 0.700))
        * step(adx, 0.27);
      col = mix(col, thread, topRow * bbDash(np.x) * 0.85);
    } else if (uStyle > 20.5 && uStyle < 21.5) {
      // Onesie: three snap buttons along the bottom placket (front).
      for (int i = 0; i < 3; i++) {
        float cx = (float(i) - 1.0) * 0.062;
        float d = length(vec2((dx - cx) * uAspect, np.y - 0.052));
        float snap = front * smoothstep(0.0145, 0.012, d);
        vec3 snapCol = vec3(0.78, 0.80, 0.82) * (0.5 + 0.6 * lum);
        snapCol *= 0.6 + 0.4 * smoothstep(0.003, 0.006, d);
        col = mix(col, snapCol, snap);
      }
      float env = front * smoothstep(0.005, 0.0025,
        abs(np.y - 0.93 + adx * 0.35)) * step(adx, 0.16) * step(0.86, np.y);
      col = mix(col, thread, env * bbDash(np.x) * 0.8);
    } else if (uStyle > 23.5 && uStyle < 24.5) {
      // Varsity: white stripes on rib bands + snap buttons down the front.
      float hemStripe = smoothstep(0.006, 0.003, abs(np.y - 0.045))
        * step(adx, 0.275);
      float cuffStripe = smoothstep(0.006, 0.003, abs(np.y - 0.115))
        * step(0.40, adx);
      float collarStripe = smoothstep(0.006, 0.003, abs(np.y - 0.952))
        * step(adx, 0.145);
      col = mix(col, vec3(0.92) * (0.55 + 0.55 * lum),
        clamp(hemStripe + cuffStripe + collarStripe, 0.0, 1.0) * 0.9);
      for (int i = 0; i < 6; i++) {
        float cy = 0.86 - float(i) * 0.135;
        float d = length(vec2(dx * uAspect, np.y - cy));
        float snap = front * smoothstep(0.0155, 0.013, d);
        vec3 snapCol = uStyleC * (0.5 + 0.65 * lum);
        snapCol += smoothstep(0.006, 0.0,
          length(vec2(dx * uAspect + 0.004, np.y - cy - 0.005))) * 0.3;
        col = mix(col, snapCol, snap);
      }
    }
`,W=`
  /** Armhole boundary |dx| vs height for the sleeveless styles. */
  float bbArmBound(float style, float y) {
    if (style < 7.5) // tank: strap outer 0.205, underarm at y 0.60
      return mix(0.295, 0.205, pow(smoothstep(0.60, 0.97, y), 0.65));
    if (style < 8.5) // muscle: wider strap, dropped underarm at y 0.48
      return mix(0.305, 0.245, pow(smoothstep(0.48, 0.97, y), 0.8));
    if (style > 15.5 && style < 16.5) // basketball: deep armhole
      return mix(0.30, 0.212, pow(smoothstep(0.50, 0.97, y), 0.7));
    // sleeveless hoodie: body side 0.318 curving to the shoulder strap
    return 0.318 - 0.080 * smoothstep(0.74, 0.96, y);
  }
  /** Elliptical scoop-neck field: < 1 is inside the opening. */
  float bbScoop(vec2 np, float rx, float ry, float cy) {
    return length(vec2((np.x - 0.5) / rx, (np.y - cy) / ry));
  }
  /** Fine rib-knit shading for trim / collar / cuff / hem bands. */
  float bbRib(float t) { return 0.90 + 0.10 * sin(t * 430.0); }
`,I=`
  // Muscle clips at every height: the oversized mesh's dropped sleeves
  // reach below the underarm line and would leave fins at the sides.
  if ((uStyle > 6.5 && uStyle < 7.5 && np.y > 0.44)
      || (uStyle > 7.5 && uStyle < 8.5)
      || (uStyle > 12.5 && uStyle < 13.5)) {
    if (adx > bbArmBound(uStyle, np.y)) discard; // sleeveless armhole
  }
  if (uStyle > 6.5 && uStyle < 7.5 && vLocalNormal.z > 0.15
      && bbScoop(np, 0.135, 0.115, 1.01) < 1.0) discard; // tank scoop
  if (uStyle > 10.5 && uStyle < 11.5 && vLocalNormal.z > 0.15
      && bbScoop(np, 0.125, 0.085, 1.005) < 1.0) discard; // fitted scoop
  if (uStyle > 8.5 && uStyle < 9.5
      && np.y < 0.295 + 0.025 * pow(min(adx / 0.29, 1.0), 2.0)) discard; // crop hem
  if (uStyle > 9.5 && uStyle < 10.5
      && np.y < 0.012 + 0.085 * pow(min(adx / 0.29, 1.0), 2.0)) discard; // longline curve
  ${ft}
`,dt=`
  varying vec3 vLocalPos;
  varying vec3 vLocalNormal;
  uniform vec3 uFabricA;
  uniform vec3 uFabricB;
  uniform float uGradMode;
  uniform vec2 uGradDir;
  uniform float uGradPos;
  uniform float uGradSoft;
  uniform float uWash;
  uniform float uStripe;
  uniform vec3 uBoundsMin;
  uniform vec3 uBoundsMax;
  uniform vec4 uPrintFront;
  uniform vec4 uPrintBack;
  uniform vec4 uPrintLeft;
  uniform vec4 uPrintRight;
  uniform sampler2D uArtFront;
  uniform sampler2D uArtBack;
  uniform sampler2D uArtLeft;
  uniform sampler2D uArtRight;
  uniform vec3 uStitch;
  uniform float uStitchOn;
  uniform float uFinish;
  uniform float uStyle;
  uniform vec3 uStyleA;
  uniform vec3 uStyleB;
  uniform vec3 uStyleC;
  uniform float uStyleWidth;
  uniform float uStyleContrast;
  uniform float uAspect;

  float bbHash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float bbNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(bbHash(i), bbHash(i + vec2(1, 0)), f.x),
               mix(bbHash(i + vec2(0, 1)), bbHash(i + vec2(1, 1)), f.x), f.y);
  }
  float bbFbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 4; i++) {
      v += a * bbNoise(p);
      p = p * 2.13 + vec2(17.3, 9.1);
      a *= 0.5;
    }
    return v;
  }
  vec4 bbArt(sampler2D tex, vec4 rect, float mirror) {
    vec2 uv = vec2(
      (vLocalPos.x - (rect.x - rect.z * 0.5)) / rect.z,
      (vLocalPos.y - (rect.y - rect.w * 0.5)) / rect.w);
    if (mirror > 0.5) uv.x = 1.0 - uv.x;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
    return texture2D(tex, uv);
  }
  vec4 bbArtShift(sampler2D tex, vec4 rect, float mirror, vec2 shift) {
    vec2 uv = vec2(
      (vLocalPos.x - (rect.x - rect.z * 0.5)) / rect.z,
      (vLocalPos.y - (rect.y - rect.w * 0.5)) / rect.w) + shift;
    if (mirror > 0.5) uv.x = 1.0 - uv.x;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return vec4(0.0);
    return texture2D(tex, uv);
  }
  /** Dashed stitch mask along a 1-D coordinate. */
  float bbDash(float t) {
    return step(0.42, fract(t * 95.0));
  }
  /** Pocket signed-distance-ish field (front, wearer's left chest). */
  float bbPocketDist(vec2 np) {
    float halfW = 0.06 * clamp((np.y - 0.635) / 0.05, 0.0, 1.0);
    return min(halfW - abs(np.x - 0.625), min(0.795 - np.y, np.y - 0.635));
  }
  ${W}
`,yt=`
  {
    float lum = dot(diffuseColor.rgb, vec3(0.3333));
    vec2 np = (vLocalPos.xy - uBoundsMin.xy) / (uBoundsMax.xy - uBoundsMin.xy);
    float dx = np.x - 0.5;
    float adx = abs(dx);
    float front = step(0.22, vLocalNormal.z);
    ${I}
    vec3 fabric = uFabricA;
    if (uGradMode > 0.5) {
      float t = dot(np, uGradDir);
      float soft = max(uGradSoft, 0.02);
      float k = smoothstep(uGradPos - soft * 0.5, uGradPos + soft * 0.5, t);
      fabric = mix(uFabricB, uFabricA, k);
    }
    // ---- B13 style regions: base colour (cloth shading applied below) ----
    if (uStyle > 0.5 && uStyle < 1.5) {
      // Raglan: diagonal seam neck -> underarm; sleeves + collar contrast.
      float seamX = 0.115 + max(0.96 - np.y, 0.0) * 0.46;
      float sleeve = smoothstep(seamX - 0.004, seamX + 0.004, adx);
      sleeve = max(sleeve, smoothstep(0.30, 0.325, adx));
      float collar = smoothstep(0.94, 0.965, np.y) * smoothstep(0.14, 0.115, adx);
      fabric = mix(fabric, uStyleA, max(sleeve, collar));
    } else if (uStyle > 1.5 && uStyle < 2.5) {
      // Henley: front placket strip, a shade darker than the body.
      float strip = front * smoothstep(0.030, 0.026, adx)
        * smoothstep(0.725, 0.745, np.y) * smoothstep(0.975, 0.955, np.y);
      fabric = mix(fabric, fabric * 0.90, strip);
    } else if (uStyle > 2.5 && uStyle < 3.5) {
      // Pocket tee: chest pocket, same cloth or contrast colour.
      float inside = front * smoothstep(-0.002, 0.002, bbPocketDist(np));
      vec3 pocketCol = uStyleContrast > 0.5 ? uStyleA : fabric * 0.93;
      fabric = mix(fabric, pocketCol, inside);
    } else if (uStyle > 3.5 && uStyle < 4.5) {
      // Striped tee: yarn-dyed horizontal bands, solid collar rib.
      float freq = mix(17.0, 4.5, clamp((uStyleWidth - 1.0) / 9.0, 0.0, 1.0));
      float phase = fract(np.y * freq + 0.25);
      float band = smoothstep(0.015, 0.05, phase) * smoothstep(0.52, 0.465, phase);
      float heather = 0.93 + 0.14 * bbNoise(vLocalPos.xy * 55.0);
      fabric = mix(fabric, uStyleA * heather, band);
      float collar = smoothstep(0.95, 0.97, np.y) * smoothstep(0.14, 0.115, adx);
      fabric = mix(fabric, uFabricA, collar);
    } else if (uStyle > 4.5 && uStyle < 5.5) {
      // Color-block: contrast yoke + sleeves, contrast bottom panel.
      float yokeY = 0.90 - 0.55 * adx;
      float top = smoothstep(yokeY - 0.004, yokeY + 0.004, np.y);
      top = max(top, smoothstep(0.30, 0.325, adx) * step(0.50, np.y));
      float bot = smoothstep(0.305, 0.295, np.y - 0.18 * adx * adx);
      fabric = mix(fabric, uStyleB, bot);
      fabric = mix(fabric, uStyleA, top);
    } else if (uStyle > 5.5 && uStyle < 6.5) {
      // Tie-dye: warped spiral of the colourway with pale resist gaps.
      vec2 c = vec2(dx * uAspect, np.y - 0.60);
      float r = length(c);
      float ang = atan(c.y, c.x) / 6.28318;
      float warp = bbFbm(np * 6.0 + uStyleWidth * 1.7);
      float swirl = ang + r * (1.6 + uStyleWidth * 0.38) + warp * 0.6;
      float band = fract(swirl * 3.0);
      vec3 dye = mix(uStyleA, uStyleB, smoothstep(0.0, 0.38, band));
      dye = mix(dye, uStyleC, smoothstep(0.38, 0.72, band));
      dye = mix(dye, vec3(0.96, 0.95, 0.92), smoothstep(0.84, 0.97, band) * 0.85);
      dye *= 0.86 + 0.28 * bbFbm(np * 9.0 + 3.7);
      fabric = dye;
    } else if ((uStyle > 6.5 && uStyle < 8.5)
        || (uStyle > 12.5 && uStyle < 13.5)) {
      // Tank / muscle / sleeveless hoodie: ribbed armhole trim band that
      // hugs the clipped edge, so the opening reads as bound cloth.
      float bound = bbArmBound(uStyle, np.y);
      float under = uStyle < 7.5 ? 0.60 : (uStyle < 8.5 ? 0.48 : 0.55);
      float band = smoothstep(bound - 0.028, bound - 0.019, adx)
        * smoothstep(under - 0.06, under + 0.02, np.y);
      fabric = mix(fabric, uStyleA * bbRib(np.y), band);
      if (uStyle < 7.5) {
        // Scoop-neck trim ring (front) + back collar band.
        float sd = bbScoop(np, 0.135, 0.115, 1.01);
        float ring = front * smoothstep(1.16, 1.07, sd)
          * smoothstep(0.985, 1.005, sd);
        float backCollar = smoothstep(-0.22, -0.45, vLocalNormal.z)
          * smoothstep(0.945, 0.965, np.y) * smoothstep(0.15, 0.12, adx);
        fabric = mix(fabric, uStyleA * bbRib(np.x), max(ring, backCollar));
      }
      if (uStyle > 12.5) {
        // Kangaroo pocket panel (front), a shade darker than the body.
        float kpHalf = mix(0.138, 0.102, clamp((np.y - 0.125) / 0.21, 0.0, 1.0));
        float kp = front * smoothstep(kpHalf + 0.004, kpHalf - 0.004, adx)
          * smoothstep(0.118, 0.132, np.y) * smoothstep(0.345, 0.332, np.y);
        fabric = mix(fabric, fabric * 0.93, kp);
      }
    } else if (uStyle > 8.5 && uStyle < 9.5) {
      // Crop top: ribbed hem band above the clipped hem + cuff trim.
      float band = smoothstep(0.358, 0.348, np.y) * smoothstep(0.315, 0.30, adx);
      float cuff = smoothstep(0.435, 0.448, adx) * step(0.5, np.y);
      fabric = mix(fabric, uStyleA * bbRib(np.x), max(band, cuff));
    } else if (uStyle > 9.5 && uStyle < 10.5) {
      // Longline: trim band following the curved hem.
      float d = np.y - (0.012 + 0.085 * pow(min(adx / 0.29, 1.0), 2.0));
      float band = smoothstep(0.048, 0.038, d) * smoothstep(0.315, 0.30, adx);
      fabric = mix(fabric, uStyleA * bbRib(np.x), band);
    } else if (uStyle > 10.5 && uStyle < 11.5) {
      // Women's fitted: scoop trim ring + thin cuff band.
      float sd = bbScoop(np, 0.125, 0.085, 1.005);
      float ring = front * smoothstep(1.15, 1.06, sd)
        * smoothstep(0.985, 1.005, sd);
      float cuff = smoothstep(0.448, 0.458, adx) * step(0.5, np.y);
      fabric = mix(fabric, uStyleA * bbRib(np.x), max(ring, cuff));
    } else if (uStyle > 11.5 && uStyle < 12.5) {
      // Kids tee: playful contrast trim on collar, cuffs and hem.
      float collar = smoothstep(0.94, 0.962, np.y) * smoothstep(0.155, 0.125, adx);
      float cuff = smoothstep(0.425, 0.44, adx) * step(0.5, np.y);
      float hem = smoothstep(0.062, 0.052, np.y) * smoothstep(0.315, 0.30, adx);
      fabric = mix(fabric, uStyleA * bbRib(np.x + np.y),
        max(collar, max(cuff, hem)));
    } else if (uStyle > 13.5 && uStyle < 14.5) {
      // Crewneck sweatshirt: ribbed collar / cuffs / hem (long-sleeve mesh
      // body |dx| <= 0.27, cuffs at the sleeve ends |dx| > 0.40).
      vec3 rib = (uStyleContrast > 0.5 ? uStyleA : fabric * 0.90) * bbRib(np.x);
      float collar = smoothstep(0.932, 0.95, np.y) * smoothstep(0.148, 0.122, adx);
      float hem = smoothstep(0.092, 0.082, np.y) * smoothstep(0.275, 0.26, adx);
      float cuff = smoothstep(0.40, 0.42, adx) * smoothstep(0.175, 0.16, np.y);
      fabric = mix(fabric, rib, max(collar, max(hem, cuff)));
      // V-stitch insert under the collar (front).
      float vIn = front * smoothstep(0.0, 0.012, (0.958 - np.y) * 0.55 - adx)
        * step(0.888, np.y) * step(np.y, 0.958);
      fabric = mix(fabric, fabric * 0.87, vIn);
    } else if (uStyle > 14.5 && uStyle < 15.5) {
      // Quarter-zip: stand collar + ribbed hem/cuffs + zip tape (front).
      vec3 rib = fabric * 0.92 * bbRib(np.x);
      float collar = smoothstep(0.922, 0.94, np.y) * smoothstep(0.138, 0.115, adx);
      float hem = smoothstep(0.075, 0.066, np.y) * smoothstep(0.275, 0.26, adx);
      float cuff = smoothstep(0.405, 0.425, adx) * smoothstep(0.16, 0.145, np.y);
      fabric = mix(fabric, rib, max(collar, max(hem, cuff)));
      float tape = front * smoothstep(0.024, 0.020, adx)
        * step(0.692, np.y) * step(np.y, 0.968);
      fabric = mix(fabric, uStyleA, tape);
    }
    ${ht}
    // White base texture luminance = baked cloth shading / fold AO.
    vec3 col = fabric * (0.14 + 0.36 * lum);
    // Wash effects, in object space so they wrap the garment naturally.
    if (uWash > 0.5) {
      float n = bbFbm(vLocalPos.xy * 5.0 + vLocalPos.z * 3.0);
      float n2 = bbFbm(vLocalPos.xy * 26.0);
      if (uWash < 1.5) {           // Stone
        col = mix(col, col * 1.28 + 0.04, smoothstep(0.48, 0.88, n) * 0.36);
        col *= 0.94 + 0.12 * n2;
      } else if (uWash < 2.5) {    // Acid
        col = mix(col, col * 1.45 + 0.06, smoothstep(0.42, 0.85, n) * 0.42);
        col *= 0.9 + 0.2 * n2;
      } else if (uWash < 3.5) {    // Sun faded
        col = mix(col, col * 1.3 + vec3(0.06, 0.055, 0.04), np.y * 0.55);
      } else {                     // Vintage
        col = col * vec3(1.08, 0.99, 0.84) * (0.92 + 0.14 * n);
      }
    }
    // Jersey side stripes.
    if (uStripe > 0.5) {
      float band = smoothstep(0.035, 0.02, abs(abs(np.x - 0.5) - 0.30));
      col = mix(col, col * 1.8 + 0.12, band * 0.8);
    }
    // ---- B13 style details over the shaded cloth ----
    vec3 thread = uStitchOn > 0.5 ? uStitch * (0.55 + 0.55 * lum) : col * 0.55;
    if (uStyle > 0.5 && uStyle < 1.5) {
      float seamX = 0.115 + max(0.96 - np.y, 0.0) * 0.46;
      float rows = smoothstep(0.005, 0.0025, abs(adx - seamX - 0.010))
        + smoothstep(0.005, 0.0025, abs(adx - seamX + 0.010));
      col = mix(col, thread, clamp(rows, 0.0, 1.0) * bbDash(np.y) * step(0.52, np.y) * 0.85);
    } else if (uStyle > 1.5 && uStyle < 2.5) {
      // Placket edge stitching + scoop shadow + four buttons.
      float edge = front * smoothstep(0.004, 0.002, abs(adx - 0.022))
        * step(0.735, np.y) * step(np.y, 0.96);
      col = mix(col, thread, edge * bbDash(np.y) * 0.9);
      float scoop = front * smoothstep(0.11, 0.05, adx)
        * smoothstep(0.012, 0.0, abs(np.y - 0.952));
      col *= 1.0 - scoop * 0.35;
      for (int i = 0; i < 4; i++) {
        float cy = 0.905 - float(i) * 0.048;
        vec2 bp = vec2(dx * uAspect, np.y - cy);
        float d = length(bp);
        float btn = front * smoothstep(0.0150, 0.0128, d);
        vec3 btnCol = uStyleA * (0.45 + 0.65 * lum);
        btnCol += smoothstep(0.006, 0.0, length(bp - vec2(-0.004, 0.005))) * 0.35;
        btnCol *= 0.55 + 0.45 * smoothstep(0.0035, 0.006, d);
        col = mix(col, btnCol, btn);
      }
    } else if (uStyle > 2.5 && uStyle < 3.5) {
      float pd = bbPocketDist(np);
      float inside = front * smoothstep(-0.002, 0.002, pd);
      float shadow = front * smoothstep(-0.010, 0.0, bbPocketDist(np + vec2(-0.007, 0.009)))
        * (1.0 - inside);
      col *= 1.0 - shadow * 0.48;
      float border = front * smoothstep(0.0045, 0.002, abs(pd - 0.010));
      col = mix(col, thread, border * bbDash(np.x + np.y) * 0.9);
      float hem = inside * smoothstep(0.762, 0.768, np.y);
      col *= 1.0 - hem * 0.10;
      float hemRows = inside * (smoothstep(0.004, 0.002, abs(np.y - 0.772))
        + smoothstep(0.004, 0.002, abs(np.y - 0.785)));
      col = mix(col, thread, clamp(hemRows, 0.0, 1.0) * bbDash(np.x) * 0.9);
      col *= 1.0 - inside * smoothstep(0.006, 0.0, abs(np.y - 0.792)) * 0.30;
    } else if (uStyle > 4.5 && uStyle < 5.5) {
      float yokeY = 0.90 - 0.55 * adx;
      float rows = smoothstep(0.005, 0.0025, abs(np.y - yokeY - 0.012))
        + smoothstep(0.005, 0.0025, abs(np.y - 0.30 + 0.18 * adx * adx - 0.012));
      col = mix(col, thread, clamp(rows, 0.0, 1.0) * bbDash(np.x) * 0.85);
    } else if ((uStyle > 6.5 && uStyle < 8.5)
        || (uStyle > 12.5 && uStyle < 13.5)) {
      // Stitch row just inside the armhole trim.
      float bound = bbArmBound(uStyle, np.y);
      float under = uStyle < 7.5 ? 0.60 : (uStyle < 8.5 ? 0.48 : 0.55);
      float row = smoothstep(0.005, 0.0025, abs(adx - bound + 0.036))
        * step(under - 0.02, np.y);
      col = mix(col, thread, row * bbDash(np.y) * 0.85);
      if (uStyle < 7.5) {
        float sd = bbScoop(np, 0.135, 0.115, 1.01);
        float ringRow = front * smoothstep(0.045, 0.02, abs(sd - 1.10));
        col = mix(col, thread, ringRow * bbDash(np.x + np.y) * 0.8);
      }
      if (uStyle > 12.5) {
        // Kangaroo pocket: opening shadows, stitched border, drawstrings.
        float kpHalf = mix(0.138, 0.102, clamp((np.y - 0.125) / 0.21, 0.0, 1.0));
        float xo = 0.138 - (np.y - 0.235) * 0.36;
        float opening = front * smoothstep(0.016, 0.006, abs(adx - xo))
          * step(0.23, np.y) * step(np.y, 0.34);
        col *= 1.0 - opening * 0.42;
        float border = front * (smoothstep(0.004, 0.002, abs(np.y - 0.142))
          * step(adx, kpHalf)
          + smoothstep(0.004, 0.002, abs(adx - kpHalf + 0.013))
            * step(0.135, np.y) * step(np.y, 0.24));
        col = mix(col, thread, clamp(border, 0.0, 1.0) * bbDash(np.x + np.y) * 0.85);
        float cord = front * smoothstep(0.006, 0.0035, abs(adx - 0.040))
          * step(0.705, np.y) * step(np.y, 0.878);
        col = mix(col, vec3(0.07), cord * 0.85);
        float cordHi = front * smoothstep(0.003, 0.0015, abs(adx - 0.0355))
          * step(0.705, np.y) * step(np.y, 0.878);
        col += cordHi * 0.10;
        float aglet = front * smoothstep(0.0095, 0.007,
          length(vec2((adx - 0.040) * uAspect, np.y - 0.694)));
        col = mix(col, vec3(0.55, 0.57, 0.59) * (0.5 + 0.6 * lum), aglet);
      }
    } else if (uStyle > 8.5 && uStyle < 12.5) {
      // Crop / longline / fitted / kids: stitch row above the hem band.
      float rowY = uStyle < 9.5 ? 0.368
        : (uStyle < 10.5 ? 0.012 + 0.085 * pow(min(adx / 0.29, 1.0), 2.0) + 0.058
        : 0.072);
      float row = smoothstep(0.005, 0.0025, abs(np.y - rowY))
        * smoothstep(0.315, 0.30, adx);
      col = mix(col, thread, row * bbDash(np.x) * 0.85);
      if (uStyle > 10.5 && uStyle < 11.5) {
        float sd = bbScoop(np, 0.125, 0.085, 1.005);
        float ringRow = front * smoothstep(0.045, 0.02, abs(sd - 1.09));
        col = mix(col, thread, ringRow * bbDash(np.x + np.y) * 0.8);
      }
    } else if (uStyle > 13.5 && uStyle < 14.5) {
      // Sweatshirt stitch rows at hem / cuff / collar rib edges.
      float rows = smoothstep(0.004, 0.002, abs(np.y - 0.100))
          * smoothstep(0.275, 0.26, adx)
        + smoothstep(0.004, 0.002, abs(np.y - 0.183)) * step(0.40, adx)
        + smoothstep(0.004, 0.002, abs(np.y - 0.926)) * smoothstep(0.15, 0.13, adx);
      col = mix(col, thread, clamp(rows, 0.0, 1.0) * bbDash(np.x) * 0.85);
    } else if (uStyle > 14.5 && uStyle < 15.5) {
      // Quarter-zip: metal teeth, centre gap, pull tab, tape stitching.
      vec3 metal = vec3(0.62, 0.64, 0.66) * (0.5 + 0.6 * lum);
      float teethZone = front * smoothstep(0.0085, 0.0065, adx)
        * step(0.70, np.y) * step(np.y, 0.962);
      float tooth = step(0.5, fract(np.y * 175.0));
      col = mix(col, metal * (tooth > 0.5 ? 1.0 : 0.5), teethZone);
      float gap = front * smoothstep(0.0028, 0.0016, adx)
        * step(0.70, np.y) * step(np.y, 0.962);
      col = mix(col, vec3(0.03), gap);
      float pull = front * step(adx, 0.011)
        * step(0.662, np.y) * step(np.y, 0.702);
      col = mix(col, metal * 1.05, pull);
      float pullHole = front * step(adx, 0.0055)
        * step(0.672, np.y) * step(np.y, 0.692);
      col = mix(col, vec3(0.05), pullHole);
      float tapeRow = front * smoothstep(0.004, 0.002, abs(adx - 0.028))
        * step(0.70, np.y) * step(np.y, 0.96);
      col = mix(col, thread, tapeRow * bbDash(np.y) * 0.85);
    }
    ${mt}
    // Contrast stitching: double-needle hem + side seams (front/back only).
    if (uStitchOn > 0.5 && abs(vLocalNormal.z) > 0.35 && abs(np.x - 0.5) < 0.34) {
      float dashX = step(0.45, fract(np.x * 110.0));
      float hem = (smoothstep(0.006, 0.003, abs(np.y - 0.055))
        + smoothstep(0.006, 0.003, abs(np.y - 0.085))) * dashX;
      float dashY = step(0.45, fract(np.y * 110.0));
      float side = smoothstep(0.005, 0.0025, abs(abs(np.x - 0.5) - 0.315)) * dashY
        * step(0.04, np.y) * step(np.y, 0.72);
      col = mix(col, uStitch * (0.55 + 0.55 * lum), clamp(hem + side, 0.0, 1.0) * 0.9);
    }
    // Artwork projection (front / back / sleeves), shaded by the cloth.
    float shadeK = 0.62 + 0.5 * lum;
    vec4 art = vec4(0.0);
    // B19: sleeve prints wrap the outer arm (normal.z near 0), so they
    // use a wider gate than the torso; back-facing cloth stays clean.
    bool sleeveless = (uStyle > 6.5 && uStyle < 8.5)
      || (uStyle > 12.5 && uStyle < 13.5)
      || (uStyle > 15.5 && uStyle < 16.5)
      || (uStyle > 18.5 && uStyle < 20.5);
    if (vLocalNormal.z > 0.10) {
      art = bbArt(uArtFront, uPrintFront, 0.0);
    } else if (vLocalNormal.z < -0.10) {
      art = bbArt(uArtBack, uPrintBack, 1.0);
    }
    if (!sleeveless && vLocalNormal.z > -0.35) {
      vec4 sl = bbArt(uArtLeft, uPrintLeft, 0.0);
      vec4 sr = bbArt(uArtRight, uPrintRight, 0.0);
      art = mix(art, sl, sl.a);
      art = mix(art, sr, sr.a);
    }
    // Print finishes (B5): 1 gloss / wet look, 2 puff, 3 halftone.
    vec3 artCol = art.rgb * shadeK;
    float artA = art.a;
    if (uFinish > 2.5) {
      vec2 cell = fract(vLocalPos.xy * 95.0) - 0.5;
      float lumA = dot(art.rgb, vec3(0.3333));
      float dotR = mix(0.46, 0.16, lumA);
      artA *= smoothstep(dotR, dotR - 0.12, length(cell));
    } else if (uFinish > 1.5) {
      vec4 sh = vec4(0.0);
      if (vLocalNormal.z > 0.10) sh = bbArtShift(uArtFront, uPrintFront, 0.0, vec2(0.006, -0.006));
      else if (vLocalNormal.z < -0.10) sh = bbArtShift(uArtBack, uPrintBack, 1.0, vec2(0.006, -0.006));
      col *= 1.0 - sh.a * (1.0 - artA) * 0.38;
      artCol *= 1.12;
    } else if (uFinish > 0.5) {
      float spec = pow(max(vLocalNormal.z, 0.0), 3.0);
      artCol = artCol * 1.08 + spec * 0.22;
      col *= 0.94;
    }
    col = mix(col, artCol, artA);
    diffuseColor.rgb = col;
  }
`,bt={crew:"models/crew-tee.glb",oversized:"models/oversized-tee.glb",vneck:"models/vneck-tee.glb",long:"models/long-sleeve.glb",hoodie:"models/hoodie.glb",zipHoodie:"models/zip-hoodie.glb",polo:"models/polo.glb",jersey:"models/jersey.glb"};function xt(e){return e.id==="hoodie-zip"?"zipHoodie":e.hood?"hoodie":e.group==="Polos"?"polo":e.style==="muscle"?"oversized":e.style==="sweatshirt"||e.style==="quarterzip"||e.style==="varsity"||e.style==="plaid"?"long":e.style&&e.style!=="raglan"&&e.style!=="henley"?"crew":e.group==="Jerseys"?"jersey":e.sleeve==="long"?"long":e.collar==="vneck"?"vneck":e.id==="tee-oversize"||e.id==="tee-boxy"?"oversized":"crew"}function vt(e){return bt[xt(e)]}function St(e){switch(e.style){case"tank":return new p(.97,1,.95);case"muscle":return new p(1.04,.99,1.02);case"crop":return new p(.96,1,.96);case"longline":return new p(.94,1.16,.94);case"fitted":return new p(.92,1,.92);case"kids":return new p(.82,.76,.82);case"sweatshirt":return new p(1.03,1,1.05);case"quarterzip":return new p(.98,1.01,.98);case"basketball":return new p(1.02,1.03,1);case"apron":return new p(.98,1.02,.96);case"tote":return new p(1.02,.96,.9);case"onesie":return new p(.8,.82,.8);case"varsity":return new p(1.04,1.02,1.04)}return e.id==="tee-kids"?new p(.8,.78,.8):e.id==="hoodie-crop"?new p(1,.84,1):e.id==="tee-heavy"||e.id==="hoodie-heavy"?new p(1.05,1,1.08):e.id==="polo-slim"||e.id==="tee-vneck"?new p(.94,1.02,.94):new p(1,1,1)}const gt={None:0,Stone:1,Acid:2,"Sun faded":3,Vintage:4};function wt(e){switch(e){case"Fleece":return .98;case"Waffle":return .95;case"Heavy cotton":return .93;case"Sport knit":return .6;case"Athletic mesh":return .64;case"Piqué":return .86;default:return .9}}function kt(){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.fillStyle="#808080",t.fillRect(0,0,128,128);for(let a=0;a<128;a+=4)for(let s=0;s<128;s+=4){const l=(s+a)/4%2===0?168:92;t.fillStyle=`rgb(${l},${l},${l})`,t.beginPath(),t.ellipse(s+2,a+2,2.1,1.3,0,0,Math.PI*2),t.fill()}const o=new G(e);return o.wrapS=o.wrapT=K,o.repeat.set(110,110),o}function k(e){const t=document.createElement("canvas");t.width=e,t.height=e;const o=new G(t);return o.colorSpace=J,o.anisotropy=8,{canvas:t,texture:o}}class Ct{constructor(){h(this,"group",new H);h(this,"loader",new _);h(this,"cache",new Map);h(this,"material",null);h(this,"uniforms",null);h(this,"weave",kt());h(this,"art",{Front:k(1024),Back:k(1024),"Sleeve left":k(512),"Sleeve right":k(512)});h(this,"currentFile","");h(this,"variant",new p(1,1,1));h(this,"baseRects",{});h(this,"boundsMin",new p);h(this,"boundsSize",new p(1,1,1));h(this,"loadToken",0);h(this,"lastDoc",null);h(this,"topY",1.62);var t;it(()=>{this.lastDoc&&this.paintArtwork(this.lastDoc)}),(t=document.fonts)==null||t.ready.then(()=>{this.lastDoc&&this.paintArtwork(this.lastDoc)}).catch(()=>{})}load(t,o){let a=this.cache.get(t);return a||(a=new Promise((s,l)=>{this.loader.load(`./${t}`,n=>s(n.scene),n=>{n.total>0&&(o==null||o(n.loaded/n.total))},n=>l(n instanceof Error?n:new Error("Garment model failed to load.")))}),this.cache.set(t,a),a.catch(()=>{this.cache.get(t)===a&&this.cache.delete(t)})),a}async setModel(t,o){const a=vt(t),s=St(t);if(this.variant.copy(s),a===this.currentFile&&this.material){this.lastDoc&&this.update(this.lastDoc);return}const l=++this.loadToken,n=await this.load(a,o);if(l!==this.loadToken)return;for(this.currentFile=a;this.group.children.length;)this.group.remove(this.group.children[0]);const r=n.clone(!0),i=new O().setFromObject(r),c=i.getSize(new p),u=i.getCenter(new p),f=3.35/c.y;r.scale.setScalar(f),r.position.set(-u.x*f,this.topY-i.max.y*f,-u.z*f),this.group.add(r),this.boundsMin.copy(i.min),this.boundsSize.copy(c);const m=b=>{const y=R(t,b);return new M(i.min.x+y.cx*c.x,i.min.y+y.cy*c.y,y.w*c.x,y.h*c.y)};r.traverse(b=>{if(!b.isMesh)return;const y=b,g=y.material,w=new Y({map:g.map??void 0,normalMap:g.normalMap??void 0,roughnessMap:g.roughnessMap??void 0,aoMap:g.roughnessMap??void 0,aoMapIntensity:.85,bumpMap:this.weave,bumpScale:.6,roughness:.9,metalness:0,sheen:.4,sheenRoughness:.75,sheenColor:new v(15923182),envMapIntensity:.55}),x={uFabricA:{value:new v("#2f5d3a")},uFabricB:{value:new v("#1e3d27")},uGradMode:{value:0},uGradDir:{value:new $(0,1)},uGradPos:{value:.5},uGradSoft:{value:.6},uWash:{value:0},uStripe:{value:t.group==="Jerseys"&&!t.style?1:0},uBoundsMin:{value:i.min.clone()},uBoundsMax:{value:i.max.clone()},uPrintFront:{value:m("Front")},uPrintBack:{value:m("Back")},uPrintLeft:{value:m("Sleeve left")},uPrintRight:{value:m("Sleeve right")},uArtFront:{value:this.art.Front.texture},uArtBack:{value:this.art.Back.texture},uArtLeft:{value:this.art["Sleeve left"].texture},uArtRight:{value:this.art["Sleeve right"].texture},uStitch:{value:new v("#f4f1ea")},uStitchOn:{value:0},uFinish:{value:0},uStyle:{value:0},uStyleA:{value:new v("#1f2a44")},uStyleB:{value:new v("#c0392b")},uStyleC:{value:new v("#7a1f4d")},uStyleWidth:{value:5},uStyleContrast:{value:0},uAspect:{value:c.x/c.y},uTaper:{value:0}};this.baseRects={uPrintFront:x.uPrintFront.value.clone(),uPrintBack:x.uPrintBack.value.clone(),uPrintLeft:x.uPrintLeft.value.clone(),uPrintRight:x.uPrintRight.value.clone()};const P=`#include <common>
varying vec3 vLocalPos;
varying vec3 vLocalNormal;
uniform vec3 uBoundsMin;
uniform vec3 uBoundsMax;
uniform float uTaper;`,C=`#include <begin_vertex>
        vLocalPos = position;
        vLocalNormal = normal;
        if (uTaper > 0.001) {
          // B14 waist taper (women's fitted / crop / tank).
          float ny = (position.y - uBoundsMin.y) / (uBoundsMax.y - uBoundsMin.y);
          float waist = exp(-pow((ny - 0.40) / 0.15, 2.0));
          float bust = exp(-pow((ny - 0.66) / 0.11, 2.0));
          float k = 1.0 - uTaper * (0.17 * waist - 0.035 * bust);
          float cx = (uBoundsMin.x + uBoundsMax.x) * 0.5;
          transformed.x = cx + (transformed.x - cx) * k;
          transformed.z *= 0.94 + 0.06 * k;
        }`;w.onBeforeCompile=d=>{Object.assign(d.uniforms,x),d.vertexShader=d.vertexShader.replace("#include <common>",P).replace("#include <begin_vertex>",C),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
${dt}`).replace("#include <map_fragment>",`#include <map_fragment>
${yt}`)},w.customProgramCacheKey=()=>"blankbuilder-garment",y.material=w;const B=new j({depthPacking:V});B.onBeforeCompile=d=>{Object.assign(d.uniforms,x),d.vertexShader=d.vertexShader.replace("#include <common>",P).replace("#include <begin_vertex>",C),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
            varying vec3 vLocalPos;
            varying vec3 vLocalNormal;
            uniform vec3 uBoundsMin;
            uniform vec3 uBoundsMax;
            uniform float uStyle;
            ${W}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
            {
              vec2 np = (vLocalPos.xy - uBoundsMin.xy) / (uBoundsMax.xy - uBoundsMin.xy);
              float adx = abs(np.x - 0.5);
              ${I}
            }`)},B.customProgramCacheKey=()=>"blankbuilder-garment-depth",y.customDepthMaterial=B,y.castShadow=!0,y.receiveShadow=!0,this.material=w,this.uniforms=x}),this.lastDoc&&this.update(this.lastDoc)}paintArtwork(t){Object.keys(this.art).forEach(o=>{const{canvas:a,texture:s}=this.art[o],l=a.getContext("2d");l.clearRect(0,0,a.width,a.height);const n=t.layers.filter(i=>i.placement===o&&i.visible),r=a.width/(o.startsWith("Sleeve")?300:450);for(const i of n)ut(l,i,{x:0,y:0,w:a.width,h:a.height},r);s.needsUpdate=!0})}update(t){this.lastDoc=t,this.paintArtwork(t);const o=this.material,a=this.uniforms;if(!o||!a)return;const s=t.fabric;a.uFabricA.value.set(s.mode==="solid"?s.color:s.gradTop),a.uFabricB.value.set(s.gradBottom),a.uGradMode.value=s.mode==="gradient"?1:0,a.uGradDir.value.set(s.direction==="Horizontal"?1:s.direction==="Diagonal"?.5:0,s.direction==="Horizontal"?0:s.direction==="Diagonal"?.5:1),a.uGradPos.value=s.position/100,a.uGradSoft.value=s.softness/100,a.uWash.value=gt[s.wash]??0,o.roughness=wt(s.material);const l=.45+s.wrinkles/100*1.05;o.normalScale.set(l,l),o.bumpScale=(.15+s.texture/100*.85)*(1.25-s.knit/100*.6),o.sheen=s.material==="Fleece"?.7:.4;const n=L.find(f=>f.id===t.modelId);if(n){const f=m=>{const b=R(n,m);return new M(this.boundsMin.x+b.cx*this.boundsSize.x,this.boundsMin.y+b.cy*this.boundsSize.y,b.w*this.boundsSize.x,b.h*this.boundsSize.y)};this.baseRects={uPrintFront:f("Front"),uPrintBack:f("Back"),uPrintLeft:f("Sleeve left"),uPrintRight:f("Sleeve right")}}const r=at(s.size).scale;this.group.scale.set(this.variant.x*r,this.variant.y*(.94+.06*r),this.variant.z*r);for(const f of Object.keys(this.baseRects)){const m=this.baseRects[f];a[f].value.set(m.x,m.y,m.z/r,m.w/r)}a.uStitchOn.value=s.stitchColor?1:0,s.stitchColor&&a.uStitch.value.set(s.stitchColor);const i={Matte:0,Gloss:1,Puff:2,Halftone:3}[s.printFinish??"Matte"]??0;a.uFinish.value=i,o.clearcoat=i===1?.65:i===2?.18:0,o.clearcoatRoughness=.35,i===1&&(o.roughness=Math.min(o.roughness,.42)),s.foldPreset==="Wet look"&&(o.roughness=Math.min(o.roughness,.5));const c=L.find(f=>f.id===t.modelId),u=st(s);a.uStyle.value=c!=null&&c.style?lt[c.style]:0,a.uStyleA.value.set(u.colorA),a.uStyleB.value.set(u.colorB),a.uStyleC.value.set(u.colorC),a.uStyleWidth.value=u.width,a.uStyleContrast.value=u.contrast?1:0,a.uTaper.value=nt(c==null?void 0:c.style);const S=c!=null&&c.style&&rt.includes(c.style)?X:q;o.side!==S&&(o.side=S,o.needsUpdate=!0)}dispose(){var t;this.weave.dispose(),Object.values(this.art).forEach(o=>o.texture.dispose()),(t=this.material)==null||t.dispose()}}const T={crew:{x:1,y:0,z:0},vneck:{x:1,y:0,z:0},long:{x:1,y:0,z:0},oversized:{x:.94,y:-.04,z:0},jersey:{x:.86,y:0,z:0},polo:{x:.78,y:-.14,z:-.03},hoodie:{x:.6,y:-.14,z:-.06},zipHoodie:{x:.62,y:-.12,z:-.06}};function Mt(e,t){return(t==null?void 0:t.style)==="tank"?{x:.58,y:-.03,z:-.02}:(t==null?void 0:t.style)==="muscle"?{x:.68,y:-.03,z:-.02}:(t==null?void 0:t.style)==="sleevelessHoodie"?{x:.56,y:-.14,z:-.06}:(t==null?void 0:t.style)==="basketball"?{x:.6,y:-.03,z:-.02}:(t==null?void 0:t.style)==="apron"?{x:.42,y:-.06,z:-.03}:(t==null?void 0:t.style)==="tote"?{x:.36,y:-.34,z:-.03}:(t==null?void 0:t.style)==="onesie"?{x:.55,y:-.03,z:-.02}:T[e]??T.crew}function zt(e){const t=new H,o=new z(e==="Metal"?{color:12172738,metalness:.92,roughness:.28}:e==="Matte black"?{color:1907997,metalness:.15,roughness:.5}:e==="Clear"?{color:15134184,metalness:0,roughness:.12,transparent:!0,opacity:.38}:{color:9067059,metalness:0,roughness:.5}),a=new z({color:13225168,metalness:.95,roughness:.22}),s=(r,i,c)=>{const u=new U(r),S=new D(new Z(u,48,i,12,!1),c);return S.castShadow=!0,S},l=(r,i,c=0)=>new p(r,i,c);t.add(s([l(-.92,1.14,-.05),l(-.68,1.27,-.05),l(-.38,1.37,-.05),l(0,1.41,-.05),l(.38,1.37,-.05),l(.68,1.27,-.05),l(.92,1.14,-.05)],.042,o)),t.add(s([l(-.84,1.14,-.05),l(0,1.11,-.05),l(.84,1.14,-.05)],.024,o)),t.add(s([l(0,1.38,-.05),l(0,1.72,-.02)],.03,o));const n=new D(new Q(.055,.055,.07,20),a);return n.position.set(0,1.74,0),n.castShadow=!0,t.add(n),t.add(s([l(0,1.74),l(0,1.98),l(.05,2.12),l(.17,2.18),l(.27,2.11),l(.26,1.99),l(.17,1.94)],.02,a)),t}function Dt(e){e.traverse(t=>{const o=t;o.isMesh&&(o.geometry.dispose(),(Array.isArray(o.material)?o.material:[o.material]).forEach(s=>s.dispose()))})}export{Ct as G,zt as b,Dt as d,xt as f,Mt as h,St as v};
