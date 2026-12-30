// The face, its two grazing highlights and the dust use the same moving cross-section.
// Ported from brand-cartera/layout/primeira-dobra-continua/ambiente.js: the shaders and the glint
// samples are unchanged, so a new version of the layout is ported by copying them again.
export type DrawAmbient = (
  time: number,
  front: number,
  light: number,
  spanX: number,
  spanY: number,
) => void;

/** `readable` keeps the last drawing, so glass over the canvas can read it on any frame. */
export function createAmbient(
  canvas: HTMLCanvasElement,
  readable = false,
): DrawAmbient | null {
  const context = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    preserveDrawingBuffer: readable,
    powerPreference: 'low-power',
  });
  if (!context) return null;
  const gl: WebGLRenderingContext = context;
  const field = `
    precision highp float;
    uniform float time;
    uniform float reveal;
    const float W = 1287.0;
    const float H = 728.0;

    float shoulderStrength(float u) {
      float d=abs(2.0*u-1.0), extra=max(0.0,d-1.0);
      return min(d,1.0)+extra/(1.0+5.0*extra);
    }

    // The wide catenary carries small, travelling folds. The twist changes which edge faces the light.
    void fabric(float x, out float a, out float b, out float angle, out float slope) {
      float u = x / W, side = shoulderStrength(u);
      float gust = 0.32 + 0.68*side;
      float phase = 8.6*u - 0.57*time;
      float ripple = 19.4*u - 0.91*time;
      float swell = gust*(17.0*sin(phase)+10.5*sin(ripple+0.44*sin(phase))+
                          3.7*sin(32.7*u-0.74*time+sin(ripple)));
      float l0=-.083+.017*sin(.43*time+.3), l1=.315+.026*sin(.45*time+1.8);
      float r0=.722+.021*sin(.39*time+1.55), r1=1.085+.013*sin(.33*time);
      float left=clamp((u-l0)/(l1-l0),0.0,1.0), right=clamp((u-r0)/(r1-r0),0.0,1.0);
      // Lower the left shoulder just under the two lines of supporting text.
      float shoulder=(u-.132)/.073;
      float clearance=51.0*exp(-.5*shoulder*shoulder);
      float outside=max(0.0,max(-u,u-1.0));
      float wing=smoothstep(0.0,.40,outside), slowWave=5.2*u-.31*time;
      float tilt=clamp(u,0.0,1.0)+(u-clamp(u,0.0,1.0))/(1.0+3.0*outside);
      float center=661.0+11.0*(1.0-tilt)+clearance-327.0*(1.0-smoothstep(l0,l1,u))
                   -353.0*smoothstep(r0,r1,u)+swell+38.0*wing*sin(slowWave);
      slope=(1962.0*left*(1.0-left)/(l1-l0)-2118.0*right*(1.0-right)/(r1-r0)-11.0-clearance*(u-.132)/(.073*.073)+
             gust*(146.0*cos(phase)+202.0*cos(ripple+.44*sin(phase)))+197.6*wing*cos(slowWave))/W;
      angle = 14.8*u - 1.15*time + .88*sin(6.1*u-.40*time+.8)
                                 + .43*sin(14.4*u+.38*time)+.19*sin(24.0*u-.57*time);
      float projected = sqrt(1.0+slope*slope);
      float born = smoothstep(0.0,0.085,reveal-u);
      float width = (6.5+29.4*pow(side,0.78)) * (0.89+0.14*sin(7.4*u-0.38*time))
                    * projected * mix(0.20,1.0,born);
      // A slight lag between the selvages bends the sheet at its narrowest point.
      a = center - width*(sin(angle)+0.14*sin(1.8+2.0*angle));
      b = center + width*(sin(angle+0.19)+0.10*cos(2.0*angle-0.8));
    }

    // The open gauze follows the lower fold with a little slack of its own.
    float gauze(float u,float a,float b,float row) {
      float side=shoulderStrength(u);
      float depth=mix(17.0,170.0,smoothstep(.08,.93,side))*(.96+.10*sin(7.0*u-.28*time));
      float lip=.5*(a+b+sqrt((a-b)*(a-b)+36.0));
      float bend=side*(19.0*sin(8.8*u-.32*time+.6)+9.0*sin(15.0*u-.23*time+2.0*row));
      return lip+3.0+row*depth+sin(3.14159*row)*bend;
    }
  `;
  const screenVertex = `
    attribute vec2 position;
    uniform vec2 span;
    varying vec2 uv;
    void main() {
      uv = .5+.5*vec2(position.x,-position.y)*span;
      gl_Position = vec4(position,0.0,1.0);
    }
  `;
  const screenFragment =
    field +
    `
    varying vec2 uv;
    uniform sampler2D noiseMap;
    uniform float atmosphere;
    float noise(vec2 p) { vec2 f=fract(p);return texture2D(noiseMap,(floor(p)+f*f*(3.0-2.0*f)+0.5)/256.0).r; }
    float bell(float d,float w) { float v=d/w; return exp(-0.5*v*v); }

    vec3 backdrop(vec2 p) {
      float rip = noise(vec2(p.x*7.8,p.y*4.1)+vec2(11.0,27.0)) - 0.5;
      float wane = exp(-2.5*max(-.22,p.y));
      float fold1 = p.x-(0.29-0.17*p.y+0.024*sin(5.0*p.y)+0.012*rip);
      float fold2 = p.x-(0.91-0.115*p.y+0.011*rip);
      float drape = wane*(0.68*bell(fold1,0.042)+0.35*bell(fold1+0.055,0.073)+
                          0.77*bell(fold2,0.042)+0.18*bell(fold2-0.06,0.078));
      float tone = 0.55+0.30*noise(p*vec2(4.7,3.9))+0.15*noise(p*vec2(13.0,9.2));
      float general = bell(p.y-0.40,0.46)*(0.62+0.38*bell(p.x-0.40,0.40));
      vec3 night = vec3(3.5,2.9,2.4)+general*vec3(10.1,4.8,3.2)*tone;
      night += drape*vec3(40.0,9.2,9.8)*(0.72+0.28*tone);
      night += (noise(p*vec2(W,H)*0.7)-0.5)*1.35;
      return mix(vec3(5.0,5.0,4.0),night,atmosphere);
    }

    void main() {
      vec3 col=backdrop(uv);
      float born=smoothstep(0.0,0.105,reveal-uv.x);
      if (born>0.0) {
        float a,b,angle,slope; fabric(uv.x*W,a,b,angle,slope);
        float flow=uv.x*W;
        // Small changes in tension displace neighbouring fibres together, even at a crossing.
        float drift=6.1*(noise(vec2(flow/44.0-.39*time,21.0))-.5)+1.7*(noise(vec2(flow/11.0-.74*time,32.0))-.5);
        drift*=.45+.55*shoulderStrength(uv.x);
        a+=drift+1.1*(noise(vec2(flow/4.8-.24*time,15.0))-.5);
        b+=.65*drift+3.4*(noise(vec2(flow/31.0-.48*time,77.0))-.5);
        float py=uv.y*H, lo=min(a,b), hi=max(a,b), spread=hi-lo;
        float ortho=inversesqrt(1.0+slope*slope);
        float da=(py-a)*ortho, db=(py-b)*ortho;
        float outside=max(lo-py,py-hi)*ortho;
        float side=pow(shoulderStrength(uv.x),0.63);
        float middle=smoothstep(.17,.40,uv.x)*(1.0-smoothstep(.62,.86,uv.x));
        float exposure=mix(.88,1.03,side)*(1.0-.64*middle);
        if(outside < 205.0) {
          float q=clamp((py-a)*sign(b-a)/max(spread,1.0),0.0,1.0);
          float face=1.0-smoothstep(-1.15,1.55,outside);
          float faceWeight=smoothstep(2.0,18.0,spread);
          float turn=cos(angle-0.5), front=0.5+0.5*turn;
          float cloud=noise(vec2(flow/86.0-time*0.19,q*3.0+0.39*sin(angle)));
          float fine=noise(vec2(flow/15.4-time*0.45,q*8.3+3.1*cloud));
          float weave=noise(vec2(flow*0.41-time*.23,q*25.0+cloud))-.5;
          float ridge=abs(2.0*q-1.0);
          float nap=(0.67+0.36*ridge*ridge+0.49*(cloud-.45)+0.20*(fine-.5)+.17*front);
          vec3 dyed=vec3(149.0,41.0,34.0)*nap+vec3(13.0,8.0,8.0)*front;
          float fibres = smoothstep(.50,.94,noise(vec2(flow/20.5-time*.31,q*34.0+2.4*cloud+1.2*fine)));
          dyed+=faceWeight*(weave*vec3(9.0,4.2,4.4)+(fibres-.27)*vec3(17.0,8.0,8.5));
          // Light scattered through the edge, tightly local to the sheet.
          float edgeAir = 0.56*bell(da,11.0)+0.44*bell(db,13.0);
          vec3 air=vec3(41.0,11.5,9.3)*edgeAir*(0.68+0.32*front);
          vec3 sheet=col+exposure*air*(.78+.35*fine);
          float center=(a+b)*0.5;
          float rail=gauze(uv.x,a,b,.95);
          float trail1=center-(16.0+103.0*side*side)+side*21.0*sin(8.2*uv.x-.35*time);
          float trail2=mix(center,trail1,.53)+13.5*side*sin(11.0*uv.x-.42*time);
          float railD=(py-rail)*ortho;
          float rails=bell((py-trail1)*ortho,0.82)*(.48+.25*cloud)+
                      bell((py-trail2)*ortho,0.62)*(.29+.24*fine)+bell(railD,0.9)*.49;
          float underType=smoothstep(.082,.141,uv.x)*(1.0-smoothstep(.38,.47,uv.x))*(1.0-smoothstep(493.0,551.0,py));
          rails*=1.0-.84*underType;
          sheet+=side*exposure*(vec3(96.0,56.0,49.0)*rails+
                 vec3(43.0,12.0,10.0)*bell(railD,5.3)*(.40+.58*cloud)+
                 vec3(22.0,5.1,3.4)*bell((py-center)*ortho,35.0));
          sheet=mix(sheet,dyed,(0.73+0.21*faceWeight)*face*exposure);
          // One edge catches a pale reflection while the opposite edge carries the dyed material.
          float glint=front*front*(3.0-2.0*front);
          float focus=0.75+0.25*noise(vec2(flow/61.0-.19*time,11.2));
          float softA=(1.23+2.8*glint)*(.81+.45*fine), softB=(1.05+2.65*(1.0-glint))*(.82+.43*cloud);
          float rimA=bell(da,softA), rimB=bell(db,softB);
          vec3 reflA=mix(vec3(155,65,57),vec3(224,191,182),glint);
          vec3 reflB=mix(vec3(218,177,165),vec3(147,55,49),glint);
          sheet=mix(sheet,reflA,rimA*exposure*focus*.91);
          sheet=mix(sheet,reflB,rimB*exposure*focus*(1.0-.68*rimA)*.86);
          float silkThread = bell(da+sign(b-a)*1.7,.49)*glint+
                             bell(db-sign(b-a)*1.15,.53)*(1.0-glint);
          sheet+=silkThread*vec3(28.0,23.0,22.0)*exposure*(.62+.65*fine);
          float filament=bell(da-(3.0+7.5*cloud)*sin(angle+.25),.65);
          sheet+=filament*vec3(39.0,23.0,23.0)*glint*focus*exposure;
          sheet+=bell(db+2.7+6.0*fine,1.3)*vec3(18.0,5.0,5.4)*(1.0-glint)*exposure;
          col=mix(col,sheet,born);
        }
      }
      gl_FragColor=vec4(clamp(col/255.0,0.0,1.0),1.0);
    }
  `;
  const dustVertex =
    field +
    `
    attribute vec4 seed;
    uniform vec2 span;
    uniform float density;
    varying vec4 tint;
    varying float facet;
    void main(){
      bool mesh=seed.w<0.0, farDust=seed.w>1.0, thread=seed.w>2.0;
      float r=abs(seed.w);
      facet=mesh||farDust ? 0.0 : r;
      float u=seed.x;
      if(mesh) u+=.0038*seed.y*sin(.40*time+9.0*u+2.1*seed.y);
      else u+=.0065*sin(time*.32+11.0*u+6.0*seed.z);
      float a,b,angle,slope; fabric(W*u,a,b,angle,slope);
      float side=shoulderStrength(u);
      float y;
      float alpha;
      float size;
      if(mesh){
        float row=seed.y;
        y=gauze(u,a,b,row);
        float flash=.80+.20*cos(6.2*u-1.8*row-.54*time);
        alpha=(.17+.74*seed.z)*(.60+.40*side)*flash;
        size=2.05+2.8*sqrt(seed.z);
        tint=vec4(.95,.76+.09*seed.z,.68+.12*seed.z,alpha);
      }else if(thread){
        y=mix(a,b,seed.y);
        float glancing=pow(.5+.5*cos(angle+seed.y*4.0),2.0)*smoothstep(8.0,38.0,abs(a-b));
        alpha=side*(.06+.44*seed.z)*glancing;
        size=1.9+2.7*seed.z;
        tint=vec4(1.0,.78,.72,alpha);
      }else if(farDust){
        y=seed.y*H;
        alpha=(.04+.15*seed.z)*(.56+.44*sin(time*.40+seed.x*19.0));
        size=1.8+seed.z*3.6;
        tint=vec4(.72,.54,.48,alpha);
      }else{
        float gap=seed.y*seed.y*(72.0+48.0*side);
        y=min(a,b)-gap+11.0+5.2*sin(time*.57+seed.z*32.0);
        alpha=(.27+.69*seed.z)*(.26+.74*side)*(.82+.18*sin(time*.48+seed.y*29.0));
        size=1.45+4.2*pow(r,2.1);
        tint=vec4(.97,.71+.09*r,.65+.08*r,alpha);
      }
      tint.a*=smoothstep(0.0,.12,reveal-u);
      gl_PointSize=size*density;
      gl_Position=vec4(vec2(2.*u-1.,1.-2.*y/H)/span,0.,1.);
    }
  `;
  const dustFragment = `
    precision mediump float;
    varying vec4 tint;
    varying float facet;
    void main(){
      vec2 p=2.0*gl_PointCoord-1.0;
      p.x+=.25*p.y*facet;
      p.y*=1.0+.18*facet;
      float rr=dot(p,p);
      float beam=(1.0-smoothstep(.05,1.0,rr))*(.44+.56*exp(-3.8*rr));
      beam+=smoothstep(.86,1.0,facet)*.10*exp(-9.0*abs(p.x*p.y))*max(0.0,1.0-rr);
      gl_FragColor=vec4(tint.rgb,beam*tint.a);
    }
  `;
  function program(vertex: string, fragment: string) {
    const result = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ] as const) {
      const shader = gl.createShader(type);
      if (!shader) throw Error('WebGL shader unavailable');
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
        throw Error(gl.getShaderInfoLog(shader) ?? 'WebGL shader failed');
      gl.attachShader(result, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(result);
    if (!gl.getProgramParameter(result, gl.LINK_STATUS))
      throw Error(gl.getProgramInfoLog(result) ?? 'WebGL program failed');
    return result;
  }
  const surface = program(screenVertex, screenFragment);
  const dust = program(dustVertex, dustFragment);
  let state = 1421;
  const random = () =>
    (state = (Math.imul(1664525, state) + 1013904223) >>> 0) / 4294967296;
  const noise = new Uint8Array(256 * 256);
  for (let i = 0; i < noise.length; i++) noise[i] = Math.floor(random() * 256);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.LUMINANCE,
    256,
    256,
    0,
    gl.LUMINANCE,
    gl.UNSIGNED_BYTE,
    noise,
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const points: number[] = [];
  // Each triplet is the position and relative brightness of a glint in the supplied crop.
  function sampleGauze(encoded: string, start: number, end: number) {
    const bytes = atob(encoded);
    for (let i = 0; i < bytes.length; i += 3) {
      const x = bytes.charCodeAt(i) / 255,
        row = bytes.charCodeAt(i + 1) / 255;
      points.push(
        start + (end - start) * x,
        row,
        bytes.charCodeAt(i + 2) / 255,
        -1,
      );
    }
  }
  sampleGauze(
    'KEjVF0/NCxLKGCjILjnFIQ2/Nj+/Ggi9PV+6LWW3JzK0NmyxRn2vUUmvLB2sTFWsHW2sN0upEyKmBlumUGujISygEmigNYygFoWgKBedWE2dDUSdAg+aYViaCDeaEh6XK3uXLLSVQkuPYHuPTiCMQS6IOCiCFqSCF5SCenl/b49/QZN/H7R/QLt/L45/dUB8eqx8Wqt8zkh5HU95cm95ZZ55TqB5P5x5RhZ2bWZ2ipBzW5NzmddzRmxzKJpzV8dzQxRvSxtvQXdvOXBsZl9scMdsR5dsxiFpUyNpV3NpQA9majVmXitmNCJmH4pmZTJiTcFiA1ViZLFiMpxiFbliCXxiN7ZiWypfQENfgINfKc9fvhdc011cMgVcVydckM5cDYJcCKNcwhhYekNYbjlYW4NYJFlYyjpVa4hVDDlVOAdRcjxRiVJRwyNOTSZO6LBKdZ1KMchKSuNKUYlGCphG0jxDyDFDg05Dib5DZr1DXdZDdbJDH85DmPFD7cA/AxU/gro/jFY7Qdw7A0c7AjA3fUk3lF03Akw3WGs3HaM3TTszAyMzlKAzf+kzYNsvLOQvklorha0rn6gnIXMnB7kn',
    -0.002,
    0.312,
  );
  sampleGauze(
    'oXLqt2/Vo17KoJnIrYPFvZjFrrq3pbu3t4+3qmG3tC20w3+0iqC0vlSxmXGx2WOxzGyxsmuxokWvkbysgo6srZupurWmgKKmcqimvVejkaOjpZCjmtGgwDigioOgsUmgliWdmEuagqqam6Cao86XeriXqkuXl46XxN6VwRKVnbmVisyVjiuVeVWS2oeSrdKPqTyPrOaMi7yMkEeM0reMkYuM5pSMxz+MgXeMep2IkGCFqiWCa6Z/j3N/upx8iGl8cmJ8ckl50ph5c5R5ejB270R25VZ28pJ2seVz5C5ztL9zgF1zgslv2Dtvbwhsp+ps0dtsugxsdxVseoJsiFJsYghpfMxpgEhpybppxn9miEJm26dmX2RiZaRiz0ZihqNiem1iwqxfnjFfdLZfaI1f789cjhtcnhpcv+JYlg5YkspY/spYc31Ya29YnA1V8s9VctNV8nBVTghRJRdRiCxRjuFO6dFO+2JO5n9OXgpK7wxKzd5Kx9tK59VK9c1KgS5KbNNKSAhGMw5Gg+JGeUBGgrtGa1hGlnpGUQhDfAZDeNNDawc/i/c/39I/kto/aMI/yaI/bI0/Xqs/XpA/m+47t+E7lPM7ZnA7l/I33Ms3z2w3wZE3TAoz5NEz3UMzcsMz/ogzhQYvXkkvw8UvZwcrMQ8rluIryiMrgB4r0jErDSMne+QnfVEnWagn',
    0.697,
    1.015,
  );
  for (let i = 0; i < 570; i++)
    points.push(random(), random(), random(), 0.02 + 0.97 * random());
  for (let i = 0; i < 62; i++) points.push(random(), random(), random(), 2.0);
  for (let i = 0; i < 220; i++) points.push(random(), random(), random(), 3.0);
  function geometry(
    prog: WebGLProgram,
    name: string,
    stride: number,
    values: number[],
  ) {
    const buffer = gl.createBuffer(),
      location = gl.getAttribLocation(prog, name);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(values), gl.STATIC_DRAW);
    return () => {
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, stride, gl.FLOAT, false, 0, 0);
    };
  }
  const triangle = geometry(surface, 'position', 2, [-1, -1, 3, -1, -1, 3]);
  const motes = geometry(dust, 'seed', 4, points);
  const uniforms = (p: WebGLProgram) => ({
    time: gl.getUniformLocation(p, 'time'),
    reveal: gl.getUniformLocation(p, 'reveal'),
    density: gl.getUniformLocation(p, 'density'),
    atmosphere: gl.getUniformLocation(p, 'atmosphere'),
    span: gl.getUniformLocation(p, 'span'),
  });
  const face = uniforms(surface),
    specks = uniforms(dust);
  // The centre keeps its measured glints. Additional cloth gets the same local spacing on either side.
  const strip = 0.17;
  let stripCount = 0,
    vertexCount = points.length / 4;
  function extendParticles(count: number) {
    const extended = points.slice();
    for (let k = 0; k < count; k++) {
      for (let i = 0; i < points.length; i += 4) {
        const x = points[i],
          row = points[i + 1],
          brightness = points[i + 2],
          type = points[i + 3];
        if (x < 0 || x > 1 || (x >= strip && x <= 1 - strip)) continue;
        const right = x > 0.5,
          local = right ? 1 - x : x;
        const drift =
          0.073 * (k + 1) +
          0.012 * row * Math.sin(1.9 * k + 5 * row) +
          0.003 * Math.sin(3.6 * i + k);
        const distance = k * strip + ((local + drift) % strip);
        extended.push(right ? 1 + distance : -distance, row, brightness, type);
      }
    }
    motes();
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(extended), gl.STATIC_DRAW);
    stripCount = count;
    vertexCount = extended.length / 4;
  }
  return (t, front, light, spanX, spanY) => {
    const count = Math.max(0, Math.ceil(((spanX - 1) / 2 - 0.00001) / strip));
    if (count !== stripCount) extendParticles(count);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.disable(gl.BLEND);
    triangle();
    gl.uniform2f(face.span, spanX, spanY);
    gl.uniform1f(face.time, t);
    gl.uniform1f(face.reveal, front);
    gl.uniform1f(face.atmosphere, light);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (front <= (1 - spanX) / 2) return;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    motes();
    gl.uniform2f(specks.span, spanX, spanY);
    gl.uniform1f(specks.time, t);
    gl.uniform1f(specks.reveal, front);
    gl.uniform1f(specks.density, canvas.width / (1287 * spanX));
    gl.drawArrays(gl.POINTS, 0, vertexCount);
  };
}
