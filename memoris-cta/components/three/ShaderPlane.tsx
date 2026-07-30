'use client'

/**
 * ShaderPlane — Full-screen animated gradient + simplex noise.
 * Custom fragment shader: warm white gradient, soft noise distortion.
 * Mouse-reactive light tint via uMouse uniform.
 *
 * Uniforms: uTime, uMouse, uResolution
 */

import { useRef, useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'

const vertexShader = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`

const fragmentShader = `
uniform float uTime;
uniform vec2 uMouse;
uniform vec2 uResolution;
varying vec2 vUv;

// Simple value noise
float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f); // smoothstep
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

void main() {
  vec2 uv = vUv;

  // Soft animated noise
  float n = noise(uv * 3.0 + uTime * 0.08);
  float n2 = noise(uv * 6.0 - uTime * 0.04);
  float combinedNoise = n * 0.6 + n2 * 0.4;

  // Warm white base — slightly warm toward bottom-right
  vec3 baseColor = vec3(1.0, 0.995, 0.99);
  vec3 warmTint = vec3(1.0, 0.97, 0.95);

  // Gradient from cool top-left to warm bottom-right
  float gradient = vUv.x * 0.3 + vUv.y * 0.3;
  vec3 color = mix(baseColor, warmTint, gradient);

  // Subtle noise variation (very gentle — not visible, just textural)
  color += (combinedNoise - 0.5) * 0.008;

  // Mouse-reactive light blob (Signal Orange tint at 2% max)
  float mouseDist = distance(vUv, uMouse);
  float mouseLight = smoothstep(0.5, 0.0, mouseDist) * 0.02;
  color += vec3(mouseLight * 0.97, mouseLight * 0.23, mouseLight * 0.13);

  gl_FragColor = vec4(color, 1.0);
}
`

export default function ShaderPlane() {
  const meshRef = useRef<THREE.Mesh>(null)
  const materialRef = useRef<THREE.ShaderMaterial>(null)
  const { size } = useThree()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
    }),
    [] // eslint-disable-line react-hooks/exhaustive-deps
  )

  useFrame(({ pointer, clock }) => {
    if (!materialRef.current) return
    materialRef.current.uniforms.uTime.value = clock.elapsedTime
    // Lerp mouse position for inertia
    const mu = materialRef.current.uniforms.uMouse.value as THREE.Vector2
    mu.x += (pointer.x * 0.5 + 0.5 - mu.x) * 0.04
    mu.y += (pointer.y * 0.5 + 0.5 - mu.y) * 0.04
  })

  return (
    <mesh ref={meshRef}>
      {/* 2x2 plane fills orthographic camera at zoom=1 */}
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}
