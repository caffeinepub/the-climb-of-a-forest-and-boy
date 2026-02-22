import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense } from 'react';
import { BoyCharacter } from './BoyCharacter';
import { Platform } from './Platform';
import { ForestEnvironment } from './ForestEnvironment';
import { KeyboardControls } from '../../hooks/useKeyboardControls';
import { TouchControls } from '../../hooks/useTouchControls';
import { Platform as PlatformType } from './ClimbingMechanics';
import { gameTheme } from '../../styles/gameTheme';
import { DeviceCapabilities } from '../../hooks/useDeviceCapabilities';

interface GameSceneProps {
  keyboardControls: KeyboardControls;
  touchControls: TouchControls;
  platforms: PlatformType[];
  onPositionChange: (position: { x: number; y: number; z: number }) => void;
  onGameOver: () => void;
  deviceCapabilities: DeviceCapabilities;
}

export function GameScene({ 
  keyboardControls, 
  touchControls, 
  platforms, 
  onPositionChange, 
  onGameOver,
  deviceCapabilities 
}: GameSceneProps) {
  return (
    <div className="w-full h-full touch-none">
      <Canvas
        shadows={deviceCapabilities.enableShadows}
        camera={{ position: [0, 8, 12], fov: 60 }}
        style={{ background: gameTheme.three.sky }}
        dpr={deviceCapabilities.pixelRatio}
        performance={{ min: 0.5 }}
        gl={{ 
          antialias: !deviceCapabilities.isMobile,
          powerPreference: deviceCapabilities.isMobile ? 'low-power' : 'high-performance'
        }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[10, 20, 10]}
            intensity={1}
            castShadow={deviceCapabilities.enableShadows}
            shadow-mapSize-width={deviceCapabilities.isMobile ? 1024 : 2048}
            shadow-mapSize-height={deviceCapabilities.isMobile ? 1024 : 2048}
            shadow-camera-far={50}
            shadow-camera-left={-20}
            shadow-camera-right={20}
            shadow-camera-top={20}
            shadow-camera-bottom={-20}
          />
          <pointLight position={[0, 10, 0]} intensity={0.5} />

          {/* Environment */}
          <ForestEnvironment deviceCapabilities={deviceCapabilities} />

          {/* Platforms */}
          {platforms.map((platform, index) => (
            <Platform
              key={index}
              position={[platform.position.x, platform.position.y, platform.position.z]}
              width={platform.width}
              height={platform.height}
              depth={platform.depth}
              deviceCapabilities={deviceCapabilities}
            />
          ))}

          {/* Character */}
          <BoyCharacter
            keyboardControls={keyboardControls}
            touchControls={touchControls}
            platforms={platforms}
            onPositionChange={onPositionChange}
            onGameOver={onGameOver}
          />

          {/* Camera controls */}
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            minDistance={5}
            maxDistance={20}
            maxPolarAngle={Math.PI / 2}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
