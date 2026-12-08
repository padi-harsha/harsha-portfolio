import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeMode } from '../../hooks/useTheme';
import { SYSTEM_LAYERS } from '../../data/systemLayers';

interface ArchitectureSculptureProps {
  theme: ThemeMode;
  activeLayerId: string;
  onSelectLayer: (id: string) => void;
  scrollProgress: React.MutableRefObject<number>;
  reducedMotion: boolean;
  lowPower: boolean;
}

export default function ArchitectureSculpture({
  theme,
  activeLayerId,
  onSelectLayer,
  scrollProgress,
  reducedMotion,
  lowPower,
}: ArchitectureSculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const stackRef = useRef<THREE.Group>(null);
  const pulsesRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const pointerSmooth = useRef({ x: 0, y: 0 });

  const { viewport } = useThree();
  const isCompact = viewport.width < 5.2;

  const layerBasePositions = useMemo(
    () => [
      { y: 1.05, rotY: 0.14, width: 1.95, depth: 1.45 },
      { y: 0.35, rotY: -0.08, width: 2.1, depth: 1.55 },
      { y: -0.35, rotY: 0.08, width: 2.25, depth: 1.65 },
      { y: -1.05, rotY: -0.14, width: 2.4, depth: 1.75 },
    ],
    []
  );

  const conduitCurve = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.75, 1.05, 0.48),
        new THREE.Vector3(1.18, 0.52, 0.62),
        new THREE.Vector3(0.92, 0.0, -0.45),
        new THREE.Vector3(-0.88, -0.52, 0.58),
        new THREE.Vector3(0.65, -1.05, 0.42),
      ]),
    []
  );

  const conduitGeo = useMemo(
    () => new THREE.TubeGeometry(conduitCurve, lowPower ? 36 : 64, 0.025, 10, false),
    [conduitCurve, lowPower]
  );

  const pulseConfigs = useMemo(
    () => [
      { offset: 0.0, speed: 0.24, color: '#6B8E7B' },
      { offset: 0.33, speed: 0.24, color: '#B86443' },
      { offset: 0.66, speed: 0.24, color: '#F1E9D2' },
    ],
    []
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!rootRef.current) return;

    const scale = isCompact ? 0.72 : 0.92;
    rootRef.current.scale.setScalar(scale);

    const scroll = scrollProgress.current;

    if (!reducedMotion) {
      pointerSmooth.current.x = THREE.MathUtils.lerp(
        pointerSmooth.current.x,
        state.pointer.x * 0.32,
        dt * 4
      );
      pointerSmooth.current.y = THREE.MathUtils.lerp(
        pointerSmooth.current.y,
        state.pointer.y * 0.2,
        dt * 4
      );

      rootRef.current.rotation.y =
        0.38 + pointerSmooth.current.x + Math.sin(state.clock.elapsedTime * 0.35) * 0.14 + scroll * 0.55;
      rootRef.current.rotation.x = 0.24 - pointerSmooth.current.y + scroll * 0.22;

      if (ringRef.current) {
        ringRef.current.rotation.z += dt * 0.2;
      }

      if (stackRef.current) {
        stackRef.current.children.forEach((child, idx) => {
          const spec = SYSTEM_LAYERS[idx];
          const base = layerBasePositions[idx];
          if (!spec || !base) return;
          const isSelected = spec.id === activeLayerId;
          const explosion = (1.5 - idx) * scroll * 0.36;
          const targetY = base.y + explosion + (isSelected ? 0.06 : 0);
          child.position.y = THREE.MathUtils.lerp(child.position.y, targetY, dt * 6);
          const targetScale = isSelected ? 1.06 : 1.0;
          child.scale.lerp(new THREE.Vector3(targetScale, 1, targetScale), dt * 6);
        });
      }

      if (pulsesRef.current) {
        const elapsed = state.clock.elapsedTime;
        pulsesRef.current.children.forEach((pulseMesh, idx) => {
          const cfg = pulseConfigs[idx];
          if (!cfg) return;
          const t = (elapsed * cfg.speed + cfg.offset) % 1;
          const point = conduitCurve.getPointAt(t);
          pulseMesh.position.copy(point);
        });
      }
    }
  });

  const slabBaseColor = theme === 'dark' ? '#1B2E29' : '#FAF7EF';
  const railColor = theme === 'dark' ? '#3B5C51' : '#B7C9B1';

  return (
    <>
      <ambientLight intensity={theme === 'dark' ? 0.72 : 0.92} />
      <directionalLight
        position={[5, 8, 6]}
        intensity={theme === 'dark' ? 1.85 : 1.65}
        color="#F1E9D2"
        castShadow={!lowPower}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-5, 2, -4]} intensity={0.95} color="#6B8E7B" />
      <pointLight position={[3, -3, 3]} intensity={1.1} distance={12} color="#B86443" />

      <group ref={rootRef} position={[0, 0.05, 0]}>
        <mesh position={[-0.95, 0, -0.58]}>
          <cylinderGeometry args={[0.04, 0.04, 2.75, 16]} />
          <meshStandardMaterial color={railColor} roughness={0.38} metalness={0.55} />
        </mesh>
        <mesh position={[0.95, 0, -0.58]}>
          <cylinderGeometry args={[0.04, 0.04, 2.75, 16]} />
          <meshStandardMaterial color={railColor} roughness={0.38} metalness={0.55} />
        </mesh>

        <group ref={stackRef}>
          {SYSTEM_LAYERS.map((layer, idx) => {
            const base = layerBasePositions[idx];
            const isSelected = layer.id === activeLayerId;
            return (
              <group
                key={layer.id}
                position={[0, base.y, 0]}
                rotation={[0, base.rotY, 0]}
                onPointerOver={(e) => {
                  e.stopPropagation();
                  onSelectLayer(layer.id);
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectLayer(layer.id);
                }}
              >
                <mesh castShadow={!lowPower} receiveShadow={!lowPower}>
                  <boxGeometry args={[base.width, 0.16, base.depth]} />
                  <meshStandardMaterial color={slabBaseColor} roughness={0.52} metalness={0.14} />
                </mesh>

                <mesh position={[0, 0, base.depth / 2 + 0.025]}>
                  <boxGeometry args={[base.width * 0.92, 0.08, 0.05]} />
                  <meshStandardMaterial color={layer.color} roughness={0.34} metalness={0.32} />
                </mesh>

                <mesh position={[-base.width * 0.25, 0.13, 0.12]} castShadow={!lowPower}>
                  <boxGeometry args={[0.52, 0.1, 0.42]} />
                  <meshStandardMaterial
                    color={isSelected ? layer.color : railColor}
                    roughness={0.4}
                    metalness={0.35}
                  />
                </mesh>
                <mesh position={[base.width * 0.22, 0.13, -0.1]} castShadow={!lowPower}>
                  <boxGeometry args={[0.38, 0.1, 0.38]} />
                  <meshStandardMaterial color={layer.color} roughness={0.35} metalness={0.32} />
                </mesh>
              </group>
            );
          })}
        </group>

        <mesh geometry={conduitGeo}>
          <meshStandardMaterial color={railColor} roughness={0.32} metalness={0.62} />
        </mesh>

        <group ref={pulsesRef}>
          {pulseConfigs.map((cfg, i) => (
            <mesh key={i}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial color={cfg.color} roughness={0.28} metalness={0.25} />
            </mesh>
          ))}
        </group>

        <mesh ref={ringRef} rotation={[1.18, 0.2, 0]}>
          <torusGeometry args={[1.86, 0.02, 14, lowPower ? 48 : 80]} />
          <meshStandardMaterial color="#6B8E7B" roughness={0.3} metalness={0.72} />
        </mesh>
      </group>
    </>
  );
}
