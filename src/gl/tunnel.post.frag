// Pass 2: redraw each cell as an LED dot (MODE 0), a 5x5 ASCII glyph (MODE 1) or an
// ink halftone dot (MODE 2), then scanlines and film grain.
// Ported from krishanu-concept-reel.html (POST).
precision highp float;
uniform sampler2D X;
uniform vec2 G;
uniform float CS;
uniform float MODE;
uniform float T;

float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ch(float g,vec2 p){p=floor(p*vec2(4.,-4.)+2.5);if(clamp(p.x,0.,4.)==p.x&&clamp(p.y,0.,4.)==p.y){if(int(mod(g/exp2(p.x+5.*p.y),2.))==1)return 1.;}return 0.;}

void main(){
  vec2 fc=gl_FragCoord.xy;vec2 cell=floor(fc/CS);
  vec4 v=texture2D(X,(cell+.5)/G);
  float L=smoothstep(.04,.6,v.a);vec3 col;vec2 lp=(fc-(cell+.5)*CS)/CS;
  if(MODE<.5){
    L=smoothstep(.22,.9,v.a);float r=.48*sqrt(L);float dd=length(lp);
    vec3 led=mix(vec3(1.,.77,.24),vec3(1.,.2,.55),smoothstep(.2,.9,v.r-v.b+.5));
    col=led*(smoothstep(r,r-.1,dd)*(.25+L*1.6)+.25*exp(-dd*5.)*L)+vec3(.01);
  }else if(MODE<1.5){
    float g=0.;if(L>.08)g=4096.;if(L>.16)g=65600.;if(L>.26)g=332772.;if(L>.36)g=15255086.;if(L>.46)g=23385164.;if(L>.58)g=15252014.;if(L>.7)g=13199452.;if(L>.82)g=11512810.;
    vec2 p=mod(fc/(CS*.5),2.)-1.;
    col=v.rgb*(.4+1.6*L)*ch(g,p)+vec3(.015,0.,.03);
  }else{
    float dd=length(lp);float ink=smoothstep(.07,0.,dd-.66*sqrt(L));
    col=mix(vec3(.95,.945,.93),vec3(.05),ink);
  }
  col*=.93+.07*sin(fc.y*1.6);
  col+=(h(fc+fract(T)*91.)-.5)*.08;
  gl_FragColor=vec4(col,1.);
}
