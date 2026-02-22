import { useRef, useEffect } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { KeyboardControls } from '../../hooks/useKeyboardControls';
import { TouchControls } from '../../hooks/useTouchControls';
import { Platform, GAME_CONFIG } from './ClimbingMechanics';
import { findSupportingPlatform } from './CollisionDetection';
import { gameTheme } from '../../styles/gameTheme';

interface BoyCharacterProps {
  keyboardControls: KeyboardControls;
  touchControls: TouchControls;
  platforms: Platform[];
  onPositionChange: (position: { x: number; y: number; z: number }) => void;
  onGameOver: () => void;
}

export function BoyCharacter({ keyboardControls, touchControls, platforms, onPositionChange, onGameOver }: BoyCharacterProps) {
  const meshRef = useRef<THREE.Group>(null);
  const velocityRef = useRef({ x: 0, y: 0, z: 0 });
  const positionRef = useRef({ x: 0, y: 1, z: 0 });
  const isGroundedRef = useRef(false);

  // Load character texture
  const texture = useLoader(THREE.TextureLoader, '/assets/generated/boy-character.dim_512x512.png');

  useEffect(() => {
    positionRef.current = { x: 0, y: 1, z: 0 };
    velocityRef.current = { x: 0, y: 0, z: 0 };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    const pos = positionRef.current;
    const vel = velocityRef.current;

    // Merge keyboard and touch controls
    const controls = {
      moveLeft: keyboardControls.moveLeft || touchControls.moveLeft,
      moveRight: keyboardControls.moveRight || touchControls.moveRight,
      moveUp: keyboardControls.moveUp || touchControls.moveUp,
      moveDown: keyboardControls.moveDown || touchControls.moveDown,
    };

    // Apply horizontal movement
    const moveSpeed = GAME_CONFIG.MOVE_SPEED;
    if (controls.moveLeft) vel.x -= moveSpeed;
    if (controls.moveRight) vel.x += moveSpeed;
    if (controls.moveUp) vel.z -= moveSpeed;
    if (controls.moveDown) vel.z += moveSpeed;

    // Apply friction
    vel.x *= 0.85;
    vel.z *= 0.85;

    // Check if on platform
    const supportingPlatform = findSupportingPlatform(pos, GAME_CONFIG.CHARACTER_RADIUS, platforms);
    isGroundedRef.current = !!supportingPlatform;

    if (isGroundedRef.current && supportingPlatform) {
      // On platform - can jump
      vel.y = 0;
      pos.y = supportingPlatform.position.y + supportingPlatform.height / 2 + GAME_CONFIG.CHARACTER_RADIUS;
      
      // Auto-jump when moving
      if (controls.moveLeft || controls.moveRight || controls.moveUp || controls.moveDown) {
        vel.y = GAME_CONFIG.JUMP_FORCE;
      }
    } else {
      // In air - apply gravity
      vel.y -= GAME_CONFIG.GRAVITY;
    }

    // Update position
    pos.x += vel.x;
    pos.y += vel.y;
    pos.z += vel.z;

    // Check for game over (fell too far)
    if (pos.y < -5) {
      onGameOver();
      return;
    }

    // Update mesh position
    meshRef.current.position.set(pos.x, pos.y, pos.z);

    // Rotate character based on movement
    if (vel.x !== 0 || vel.z !== 0) {
      const angle = Math.atan2(vel.x, vel.z);
      meshRef.current.rotation.y = angle;
    }

    // Notify parent of position change
    onPositionChange(pos);
  });

  return (
    <group ref={meshRef} position={[0, 1, 0]}>
      {/* Body */}
      <mesh castShadow>
        <capsuleGeometry args={[GAME_CONFIG.CHARACTER_RADIUS * 0.6, GAME_CONFIG.CHARACTER_RADIUS * 1.2, 8, 16]} />
        <meshStandardMaterial map={texture} color={gameTheme.three.character} />
      </mesh>
      {/* Head */}
      <mesh position={[0, GAME_CONFIG.CHARACTER_RADIUS * 1.2, 0]} castShadow>
        <sphereGeometry args={[GAME_CONFIG.CHARACTER_RADIUS * 0.5, 16, 16]} />
        <meshStandardMaterial color="#FFD700" />
      </mesh>
    </group>
  );
}
