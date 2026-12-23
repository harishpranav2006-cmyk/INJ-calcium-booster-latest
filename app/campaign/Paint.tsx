import { Canvas, useFrame } from "@react-three/fiber";
import { ScreenQuad } from "@react-three/drei/core/ScreenQuad";
import { useEffect, useRef, useState } from "react";
import { type ShaderMaterial, Vector2, Vector3 } from "three";
import type { Light } from "./FluidCanvasBackground";

const fragmentShader = `
uniform vec2 resolution,pointer;
uniform float time,progress,intensity,phase;
uniform vec3 palette[9];
float hash(vec2 v){
 vec3 p=fract(v.xyx*.1031);
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float noise(vec2 v){
 vec2 f=fract(v),i=floor(v);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
void main(){
 vec2 uv=gl_FragCoord.xy/resolution;
 vec3 midnight=palette[0],deep=palette[1],forest=palette[2],emerald=palette[3];
 vec3 teal=palette[4],sage=palette[5],gold=palette[6],cream=palette[7];
 float t=time*.095;
 vec2 p=uv+pointer*.035+vec2(0.,progress*.1);
 vec2 flow=vec2(noise(p*2.5+t),noise(p*3.1-t))-.5;
 vec2 q=p+.26*flow;
 float silk=noise(q*4.5+flow*.7+t);
 float fold=q.y-.47+.23*sin(q.x*5.6+t)+.085*sin(q.x*10.-t)+.085*silk;
 float ribbon=exp(-abs(fold)*5.4);
 float crest=exp(-abs(fold+.018*sin(21.*fold+t))*22.);
 vec3 dye=mix(emerald,teal,smoothstep(.18,.83,q.x));
 vec3 base=mix(midnight,deep,.22+.42*silk);
 base=mix(base,forest,.25*(1.-uv.x)*phase);
 base=mix(base,dye,(.26+.54*ribbon+.13*crest)*intensity);
 base=mix(base,sage,.095*crest*silk);
 // Use the jar's height as the reference for the studio light.
 vec2 pos=(uv-vec2(.5,.52)+pointer*.023)*vec2(resolution.x/resolution.y,1.);
 float lamp=exp(-dot(pos*vec2(4.5,2.45),pos*vec2(4.5,2.45)));
 float core=exp(-dot(pos,pos)*21.);
 float warmth=clamp((.85*lamp+.24*core)*phase*intensity,0.,1.);
 vec3 rgb=mix(base,mix(gold,mix(cream,palette[8],.12),core),warmth);
 rgb=mix(rgb,gold,.19*exp(-abs(fold+.31)*12.)*phase);
 float vignette=smoothstep(.12,.69,length((uv-.5)*vec2(1.,1.18)));
 rgb=mix(rgb,midnight,.73*vignette+.09*progress);
 rgb+=.027*(hash(gl_FragCoord.xy)-.5);
 gl_FragColor=vec4(rgb,1.);
}`;
function Surface({ light }: { light: Light }) {
  const [uniforms] = useState(() => ({
    resolution: { value: new Vector2() },
    pointer: { value: new Vector2() },
    time: { value: 0 },
    progress: { value: 0 },
    intensity: { value: 1 },
    phase: { value: 1 },
    palette: {
      value: [
        0x092619, 0x103c20, 0x164526, 0x387536, 0x1e5a39, 0xb6cba6, 0xf9cc50,
        0xfffaf0, 0xfafaf5,
      ].map((n) =>
        new Vector3(n >> 16, (n >> 8) & 255, n & 255).divideScalar(255),
      ),
    },
  }));
  const material = useRef<ShaderMaterial>(null);
  useFrame(({ gl }, dt) => {
    if (!material.current) return;
    const uniforms = material.current.uniforms;
    gl.getDrawingBufferSize(uniforms.resolution.value);
    uniforms.time.value += Math.min(0.08, dt);
    uniforms.progress.value = Math.min(1, window.scrollY / innerHeight);
    uniforms.intensity.value = light.intensity;
    uniforms.phase.value = light.phase;
  });
  useEffect(() => {
    function move(e: PointerEvent) {
      material.current?.uniforms.pointer.value.set(
        e.clientX / innerWidth - 0.5,
        0.5 - e.clientY / innerHeight,
      );
    }
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <ScreenQuad>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader="void main(){gl_Position=vec4(position.xy,0.,1.);}"
        fragmentShader={fragmentShader}
        depthTest={false}
        depthWrite={false}
      />
    </ScreenQuad>
  );
}
export default function Paint({
  active,
  light,
}: {
  active: boolean;
  light: Light;
}) {
  return (
    <Canvas
      dpr={[0.65, 1]}
      gl={{ antialias: false, powerPreference: "low-power" }}
      frameloop={active ? "always" : "never"}
      fallback={null}
    >
      <Surface light={light} />
    </Canvas>
  );
}
