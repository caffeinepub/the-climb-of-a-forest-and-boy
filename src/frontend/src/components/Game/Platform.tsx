import { useRef } from 'react';
import { useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { gameTheme } from '../../styles/gameTheme';
import { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface PlatformProps {
  position: [number, number, number];
  width: number;
  height: number;
  depth: number;
  deviceCapabilities: DeviceCapabilities;
}

export function Platform({ position, width, height, depth, deviceCapabilities }: PlatformProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  // Load platform texture
  const texture = useLoader(THREE.TextureLoader, '/assets/generated/platform-texture.dim_256x256.png');
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);

  return (
    <mesh 
      ref={meshRef} 
      position={position} 
      castShadow={deviceCapabilities.enableShadows} 
      receiveShadow={deviceCapabilities.enableShadows}
    >
      <boxGeometry args={[width, height, depth]} />
      <meshStandardMaterial 
        map={texture}
        color={gameTheme.three.platform}
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  );
}
