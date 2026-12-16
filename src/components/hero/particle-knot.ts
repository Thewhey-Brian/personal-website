import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Surface coordinates, scatter, and glyph index. All shapes
// share coordinates so every point has a continuous path between them.
function particles(compact: boolean) {
  const data = [];
  const rows = compact ? 16 : 24, columns = compact ? 96 : 120;
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const letter = Math.random() < (compact ? .19 : .18) ? Math.floor(Math.random() * 16) : -1;
      data.push((col + Math.random()) / columns, (row + Math.random()) / rows, Math.random() * .075, letter);
    }
  }
  for (let i = 0; i < (compact ? 260 : 510); i++) {
    data.push(Math.random(), Math.random(), .18 + Math.random() * .82, i % 16);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(data, 4));
  return geometry;
}

function atlas() {
  const sheet = document.createElement("canvas");
  sheet.width = 1024;
  sheet.height = 64;
  const ctx = sheet.getContext("2d")!;
  ctx.font = "48px monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "white";
  Array.from("ACGT01+∑×=πλ∫∞φΔ", (s, i) => ctx.fillText(s, 32 + i * 64, 32));
  const texture = new THREE.CanvasTexture(sheet);
  texture.minFilter = THREE.LinearMipmapNearestFilter;
  return texture;
}

// Each expression returns xyz and relative brightness. Only the current and
// incoming formations are evaluated, independent of the length of the cycle.
const formations = [
  `// Double helix
    float rung = step(.71,v);
    float along = mix(u,(floor(16.*u)+.5)/16.,rung);
    float h = 1.48*tau*along + clock*.59;
    float radius = mix((.83+.115*cos(b)) * (1.-2.*step(.355,v)),1.66*(fract(u*16.)-.5),rung);
    return vec4(radius*cos(h),4.15*(along-.5)+mix(.08*sin(b),.018*sin(b),rung),radius*sin(h),1.-.22*rung);`,

  `// Möbius strip: one half-twist per revolution.
    float width = (v-.5)*1.46;
    float twist = a*.5 + clock*.49;
    float r = 1.42 + width*cos(twist);
    vec3 p = vec3(r*cos(a),r*sin(a),width*sin(twist));
    p.yz = turn(.68)*p.yz;
    return vec4(p,.64+.65*step(.4,abs(v-.5)));`,

  `// Rotating 4D hypercube, projected along its fourth axis.
    float edge = floor(v*32.);
    float n = mod(edge,8.);
    vec3 s = 2.*mod(floor(n/vec3(1.,2.,4.)),2.)-1.;
    float t = u*2.-1.;
    vec4 p = edge<8. ? vec4(t,s) : edge<16. ? vec4(s.x,t,s.yz) :
             edge<24. ? vec4(s.xy,t,s.z) : vec4(s,t);
    p.xw = turn(clock*.44)*p.xw;
    p.yz = turn(clock*.28)*p.yz;
    return vec4(p.xyz*2.82/(3.4-p.w),.92);`,

  `// Three orbital paths around a pulsing nucleus.
    float plane = floor(v*3.5)*tau/3.+clock*.12;
    vec2 ellipse = vec2(1.99*cos(a), .62*sin(a));
    vec3 atom = vec3(turn(plane)*ellipse,1.32*sin(a));
    if(v> .857) atom = (.31+.04*cos(clock*3.))*vec3(cos(a)*sin(b),sin(a)*sin(b),cos(b));
    return vec4(atom,1.);`,

  `// Aperture
    float blade = floor(v*8.);
    float opening = .68+.33*sin(clock*1.4);
    float lensR = mix(opening,1.84,u);
    float angle = (blade + .12*fract(v*8.))*tau/8. + .88*u + clock*.14;
    if(u>.86){ lensR = 1.74+.2*(u-.86)/.14; angle = tau*v + a*8.; }
    return vec4(lensR*cos(angle),lensR*sin(angle),.52*u+.09*fract(v*8.),.76);`,

  `// Three-arm logarithmic spiral galaxy with a central bulge.
    float r = 2.18*pow(u,.74);
    float angle = floor(v*3.)*tau/3. + 2.7*log(.12+r) + clock*.25 + .65*(fract(v*3.)-.5);
    vec3 p = vec3(r*cos(angle),r*sin(angle),(.06+.42*exp(-r*2.))*sin(b*6.));
    p.yz = turn(.62)*p.yz;
    return vec4(p,1.2-.21*r);`,

  `// Trefoil knot wound twice around a torus.
    float phase = 3.*a+clock*.55;
    float r = 1.29 + .65*cos(phase) + .14*cos(b);
    return vec4(r*cos(2.*a),r*sin(2.*a),.84*sin(phase)+.14*sin(b),1.);`,

  `// Tennis ball
    float longitude = a + clock*.34;
    float seam = step(.72,v);
    float latitude = mix(asin(clamp(2.*v/.72-1.,-1.,1.)), .82*sin(a*2.)+.04*sin(b*3.),seam);
    return vec4(1.68*vec3(cos(latitude)*cos(longitude), sin(latitude),cos(latitude)*sin(longitude)),.68+1.25*seam);`,

  `// Interference pattern on a vibrating membrane.
    vec2 grid = vec2(u, floor(v*18.)/17.)*2.-1.;
    float left = length(grid-vec2(.46,0.));
    float right = length(grid+vec2(.46,0.));
    float wave = sin(9.*left-clock*2.) + sin(9.*right-clock*2.);
    vec3 p = vec3(grid*1.62,.37*wave);
    p.yz = turn(.92)*p.yz;
    p.xy = turn(.32)*p.xy;
    return vec4(p,.73+.25*abs(wave));`,

  `// A 3:2 Lissajous curve, swept through a changing phase.
    float phase = clock*.48 + .22*(v-.5);
    return vec4(1.68*sin(3.*a+phase),1.52*sin(2.*a),.84*cos(5.*a),1.);`,
];

