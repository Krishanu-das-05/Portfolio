const cv = $('gl'), gl = cv.getContext('webgl', { antialias: false, preserveDrawingBuffer: true });
const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const SCENE = `precision highp float;uniform vec2 G;uniform float T;uniform float S;uniform float K;uniform float HUE;uniform vec2 M;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}float gy(vec3 p){return dot(sin(p),cos(p.zxy));}
float map(vec3 p){vec3 q=p;q.xy*=r2(q.z*.12+T*.05);float seg=6.+floor(S*6.);float a=atan(q.y,q.x);float k=6.2831/seg;a=mod(a,k)-k*.5;q.xy=vec2(cos(a),sin(a))*length(q.xy);
float pulse=exp(-K*3.)*.6;return 2.5+pulse-length(q.xy)+gy(q*1.6)*.36+gy(q*3.7+T*.3)*.07;}
vec3 pal(float t){return .55+.45*cos(6.2831*(t+vec3(0.,.33,.67)));}
void main(){vec2 uv=(gl_FragCoord.xy-.5*G)/G.y;float z=T*1.6+S*70.;vec3 ro=vec3(0.,0.,z);vec3 rd=normalize(vec3(uv,1.25));rd.xz*=r2(M.x*.55);rd.yz*=r2(-M.y*.4);rd.xy*=r2(T*.07);
float t=.1,d,glow=0.;vec3 p;for(int i=0;i<72;i++){p=ro+rd*t;d=map(p);glow+=.005/(.04+abs(d));if(abs(d)<.002||t>24.)break;t+=d*.6;}
vec2 e=vec2(.01,0.);vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
float dif=clamp(dot(n,normalize(vec3(.4,.6,-.7))),0.,1.);float ring=smoothstep(.45,.5,abs(fract(p.z*.2-T*.25)-.5));float fog=exp(-t*.11);
vec3 base=pal(p.z*.035+HUE+T*.02);float cl=smoothstep(.38,.48,abs(fract(gy(p*1.6)*2.5+T*.4)-.5));vec3 col=base*(.04+dif*.22+cl*(.9+exp(-K*2.5)*.8))*fog+pal(HUE+.5)*ring*(1.+exp(-K*2.5)*2.5)*fog+base*glow*.006;col+=vec3(1.)*exp(-K*6.)*.35;
float L=pow(clamp(dot(col,vec3(.3,.5,.2))*1.2,0.,1.),1.3);gl_FragColor=vec4(clamp(col,0.,1.),L);}`;
const POST = `precision highp float;uniform sampler2D X;uniform vec2 G;uniform float CS;uniform float MODE;uniform float T;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ch(float g,vec2 p){p=floor(p*vec2(4.,-4.)+2.5);if(clamp(p.x,0.,4.)==p.x&&clamp(p.y,0.,4.)==p.y){if(int(mod(g/exp2(p.x+5.*p.y),2.))==1)return 1.;}return 0.;}
void main(){vec2 fc=gl_FragCoord.xy;vec2 cell=floor(fc/CS);vec4 v=texture2D(X,(cell+.5)/G);float L=smoothstep(.04,.6,v.a);vec3 col;vec2 lp=(fc-(cell+.5)*CS)/CS;
if(MODE<.5){L=smoothstep(.22,.9,v.a);float r=.48*sqrt(L);float dd=length(lp);vec3 led=mix(vec3(1.,.77,.24),vec3(1.,.2,.55),smoothstep(.2,.9,v.r-v.b+.5));col=led*(smoothstep(r,r-.1,dd)*(.25+L*1.6)+.25*exp(-dd*5.)*L)+vec3(.01);}
else if(MODE<1.5){float g=0.;if(L>.08)g=4096.;if(L>.16)g=65600.;if(L>.26)g=332772.;if(L>.36)g=15255086.;if(L>.46)g=23385164.;if(L>.58)g=15252014.;if(L>.7)g=13199452.;if(L>.82)g=11512810.;
vec2 p=mod(fc/(CS*.5),2.)-1.;col=v.rgb*(.4+1.6*L)*ch(g,p)+vec3(.015,0.,.03);}
else{float dd=length(lp);float ink=smoothstep(.07,0.,dd-.66*sqrt(L));col=mix(vec3(.95,.945,.93),vec3(.05),ink);}
col*=.93+.07*sin(fc.y*1.6);col+=(h(fc+fract(T)*91.)-.5)*.08;gl_FragColor=vec4(col,1.);}`;
let P1, P2, tex, fb, gw = 0, gh = 0;
function mk(fs) { const s = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; }; const p = gl.createProgram(); gl.attachShader(p, s(gl.VERTEX_SHADER, VS)); gl.attachShader(p, s(gl.FRAGMENT_SHADER, fs)); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p); return p; }
if (gl) { P1 = mk(SCENE); P2 = mk(POST); const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); tex = gl.createTexture(); fb = gl.createFramebuffer(); }
const U = (p, n) => gl.getUniformLocation(p, n);
function drawTunnel(T, o) {
  if (!gl) return; const w = cv.width, hh = cv.height, cs = ({ 0: 14, 1: 8, 2: 7 })[o.mode];
  const nw = Math.ceil(w / cs), nh = Math.ceil(hh / cs);
  if (nw !== gw || nh !== gh) { gw = nw; gh = nh; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gw, gh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST)); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach((k) => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); }
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, gw, gh); gl.useProgram(P1);
  gl.uniform2f(U(P1, 'G'), gw, gh); gl.uniform1f(U(P1, 'T'), T); gl.uniform1f(U(P1, 'S'), o.s); gl.uniform1f(U(P1, 'K'), o.k); gl.uniform1f(U(P1, 'HUE'), o.hue); gl.uniform2f(U(P1, 'M'), o.mx, o.my);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, hh); gl.useProgram(P2); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.uniform1i(U(P2, 'X'), 0);
  gl.uniform2f(U(P2, 'G'), gw, gh); gl.uniform1f(U(P2, 'CS'), cs); gl.uniform1f(U(P2, 'MODE'), o.mode); gl.uniform1f(U(P2, 'T'), T);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

