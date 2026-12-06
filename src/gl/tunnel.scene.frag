// Pass 1: twisted, kaleidoscope-folded tube with gyroid walls, one texel per cell.
// Ported from krishanu-concept-reel.html (SCENE). Output: colour in RGB, luminance in alpha.
precision highp float;
uniform vec2 G;
uniform float T;
uniform float S;
uniform float K;
uniform float HUE;
uniform vec2 M;

mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float gy(vec3 p){return dot(sin(p),cos(p.zxy));}

float map(vec3 p){
  vec3 q=p;q.xy*=r2(q.z*.12+T*.05);
  float seg=6.+floor(S*6.);
  float a=atan(q.y,q.x);float k=6.2831/seg;a=mod(a,k)-k*.5;
  q.xy=vec2(cos(a),sin(a))*length(q.xy);
  float pulse=exp(-K*3.)*.6;
  return 2.5+pulse-length(q.xy)+gy(q*1.6)*.36+gy(q*3.7+T*.3)*.07;
}

vec3 pal(float t){return .55+.45*cos(6.2831*(t+vec3(0.,.33,.67)));}

void main(){
  vec2 uv=(gl_FragCoord.xy-.5*G)/G.y;
  float z=T*1.6+S*70.;
  vec3 ro=vec3(0.,0.,z);
  vec3 rd=normalize(vec3(uv,1.25));
  rd.xz*=r2(M.x*.55);rd.yz*=r2(-M.y*.4);rd.xy*=r2(T*.07);

  float t=.1,d,glow=0.;vec3 p;
  for(int i=0;i<72;i++){p=ro+rd*t;d=map(p);glow+=.005/(.04+abs(d));if(abs(d)<.002||t>24.)break;t+=d*.6;}

  vec2 e=vec2(.01,0.);
  vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
  float dif=clamp(dot(n,normalize(vec3(.4,.6,-.7))),0.,1.);
  // Ring and contour masks: smoothstep(.45,.5,abs(fract(x)-.5)). The inverted form floods the screen.
  float ring=smoothstep(.45,.5,abs(fract(p.z*.2-T*.25)-.5));
  float fog=exp(-t*.11);

  vec3 base=pal(p.z*.035+HUE+T*.02);
  float cl=smoothstep(.38,.48,abs(fract(gy(p*1.6)*2.5+T*.4)-.5));
  vec3 col=base*(.04+dif*.22+cl*(.9+exp(-K*2.5)*.8))*fog+pal(HUE+.5)*ring*(1.+exp(-K*2.5)*2.5)*fog+base*glow*.006;
  col+=vec3(1.)*exp(-K*6.)*.35;

  float L=pow(clamp(dot(col,vec3(.3,.5,.2))*1.2,0.,1.),1.3);
  gl_FragColor=vec4(clamp(col,0.,1.),L);
}