const vertexShader = `
  uniform mat4 modelViewMatrix, projectionMatrix;
  uniform float clock, reveal, density;
  uniform int currentShape, nextShape;
  uniform float blend;
  uniform vec2 cursor;
  attribute vec4 position;
  varying float glyph, light, tint;
  const float tau = 6.2831853;
  mat2 turn(float angle) {
    return mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  }
  vec4 formation(int shape, float u, float v, float a, float b) {
    ${formations.map((body, i) => `if (shape == ${i}) { ${body} }`).join("\n")}
    return vec4(0.);
  }
  void main() {
    float u = position.x;
    float a = tau * u;
    float b = position.y * tau + 5.0*a + clock*.38;
    float dust = position.z;
    glyph = position.w;
    float seed = fract(sin(dot(position.xy,vec2(52.3,76.7)))*4231.8);
    float drift = dust * (1.26 + .53*sin(clock*.7+seed*39.)) + (1.-reveal)*(1.+seed);
    float v = position.y;
    vec4 samplePoint = formation(currentShape,u,v,a,b);
    if(blend>0.) samplePoint = mix(samplePoint,formation(nextShape,u,v,a,b),blend);
    vec3 p = samplePoint.xyz;
    float scatter = 2.*blend*(1.-blend);
    p.xy = turn(scatter*(seed-.5)*1.6)*p.xy;
    p += (drift+scatter)*vec3(cos(seed*48.+clock*.33),sin(seed*42.+clock*.28),sin(seed*33.));
    vec4 view = modelViewMatrix*vec4(p,1.);
    float depth = smoothstep(-8.3,-5.6,view.z);
    light = (.43+.55*depth)*pow(1.-dust,1.65)*reveal;
    light *= samplePoint.w;
    tint = .5+.5*sin(3.*a + clock*.29 + b*.22);
    gl_Position = projectionMatrix*view;
    vec2 away = gl_Position.xy/gl_Position.w - cursor;
    float influence = 1.-smoothstep(.0,.21,length(away));
    gl_Position.xy += away*gl_Position.w*influence*1.65;
    light *= (1.+influence)*(.88+.12*sin(clock*2.+seed*50.));
    light *= 1.-smoothstep(.65,.98,length(gl_Position.xy/gl_Position.w));
    gl_PointSize = density * (glyph < 0. ? 1.1+1.1*depth : 14.+4.*depth) * (7./-view.z);
  }
`;

const fragmentShader = `
  precision highp float;
  uniform sampler2D letters;
  uniform float dark;
  varying float glyph, light, tint;
  void main() {
    float mask = 1.-smoothstep(.14,.5,length(gl_PointCoord-.5));
    if(glyph>=0.) mask = texture2D(letters,vec2((glyph+gl_PointCoord.x)/16.,1.-gl_PointCoord.y)).a;
    vec3 warm = mix(vec3(.99,.61,.42), vec3(1.,.94,.79), tint);
    vec3 ink = mix(vec3(.62,.21,.11), vec3(.48,.29,.07), tint);
    gl_FragColor = vec4(mix(ink,warm,dark),mask*light);
  }
`;

