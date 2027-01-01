import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';

interface ThreeSceneProps {
  scrollProgressRef: MutableRefObject<number>;
  scrollVelocityRef: MutableRefObject<number>;
}

const monolithVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  float harmonic(vec3 p, float t) {
    return (
      sin(p.x * 1.9 + t * 0.7) * cos(p.y * 1.7 - t * 0.55) * sin(p.z * 2.1 + t * 0.45) +
      0.45 * sin(p.y * 3.8 + t * 1.15) * cos(p.z * 3.2 - t * 0.8)
    );
  }

  void main() {
    float n = harmonic(position, uTime);
    float disp = n * (0.1 + 0.045 * sin(uScroll * 3.14159));
    vec3 displaced = position + normal * disp;

    displaced.x += uPointer.x * 0.09 * sin(position.y + uTime * 0.5);
    displaced.y += uPointer.y * 0.09 * cos(position.x + uTime * 0.5);

    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    vNoise = n;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const monolithFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uBaseColor;
  uniform float uOpacity;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying float vNoise;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPos);

    float ndotv = max(dot(normal, viewDir), 0.0);
    float fresnel = pow(1.0 - ndotv, 2.2);
    float sharpRim = pow(1.0 - ndotv, 4.4);

    // Rich studio key + fill specular highlights
    vec3 keyLight = normalize(vec3(0.65, 0.85, 0.9));
    vec3 halfVec = normalize(keyLight + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 32.0);

    vec3 fillLight = normalize(vec3(-0.75, -0.4, 0.6));
    float fill = max(dot(normal, fillLight), 0.0) * 0.35;

    float irid = clamp(0.5 + 0.5 * vNoise + 0.25 * sin(uTime * 0.45), 0.0, 1.0);
    vec3 rimMix = mix(uColorPrimary, uColorSecondary, irid);

    vec3 color = uBaseColor * (0.55 + 0.85 * ndotv);
    color += rimMix * fill;
    color += rimMix * fresnel * 2.45;
    color += vec3(1.0, 0.97, 0.9) * sharpRim * 0.95;
    color += rimMix * spec * 1.25;

    float alpha = clamp((0.76 + fresnel * 0.24) * uOpacity, 0.0, 1.0);
    gl_FragColor = vec4(color, alpha);
  }
`;

const particleVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uVelocity;

  attribute float aScale;
  attribute float aPhase;

  varying float vAlpha;
  varying float vMix;

  void main() {
    vec3 pos = position;
    pos.y += sin(uTime * 0.3 + aPhase) * 0.42;
    pos.x += cos(uTime * 0.24 + aPhase * 1.3) * 0.3;
    pos.y += clamp(uVelocity * 0.06, -0.8, 0.8);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depth = max(1.0, -mvPosition.z);
    gl_PointSize = aScale * uPixelRatio * (56.0 / depth);
    vAlpha = clamp(1.2 - depth / 22.0, 0.22, 0.95);
    vMix = 0.5 + 0.5 * sin(aPhase + uTime * 0.4);
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;

  varying float vAlpha;
  varying float vMix;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    float glow = pow(1.0 - dist * 2.0, 1.85);
    vec3 col = mix(uColorA, uColorB, vMix);
    gl_FragColor = vec4(col, glow * vAlpha * 0.95);
  }
`;

