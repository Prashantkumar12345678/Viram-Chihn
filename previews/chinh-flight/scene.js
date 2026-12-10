const FlightScene = (() => {
  const TAU = Math.PI * 2;
  const subtract = (a, b) => a.map((value, i) => value - b[i]);
  const dot = (a, b) => a.reduce((sum, value, i) => sum + value * b[i], 0);
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]
  ];
  const unit = v => v.map(value => value / (Math.hypot(...v) || 1));
  const palette = new Map();
  function rgb(hex) {
    if (!palette.has(hex)) {
      palette.set(hex, [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255));
    }
    return palette.get(hex);
  }

  class Mesh {
    constructor() { this.vertices = []; }
    polygon(points, color, normal, uv) {
      const lightNormal = normal || unit(cross(subtract(points[1], points[0]), subtract(points[2], points[0])));
      for (let i = 1; i < points.length - 1; i++) {
        for (const index of [0, i, i + 1]) {
          this.vertices.push(...points[index], ...lightNormal, ...rgb(color), ...(uv?.[index] || [0, 0]), uv ? 1 : 0);
        }
      }
    }
    block(x, y, z, width, height, depth, color) {
      const l = x - width / 2, r = x + width / 2;
      const b = y - height / 2, t = y + height / 2;
      const n = z - depth / 2, f = z + depth / 2;
      this.polygon([[l,b,f],[r,b,f],[r,t,f],[l,t,f]], color);
      this.polygon([[r,b,n],[l,b,n],[l,t,n],[r,t,n]], color);
      this.polygon([[r,b,f],[r,b,n],[r,t,n],[r,t,f]], color);
      this.polygon([[l,b,n],[l,b,f],[l,t,f],[l,t,n]], color);
      this.polygon([[l,t,f],[r,t,f],[r,t,n],[l,t,n]], color);
      this.polygon([[l,b,n],[r,b,n],[r,b,f],[l,b,f]], color);
    }
    blob(x, y, z, rx, ry, rz, color, bands = 7, segments = 14) {
      const point = (a, b) => [
        x + rx * Math.sin(a) * Math.cos(b),
        y + ry * Math.cos(a),
        z + rz * Math.sin(a) * Math.sin(b)
      ];
      for (let row = 0; row < bands; row++) {
        for (let column = 0; column < segments; column++) {
          const a = Math.PI * row / bands, b = TAU * column / segments;
          const an = Math.PI * (row + 1) / bands, bn = TAU * (column + 1) / segments;
          const points = [point(a,b),point(a,bn),point(an,bn),point(an,b)];
          const mid = point((a + an) / 2, (b + bn) / 2);
          this.polygon(points, color, unit([(mid[0]-x)/rx,(mid[1]-y)/ry,(mid[2]-z)/rz]));
        }
      }
    }
    disc(rx, rz, color, ring = false) {
      for (let i = 0; i < 40; i++) {
        const a = TAU * i / 40, b = TAU * (i + 1) / 40;
        const edge = (t, scale) => [Math.cos(t)*rx*scale,0,Math.sin(t)*rz*scale];
        this.polygon([edge(a,ring ? .94 : 0),edge(a,1),edge(b,1),edge(b,ring ? .94 : 0)], color, [0,1,0]);
      }
    }
    upload(gl) {
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);
      return { buffer, length: this.vertices.length / 12 };
    }
  }

  function building(mesh, {x,z,w,d,h,wall,trim,glass}) {
    mesh.block(x, h/2, z, w, h, d, wall);
    mesh.block(x, .45, z, w+.65, .9, d+.65, trim);
    mesh.block(x, h, z, w+.5, .38, d+.55, trim);
    mesh.block(x, h+.42, z, w-.55, .7, d-.55, wall);
    const floors = Math.max(2, Math.round(h/3));
    for (let floor = 0; floor < floors; floor++) {
      const y = (floor+.62)*h/floors;
      for (const face of [-1,1]) {
        for (const setback of [-.28,0,.28]) {
          const winX = x + setback*w;
          mesh.block(winX,y,z+face*(d/2+.066),w*.22,1.48,.17,trim);
          mesh.block(winX,y,z+face*(d/2+.17),w*.175,1.19,.10,glass);
          mesh.block(winX,y+.12,z+face*(d/2+.23),.09,1.18,.07,trim);
        }
        for (const setback of [-.24,.24]) {
          const winZ = z + setback*d;
          mesh.block(x+face*(w/2+.07),y,winZ,.17,1.43,d*.32,trim);
          mesh.block(x+face*(w/2+.18),y,winZ,.12,1.14,d*.26,glass);
        }
      }
      if (floor > 0) mesh.block(x, floor*h/floors, z, w+.16,.14,d+.16,trim);
    }
    mesh.block(x+.25*w,h+.8,z+.18*d,1.6,.92,1.5,'587389');
    mesh.block(x-.28*w,h+.95,z-.24*d,.14,1.55,.14,'50677d');
  }

  function tree(mesh, x, z, scale = 1) {
    mesh.block(x, 1.15*scale, z, .45*scale, 2.3*scale, .45*scale, '9a704c');
    mesh.blob(x, 3*scale, z, 1.5*scale, 1.55*scale, 1.35*scale, '71ad67', 5, 10);
    mesh.blob(x+.67*scale, 2.7*scale, z, 1.03*scale, 1.05*scale, 1.02*scale, '80bd6e', 4, 9);
  }


  const buildings = [
      {x:-22,z:-25,w:10,d:9,h:12,wall:'f1af6d',trim:'ffe6b7',glass:'5c9bb3'},
      {x:-36,z:-31,w:13,d:9,h:17,wall:'b6a5d8',trim:'efe5ef',glass:'6d9dbe'},
      {x:23,z:-37,w:12,d:11,h:20,wall:'76b9d4',trim:'e4f0df',glass:'397ea9'},
      {x:34,z:-42,w:9,d:10,h:15,wall:'eec88b',trim:'fff0cb',glass:'758e99'},
      {x:17,z:-54,w:10,d:11,h:23,wall:'b6a6df',trim:'fbdbb1',glass:'578bad'},
      {x:-15,z:1,w:7.5,d:9,h:7.5,wall:'f5ca9b',trim:'fff1dc',glass:'7fa9ad'},
      {x:18,z:6,w:8,d:9,h:10,wall:'df9f87',trim:'ffe8bd',glass:'6ea9be'},
      {x:-31,z:1,w:9,d:12,h:11,wall:'a6c4d7',trim:'edf1eb',glass:'6a98ad'},
      {x:38,z:0,w:12,d:9,h:15,wall:'edc080',trim:'ffefd1',glass:'639eb3'}
    ];

  function map() {
    const city = new Mesh();
    city.block(0,-.63,-14,173,1.25,182,'adc890');
    city.block(0,.025,-15,13,.115,151,'748994');
    city.block(-3,.04,-13,139,.16,11,'748994');
    for (const x of [-7.35,7.35]) city.block(x,.12,-15,1.85,.22,151,'d0d3c4');
    for (const z of [-19.4,-6.6]) city.block(-3,.135,z,139,.24,1.55,'d0d3c4');
    for (let z=-78;z<54;z+=5) {
      if (Math.abs(z+13)>7) city.block(0,.096,z,.16,.013,2.25,'f5de9a');
    }
    for (const x of [-4.5,-3,-1.5,0,1.5,3,4.5]) {
      city.block(x,.14,-22,.56,.026,2.0,'f5eedb');
      city.block(x,.11,-4,.56,.026,2.0,'f5eedb');
    }
    buildings.forEach(data => building(city,data));
    // The bus stop has physical sides and a roof so the landmarks read from either direction.
    city.block(-14,.19,-17,7,.35,4,'d0d5c8');
    for (const x of [-16.8,-11.2]) {
      for (const z of [-18.25,-15.75]) city.block(x,1.7,z,.15,3.05,.15,'587080');
    }
    city.block(-14,2.98,-17,6.8,.56,3.45,'cf6545');
    city.block(-14,3.31,-17,6.2,.19,2.9,'e78356');
    city.block(-14,.3,-17.85,4.6,.55,.65,'976741');
    city.block(-14,1.05,-18.05,4.4,.27,.18,'bd8a50');

    city.block(-22,1.46,-10,7,2.28,2.76,'edac39');
    city.block(-22,2.7,-10,6.84,.28,2.55,'ffd66f');
    for (const z of [-11.4,-8.6]) {
      for (const x of [-24.35,-22.8,-21.25,-19.75]) city.block(x,2.05,z,1.24,.78,.12,'608ea9');
      for (const x of [-24.25,-19.8]) city.blob(x,.66,z,.66,.66,.25,'49586a',5,10);
    }
    city.block(-18.43,2.08,-10,.15,.86,2.1,'5688a4');
    for (const x of [8,10,13,16,19,22,25]) tree(city,x,-70,1.15);
    [[-20,12],[-10,15],[-29,-17],[-10,-33],[12,-27],[15,-43],[30,-8],[42,-22],[-37,-8]].forEach(([x,z],i) => tree(city,x,z,.85+.13*(i%3)));
    for (let i = -4; i <= 4; i++) {
      const x = i*16;
      city.blob(x,-1,-91+Math.abs(i)*.7,15,7+(i*i%4),13,'92b895',5,12);
    }
    for (const [x,y,z] of [[-33,32,-65],[28,27,-54],[55,32,-79],[-45,24,-20]]) {
      city.blob(x,y,z,7,2.1,2.9,'f6faf6',4,11);
      city.blob(x-2,y+1.1,z,3.1,2,2.4,'ffffff',4,11);
    }
    return city;
  }

  function helicopter() {
    const mesh = new Mesh();
    mesh.blob(0,0,0,1.25,.89,1.97,'1285cf');
    mesh.blob(0,-.21,.17,1.17,.60,1.88,'0b6ab6');
    mesh.blob(0,.19,1.06,1.13,.69,.89,'77c5e6');
    mesh.blob(0,-.38,1.32,1.06,.39,.68,'ffcc43');
    mesh.blob(0,.08,-2.06,.34,.36,1.65,'197caf');
    mesh.block(0,.31,-3.55,.29,1.11,.45,'1377b6');
    mesh.block(0,.82,-3.52,.32,.24,.42,'ffc849');
    mesh.block(0,.18,-2.8,1.5,.11,.51,'ffd24c');
    mesh.block(0,1.05,0,.21,.48,.21,'365a77');
    mesh.blob(0,1.29,0,.32,.10,.28,'f9c64b',4,9);
    for (const side of [-1,1]) {
      mesh.block(side*.95,-1.02,.21,.16,.15,2.65,'ffd153');
      for (const z of [-.60,1.06]) mesh.block(side*.87,-.76,z,.16,.56,.15,'e3af36');
      mesh.blob(side*1.19,.07,-.38,.09,.30,.27,'ffce46',5,9);
      const x = side*1.095;
      mesh.polygon([[x,-.15,.66],[x,-.15,1.52],[x,.65,1.52],[x,.65,.66]],'ffffff',[side,0,0],
        [[0,0],[1,0],[1,1],[0,1]]);
    }
    mesh.block(0,-1.17,.10,.046,.31,.046,'4e6072');
    mesh.blob(0,-1.35,.10,.15,.17,.11,'718497',5,9);
    return mesh;
  }

  const vertexSource = `
    attribute vec3 a_position, a_normal, a_color;
    attribute vec2 a_uv;
    attribute float a_textured;
    uniform vec3 u_eye, u_forward, u_right, u_up, u_origin;
    uniform vec2 u_viewScale;
    uniform vec4 u_rotation;
    varying vec3 v_color;
    varying vec2 v_uv;
    varying float v_depth, v_textured;
    vec3 rotate(vec3 p) {
      p.xy = mat2(u_rotation.z,u_rotation.w,-u_rotation.w,u_rotation.z)*p.xy;
      return vec3(p.x*u_rotation.x+p.z*u_rotation.y,p.y,p.z*u_rotation.x-p.x*u_rotation.y);
    }
    void main() {
      vec3 relative = rotate(a_position)+u_origin-u_eye;
      float depth = dot(relative,u_forward);
      gl_Position = vec4(dot(relative,u_right)*u_viewScale.x,dot(relative,u_up)*u_viewScale.y,depth*1.002-.32,depth);
      float light = .66+.30*max(dot(rotate(a_normal),normalize(vec3(-.5,.87,.68))),0.0);
      v_color = a_color*light;
      v_uv = a_uv;
      v_depth = depth;
      v_textured = a_textured;
    }`;
  const fragmentSource = `
    precision mediump float;
    uniform sampler2D u_tex;
    uniform float u_alpha;
    varying vec3 v_color;
    varying vec2 v_uv;
    varying float v_depth, v_textured;
    void main() {
      vec4 texel = texture2D(u_tex,v_uv);
      if (v_textured>.5 && texel.a<.42) discard;
      vec3 color = mix(v_color, texel.rgb, v_textured);
      color=mix(color,vec3(.69,.83,.87),smoothstep(39.0,125.0,v_depth)*.66);
      gl_FragColor=vec4(color,u_alpha);
    }`;

  function create(canvas) {
    const gl = canvas.getContext('webgl',{ alpha:true, antialias:true });
    if (!gl) return null;
    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER,vertexSource],[gl.FRAGMENT_SHADER,fragmentSource]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader,source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
      gl.attachShader(program,shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
    gl.useProgram(program);
    const uniforms = Object.fromEntries(['eye','forward','right','up','origin','viewScale','rotation','alpha'].map(name => [name,gl.getUniformLocation(program,'u_'+name)]));
    const attributes = [['position',3,0],['normal',3,3],['color',3,6],['uv',2,9],['textured',1,11]].map(([name,size,offset]) => ({
      location:gl.getAttribLocation(program,'a_'+name),size,offset
    }));
    attributes.forEach(({location}) => gl.enableVertexAttribArray(location));
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,0]));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    const portrait = new Image();
    portrait.onload = () => {
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,portrait);
    };
    portrait.src = SWIFTEE_ART;
    const world = map().upload(gl);
    const aircraft = helicopter().upload(gl);
    const blades = new Mesh();
    blades.block(0,0,0,6.4,.038,.15,'4d6176');
    blades.block(0,0,0,.15,.034,4.8,'536a81');
    const rotor = blades.upload(gl);
    const disc = new Mesh(); disc.disc(3.36,3.36,'879ba8');
    const blur = disc.upload(gl);
    const shade = new Mesh(); shade.disc(2.42,2.75,'435964');
    const shadow = shade.upload(gl);
    const ring = new Mesh(); ring.disc(3.6,3.6,'f4f5db',true);
    const wash = ring.upload(gl);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    let camera, scale;
    function draw(mesh, origin, yaw = 0, roll = 0, alpha = 1) {
      gl.uniform3fv(uniforms.origin,origin);
      gl.uniform4f(uniforms.rotation,Math.cos(yaw),Math.sin(yaw),Math.cos(roll),Math.sin(roll));
      gl.uniform1f(uniforms.alpha,alpha);
      gl.bindBuffer(gl.ARRAY_BUFFER,mesh.buffer);
      attributes.forEach(({location,size,offset}) => gl.vertexAttribPointer(location,size,gl.FLOAT,false,48,offset*4));
      gl.drawArrays(gl.TRIANGLES,0,mesh.length);
    }
    function render(eye, look, craft, time) {
      const density = Math.min(window.devicePixelRatio || 1,1.7);
      const width = Math.round(canvas.clientWidth*density), height = Math.round(canvas.clientHeight*density);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width=width; canvas.height=height; gl.viewport(0,0,width,height);
      }
      const forward=unit(subtract(look,eye)), right=unit(cross(forward,[0,1,0])), up=cross(right,forward);
      camera={eye,forward,right,up};
      scale=[1.67/(width/height),1.67];
      gl.clearColor(0,0,0,0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      for (const [key,value] of Object.entries(camera)) gl.uniform3fv(uniforms[key],value);
      gl.uniform2fv(uniforms.viewScale,scale);
      draw(world,[0,0,0]);
      draw(aircraft,[craft.x,craft.y,craft.z],craft.heading,craft.roll);
      draw(rotor,[craft.x,craft.y+1.32,craft.z],time*31);
      gl.depthMask(false);
      draw(shadow,[craft.x+.4,.28,craft.z+.25],craft.heading,0,Math.max(.08,.32-craft.y*.012));
      if (craft.y<9) draw(wash,[craft.x,.30,craft.z],time*.4,0,(9-craft.y)*(.016+.006*Math.sin(time*9)));
      draw(blur,[craft.x,craft.y+1.32,craft.z],0,0,.13);
      gl.depthMask(true);
    }
    function project(point) {
      const relative=subtract(point,camera.eye), d=dot(relative,camera.forward);
      if (d<1) return null;
      return {x:.5+.5*dot(relative,camera.right)*scale[0]/d,
        y:.5-.5*dot(relative,camera.up)*scale[1]/d, depth:d};
    }
    return {render,project};
  }
  return {create, buildings};
})();
