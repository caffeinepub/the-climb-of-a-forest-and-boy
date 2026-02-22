import { useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { gameTheme } from '../../styles/gameTheme';
import { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface ForestEnvironmentProps {
  deviceCapabilities: DeviceCapabilities;
}

export function ForestEnvironment({ deviceCapabilities }: ForestEnvironmentProps) {
  // Load forest background
  const backgroundTexture = useLoader(THREE.TextureLoader, '/assets/generated/forest-background.dim_1920x1080.png');

  const treeCount = deviceCapabilities.treeCount;
  const cylinderSegments = deviceCapabilities.meshDetail === 'low' ? 6 : 8;
  const coneSegments = deviceCapabilities.meshDetail === 'low' ? 6 : 8;

  return (
    <>
      {/* Background sphere with forest texture */}
      <mesh>
        <sphereGeometry args={[50, deviceCapabilities.meshDetail === 'low' ? 16 : 32, deviceCapabilities.meshDetail === 'low' ? 16 : 32]} />
        <meshBasicMaterial map={backgroundTexture} side={THREE.BackSide} />
      </mesh>

      {/* Trees around the climbing path */}
      {Array.from({ length: treeCount }).map((_, i) => {
        const angle = (i / treeCount) * Math.PI * 2;
        const radius = 8;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const height = 15 + Math.random() * 10;

        return (
          <group key={i} position={[x, height / 2, z]}>
            {/* Tree trunk */}
            <mesh castShadow={deviceCapabilities.enableShadows}>
              <cylinderGeometry args={[0.5, 0.6, height, cylinderSegments]} />
              <meshStandardMaterial color={gameTheme.three.platformLight} />
            </mesh>
            {/* Tree foliage */}
            <mesh position={[0, height / 2 + 2, 0]} castShadow={deviceCapabilities.enableShadows}>
              <coneGeometry args={[3, 6, coneSegments]} />
              <meshStandardMaterial color={gameTheme.three.forest} />
            </mesh>
            <mesh position={[0, height / 2 + 4, 0]} castShadow={deviceCapabilities.enableShadows}>
              <coneGeometry args={[2.5, 5, coneSegments]} />
              <meshStandardMaterial color={gameTheme.three.forestDark} />
            </mesh>
          </group>
        );
      })}

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow={deviceCapabilities.enableShadows}>
        <circleGeometry args={[15, deviceCapabilities.meshDetail === 'low' ? 16 : 32]} />
        <meshStandardMaterial color={gameTheme.three.forestDark} />
      </mesh>
    </>
  );
}