export function ThreeScene({ scrollProgressRef, scrollVelocityRef }: ThreeSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 80);
    camera.position.set(0, 0, 8.6);

    const group = new THREE.Group();
    scene.add(group);

    // 1. Centerpiece Monolith (high-segment TorusKnot with vibrant Fresnel shader)
    const knotGeo = new THREE.TorusKnotGeometry(1.85, 0.52, 200, 36, 2, 3);
    const knotMat = new THREE.ShaderMaterial({
      vertexShader: monolithVertexShader,
      fragmentShader: monolithFragmentShader,
      transparent: true,
      depthWrite: true,
      uniforms: {
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
        uColorPrimary: { value: new THREE.Color('#f59e0b') },
        uColorSecondary: { value: new THREE.Color('#fb923c') },
        uBaseColor: { value: new THREE.Color('#271a0f') },
        uOpacity: { value: 1.0 },
      },
    });
    const monolith = new THREE.Mesh(knotGeo, knotMat);
    group.add(monolith);

    // 2. Luminous orbital rings
    const ringGeoA = new THREE.TorusGeometry(3.45, 0.016, 14, 180);
    const ringMatA = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#fbbf24'),
      transparent: true,
      opacity: 0.36,
    });
    const ringA = new THREE.Mesh(ringGeoA, ringMatA);
    ringA.rotation.x = Math.PI * 0.36;
    ringA.rotation.y = Math.PI * 0.14;
    group.add(ringA);

    const ringGeoB = new THREE.TorusGeometry(4.35, 0.012, 14, 190);
    const ringMatB = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#818cf8'),
      transparent: true,
      opacity: 0.26,
    });
    const ringB = new THREE.Mesh(ringGeoB, ringMatB);
    ringB.rotation.x = -Math.PI * 0.28;
    ringB.rotation.z = Math.PI * 0.22;
    group.add(ringB);

    // 3. Ambient Particle Field (2,200 glowing particles)
    const particleCount = 2200;
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const radius = 3.2 + Math.random() * 14.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta) * 1.35;
      positions[i3 + 1] = radius * Math.cos(phi) * 0.9;
      positions[i3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 2.0;

      scales[i] = 0.7 + Math.random() * 2.3;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
    particleGeo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pixelRatio },
        uVelocity: { value: 0 },
        uColorA: { value: new THREE.Color('#fbbf24') },
        uColorB: { value: new THREE.Color('#fb923c') },
      },
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Color choreography keyframes (warm -> cool -> warm)
    const warmPrimary = new THREE.Color('#fbbf24');
    const warmSecondary = new THREE.Color('#f97316');
    const warmBase = new THREE.Color('#2a1a0d');

    const coolPrimary = new THREE.Color('#818cf8');
    const coolSecondary = new THREE.Color('#38bdf8');
    const coolBase = new THREE.Color('#111b3b');

    const finalePrimary = new THREE.Color('#fbbf24');
    const finaleSecondary = new THREE.Color('#ef4444');
    const finaleBase = new THREE.Color('#29150d');

    const tmpColorA = new THREE.Color();
    const tmpColorB = new THREE.Color();
    const tmpBase = new THREE.Color();

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    let smoothedScroll = scrollProgressRef.current;

    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const pr = Math.min(window.devicePixelRatio || 1, 2);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(pr);
      renderer.setSize(w, h);
      particleMat.uniforms.uPixelRatio.value = pr;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const elapsed = prefersReducedMotion ? 0 : clock.getElapsedTime();

      pointerCurrent.lerp(pointerTarget, 0.045);
      smoothedScroll += (scrollProgressRef.current - smoothedScroll) * 0.06;

      if (smoothedScroll < 0.35) {
        const t = THREE.MathUtils.smoothstep(smoothedScroll, 0.08, 0.35);
        tmpColorA.copy(warmPrimary).lerp(coolPrimary, t);
        tmpColorB.copy(warmSecondary).lerp(coolSecondary, t);
        tmpBase.copy(warmBase).lerp(coolBase, t);
      } else if (smoothedScroll < 0.68) {
        tmpColorA.copy(coolPrimary);
        tmpColorB.copy(coolSecondary);
        tmpBase.copy(coolBase);
      } else {
        const t = THREE.MathUtils.smoothstep(smoothedScroll, 0.68, 0.94);
        tmpColorA.copy(coolPrimary).lerp(finalePrimary, t);
        tmpColorB.copy(coolSecondary).lerp(finaleSecondary, t);
        tmpBase.copy(coolBase).lerp(finaleBase, t);
      }

      knotMat.uniforms.uTime.value = elapsed;
      knotMat.uniforms.uScroll.value = smoothedScroll;
      knotMat.uniforms.uPointer.value.copy(pointerCurrent);
      knotMat.uniforms.uColorPrimary.value.copy(tmpColorA);
      knotMat.uniforms.uColorSecondary.value.copy(tmpColorB);
      knotMat.uniforms.uBaseColor.value.copy(tmpBase);

      const heroFactor = 1.0 - THREE.MathUtils.smoothstep(smoothedScroll, 0.06, 0.28);
      const finaleFactor = THREE.MathUtils.smoothstep(smoothedScroll, 0.76, 0.98);
      knotMat.uniforms.uOpacity.value = 0.48 + 0.34 * Math.max(heroFactor, finaleFactor * 0.85);

      ringMatA.color.copy(tmpColorA);
      ringMatA.opacity = 0.22 + 0.16 * Math.max(heroFactor, finaleFactor);
      ringMatB.color.copy(tmpColorB);
      ringMatB.opacity = 0.16 + 0.14 * (1.0 - heroFactor * 0.3);

      particleMat.uniforms.uTime.value = elapsed;
      particleMat.uniforms.uVelocity.value = scrollVelocityRef.current;
      particleMat.uniforms.uColorA.value.copy(tmpColorA);
      particleMat.uniforms.uColorB.value.copy(tmpColorB);

      const targetX = Math.sin(smoothedScroll * Math.PI * 1.9) * 2.15 + pointerCurrent.x * 0.45;
      const targetY = Math.cos(smoothedScroll * Math.PI * 2.1) * 0.45 + pointerCurrent.y * 0.35;
      const targetScale = 0.74 + 0.28 * Math.max(heroFactor, finaleFactor * 0.85);

      group.position.x += (targetX - group.position.x) * 0.05;
      group.position.y += (targetY - group.position.y) * 0.05;
      group.scale.setScalar(group.scale.x + (targetScale - group.scale.x) * 0.05);

      monolith.rotation.x = elapsed * 0.14 + smoothedScroll * 2.2 + pointerCurrent.y * 0.2;
      monolith.rotation.y = elapsed * 0.22 + smoothedScroll * 3.1 + pointerCurrent.x * 0.25;

      ringA.rotation.z = elapsed * 0.08 + smoothedScroll * 1.5;
      ringB.rotation.y = -elapsed * 0.11 - smoothedScroll * 1.2;

      particles.rotation.y = elapsed * 0.018 + pointerCurrent.x * 0.08;
      particles.rotation.x = pointerCurrent.y * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);

      knotGeo.dispose();
      knotMat.dispose();
      ringGeoA.dispose();
      ringMatA.dispose();
      ringGeoB.dispose();
      ringMatB.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef, scrollVelocityRef]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(245, 158, 11, 0.24) 0%, rgba(16, 18, 34, 0.35) 42%, #070709 84%)',
        }}
      />
      {fallbackMode && (
        <div
          className="absolute left-1/2 top-1/3 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
          style={{
            background:
              'conic-gradient(from 90deg, rgba(245,158,11,0.42), rgba(99,102,241,0.36), rgba(56,189,248,0.28), rgba(245,158,11,0.42))',
          }}
        />
      )}
      <div ref={containerRef} className="absolute inset-0 h-full w-full" />
      {/* Soft edge vignette so WebGL centerpiece shines brightly while edges frame typography */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(7,7,9,0.0) 0%, rgba(7,7,9,0.28) 65%, rgba(7,7,9,0.72) 100%)',
        }}
      />
    </div>
  );
}