export function mount(canvas: HTMLCanvasElement, type: (stage: number, fraction: number) => void) {
  const context = canvas.getContext("webgl2", { alpha: true, powerPreference: "low-power" });
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(43, 1, .1, 20);
  // Preserve the sculpture's scale while leaving space for particles to drift.
  const bleed = canvas.clientWidth / canvas.parentElement!.clientWidth;
  camera.zoom = 1 / bleed;
  camera.updateProjectionMatrix();
  camera.position.z = 7;
  const uniforms = {
    letters: { value: atlas() }, clock: { value: 0 },
    currentShape: { value: 0 }, nextShape: { value: 1 }, blend: { value: 0 },
    cursor: { value: new THREE.Vector2(2, 2) },
    reveal: { value: 0 }, density: { value: 1 }, dark: { value: 1 },
  };
  const material = new THREE.RawShaderMaterial({
    uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false,
  });
  const compact = matchMedia("(max-width: 767px)").matches;
  const points = new THREE.Points(particles(compact), material);
  points.frustumCulled = false;
  scene.add(points);

  const theme = () => {
    const dark = document.documentElement.classList.contains("dark");
    uniforms.dark.value = Number(dark);
  };
  theme();
  const observer = new MutationObserver(theme);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  const resize = new ResizeObserver(() => {
    const size = Math.round(canvas.clientWidth * Math.max(1.5, Math.min(devicePixelRatio, 2)));
    renderer.setSize(size, size, false);
    uniforms.density.value = size / Math.max(canvas.clientWidth, 405 * bleed);
  });
  resize.observe(canvas);
  const pointer = new THREE.Vector2();
  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    pointer.set(e.clientX / innerWidth - .5, e.clientY / innerHeight - .5);
    const bounds = canvas.getBoundingClientRect();
    uniforms.cursor.value.set(2*(e.clientX-bounds.left)/bounds.width-1,1-2*(e.clientY-bounds.top)/bounds.height);
  };
  const leave = () => uniforms.cursor.value.set(2, 2);
  document.addEventListener("pointerleave", leave);
  window.addEventListener("pointermove", move);
  const scroll = ScrollTrigger.create({ trigger: canvas, start: "center 46%", end: "center 22%" });
  let elapsed = 0, phase = 0;
  const advance = () => { phase = Math.max(phase, 2.6); };
  const button = canvas.closest("button");
  button?.addEventListener("click", advance);
  let stage = 0;
  const render = (_time: number, delta: number) => {
    elapsed += Math.min(delta, 50) / 1000;
    uniforms.clock.value = elapsed;
    uniforms.reveal.value = 1 - Math.pow(Math.max(0, 1 - elapsed / 1.65), 4);
    const follow = 1 - Math.exp(-delta / 160);
    // Type in the next role as the particles settle into their new shape.
    phase += Math.min(delta, 50) / 1000;
    if (phase >= 4.2) { stage = (stage + 1) % formations.length; phase -= 4.2; }
    const blend = THREE.MathUtils.smoothstep(phase, 2.6, 4.2);
    const next = (stage + 1) % formations.length;
    uniforms.currentShape.value = stage;
    uniforms.nextShape.value = next;
    uniforms.blend.value = blend;
    type(phase < 3.3 ? stage : next, phase < 3.3 ? Math.min(1, (3.3 - phase)/.5) : (phase-3.3)/.9);
    points.rotation.x += (.22 * Math.sin(elapsed * .53) + pointer.y * .72 - points.rotation.x) * follow;
    points.rotation.y += (.32 * Math.sin(elapsed * .41) + pointer.x * .8 - points.rotation.y) * follow;
    const helix = stage === 0 ? 1 - blend : next === 0 ? blend : 0;
    points.rotation.z = -.48*helix + .14*Math.sin(elapsed*.49) + scroll.progress*.55;
    renderer.render(scene, camera);
  };
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) gsap.ticker.add(render);
    else gsap.ticker.remove(render);
  });
  visibility.observe(canvas);
  return () => {
    gsap.ticker.remove(render);
    scroll.kill();
    window.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", leave);
    button?.removeEventListener("click", advance);
    visibility.disconnect();
    observer.disconnect();
    resize.disconnect();
    uniforms.letters.value.dispose();
    material.dispose();
    points.geometry.dispose();
    renderer.dispose();
  };
}
