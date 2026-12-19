(() => {
  const canvas = document.getElementById('rose');
  let gl;
  try {
    gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  } catch (_) {}
  function fallback() {
    // A canvas that has acquired WebGL cannot subsequently acquire a 2D context.
    const replacement = canvas.cloneNode(false);
    canvas.replaceWith(replacement);
    const script = document.createElement('script');
    script.src = 'rose-flat.js';
    document.body.appendChild(script);
  }
  if (!gl) { fallback(); return; }
  const vertex = `
    attribute vec3 position;
    attribute vec3 normal;
    attribute vec2 uv;
    uniform mat4 projection;
    uniform mat4 view;
    uniform mat4 model;
    uniform float bloom;
    varying vec3 n;
    varying vec3 world;
    varying vec2 tex;
    void main() {
      vec3 shaped = position;
      float petal = smoothstep(-0.9, 0.8, position.y);
      shaped.xz *= 1.0 + bloom * petal;
      vec4 p = model * vec4(shaped, 1.0);
      world = p.xyz;
      n = mat3(model) * normal;
      tex = uv;
      gl_Position = projection * view * p;
    }`;
  const fragment = `
    precision mediump float;
    uniform sampler2D words;
    uniform float green;
    uniform float time;
    varying vec3 n;
    varying vec3 world;
    varying vec2 tex;
    void main() {
      vec3 N = normalize(n);
      if (!gl_FrontFacing) N = -N;
      vec3 L = normalize(vec3(-0.7, 1.2, 1.5));
      vec3 V = normalize(vec3(0.0, 1.05, 4.5) - world);
      float diffuse = max(dot(N, L), 0.0);
      float rim = pow(1.0 - abs(dot(N, V)), 2.2);
      float shine = pow(max(dot(N, normalize(L + V)), 0.0), 18.0);
      float ink = texture2D(words, tex).a;
      float glint = 0.92 + 0.08 * sin(world.y * 11.0 + world.x * 4.0 + time);
      vec3 dark = mix(vec3(0.13, 0.018, 0.065), vec3(0.025, 0.095, 0.045), green);
      vec3 rose = mix(vec3(0.96, 0.32, 0.59), vec3(0.43, 0.75, 0.43), green);
      vec3 col = dark * (0.65 + diffuse * 0.8);
      col += rose * (0.04 + 0.12 * diffuse + 0.10 * rim);
      col += rose * ink * (0.48 + 0.51 * diffuse + 0.32 * rim + 0.14 * shine) * glint;
      gl_FragColor = vec4(col, 1.0);
    }`;
  function shader(type, source) {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s));
    return s;
  }
  let program;
  try {
    program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  } catch (_) { fallback(); return; }
  gl.useProgram(program);
  const atlas = document.createElement('canvas');
  atlas.width = atlas.height = 1024;
  const ink = atlas.getContext('2d');
  ink.fillStyle = '#fff';
  ink.font = '500 20px "Segoe UI", Arial, sans-serif';
  ink.textBaseline = 'middle';
  for (let row = 0; row < 46; row++) {
    let x = -((row * 37) % 135);
    let j = (row * 13) % translations.length;
    while (x < 1024) {
      const phrase = translations[j].phrase + '  ·  ';
      ink.fillText(phrase, x, 11 + row * 22.2);
      x += ink.measureText(phrase).width;
      j = (j + 1) % translations.length;
    }
  }
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  const sub = (a,b) => a.map((v,i) => v-b[i]);
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v/l); };
  const dot = (a,b) => a.reduce((s,v,i) => s+v*b[i],0);
  const meshes = [];
  function surface(fn, cols, rows, isGreen, offset) {
    const data = [], indices = [];
    for (let j=0; j<=rows; j++) {
      const v = j/rows;
      for (let i=0; i<=cols; i++) {
        const u = i/cols;
        const p = fn(u,v);
        const du = sub(fn(Math.min(1,u+.001),v), fn(Math.max(0,u-.001),v));
        const dv = sub(fn(u,Math.min(1,v+.001)), fn(u,Math.max(0,v-.001)));
        const n = unit(cross(du,dv));
        data.push(...p, ...n, u*.82+offset, v*.92+offset*.37);
        if (i<cols && j<rows) {
          const a = j*(cols+1)+i, b=a+cols+1;
          indices.push(a,a+1,b, a+1,b+1,b);
        }
      }
    }
    const vb = gl.createBuffer(), ib = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
    meshes.push({vb,ib,count:indices.length,green:isGreen});
  }
  const tau = Math.PI*2;
  const rings = [
    {n:8, r:1.05, top:.08, base:-.94, phase:.1, spread:.72},
    {n:7, r:.82, top:.39, base:-.88, phase:.48, spread:.72},
    {n:6, r:.60, top:.62, base:-.82, phase:.16, spread:.75},
    {n:5, r:.40, top:.79, base:-.76, phase:.69, spread:.79},
    {n:4, r:.23, top:.88, base:-.70, phase:.24, spread:.86},
    {n:3, r:.10, top:.91, base:-.65, phase:.70, spread:.94}
  ];
  let serial=0;
  for (const ring of rings) {
    for (let k=0; k<ring.n; k++) {
      const angle = ring.phase + tau*k/ring.n;
      const variation = Math.sin(k*4.19+ring.r*11);
      const r = ring.r*(1+.045*variation);
      surface((uu,v) => {
        const u = uu*2-1;
        const fan = .10 + .90*Math.sin(v*Math.PI/2);
        const a = angle + u*(tau/ring.n)*ring.spread*fan + .46*(1-v);
        const curl = Math.pow(v,8);
        const radius = .035*(1-v) + r*Math.pow(Math.sin(v*Math.PI/2),.86)
          + r*.13*curl + r*.045*u*u*v;
        const y = ring.base + (ring.top-ring.base)*v
          - (.18*ring.r+.025)*u*u*v*v
          + .035*ring.r*Math.cos(u*Math.PI*2)*curl + .035*variation*v;
        return [Math.sin(a)*radius, y, Math.cos(a)*radius];
      }, 36, 30, false, serial++*.173);
    }
  }
  surface((u,v) => {
    const a=u*tau, y=-.89-v*.86, x=.055*Math.sin(v*Math.PI);
    return [x+Math.cos(a)*.024, y, Math.sin(a)*.024];
  }, 12, 28, true, .1);
  for (const side of [-1,1]) {
    surface((uu,v) => {
      const u=uu*2-1, width=Math.sin(v*Math.PI)*.115;
      return [side*(v*.56), -1.36+v*.28+u*width*.8,
        u*width*.85 + .06*Math.sin(v*Math.PI)];
    }, 16, 24, true, side*.2);
  }
  const loc = name => gl.getUniformLocation(program,name);
  const uniforms = {projection:loc('projection'),view:loc('view'),model:loc('model'),green:loc('green'),time:loc('time'),bloom:loc('bloom')};
  const attributes = ['position','normal','uv'].map(x => gl.getAttribLocation(program,x));
  attributes.forEach(x => gl.enableVertexAttribArray(x));
  const eye=[0,1.05,4.5], target=[0,-.34,0];
  const z=unit(sub(eye,target)), x=unit(cross([0,1,0],z)), y=cross(z,x);
  const view = new Float32Array([x[0],y[0],z[0],0, x[1],y[1],z[1],0, x[2],y[2],z[2],0, -dot(x,eye),-dot(y,eye),-dot(z,eye),1]);
  gl.uniformMatrix4fv(uniforms.view,false,view);
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(0,0,0,0);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let start, dragAngle=0, dragging=false, lastX=0;
  canvas.style.touchAction = 'pan-y';
  canvas.addEventListener('pointerdown', e => {
    dragging=true; lastX=e.clientX; canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', e => {
    if (dragging) { dragAngle += (e.clientX-lastX)*.012; lastX=e.clientX; }
  });
  for (const event of ['pointerup','pointercancel','lostpointercapture']) {
    canvas.addEventListener(event, () => { dragging=false; });
  }
  function render(now) {
    if (start === undefined) start=now;
    const t = reduced.matches ? 0 : (now-start)/1000;
    const dpr=Math.min(window.devicePixelRatio || 1,2);
    const w=Math.max(1,Math.round(canvas.clientWidth*dpr));
    const h=Math.max(1,Math.round(canvas.clientHeight*dpr));
    if (canvas.width!==w || canvas.height!==h) { canvas.width=w; canvas.height=h; }
    gl.viewport(0,0,w,h);
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const f=1/Math.tan(37*Math.PI/360), aspect=w/h, near=.1, far=30;
    const projection = new Float32Array([f/aspect,0,0,0, 0,f,0,0, 0,0,(far+near)/(near-far),-1, 0,0,2*far*near/(near-far),0]);
    const a=t*.27+dragAngle, c=Math.cos(a), s=Math.sin(a);
    const model = new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]);
    gl.uniformMatrix4fv(uniforms.projection,false,projection);
    gl.uniformMatrix4fv(uniforms.model,false,model);
    gl.uniform1f(uniforms.time,t*.65);
    gl.uniform1f(uniforms.bloom, .025 * Math.sin(t * 1.25));
    for (const mesh of meshes) {
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.vb);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,mesh.ib);
      gl.vertexAttribPointer(attributes[0],3,gl.FLOAT,false,32,0);
      gl.vertexAttribPointer(attributes[1],3,gl.FLOAT,false,32,12);
      gl.vertexAttribPointer(attributes[2],2,gl.FLOAT,false,32,24);
      gl.uniform1f(uniforms.green,mesh.green ? 1 : 0);
      gl.drawElements(gl.TRIANGLES,mesh.count,gl.UNSIGNED_SHORT,0);
    }
    requestAnimationFrame(render);
  }
  requestAnimationFrame(render);
})();

