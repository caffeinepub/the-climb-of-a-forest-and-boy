export interface Position {
  x: number;
  y: number;
  z: number;
}

export interface Platform {
  position: Position;
  width: number;
  height: number;
  depth: number;
}

export const GAME_CONFIG = {
  GRAVITY: 0.015,
  JUMP_FORCE: 0.25,
  MOVE_SPEED: 0.08,
  CHARACTER_RADIUS: 0.3,
  MAX_HEIGHT: 50,
  PLATFORM_COUNT: 25,
};

export function checkPlatformCollision(
  characterPos: Position,
  characterRadius: number,
  platform: Platform
): boolean {
  const halfWidth = platform.width / 2;
  const halfDepth = platform.depth / 2;
  const halfHeight = platform.height / 2;

  const closestX = Math.max(
    platform.position.x - halfWidth,
    Math.min(characterPos.x, platform.position.x + halfWidth)
  );
  const closestY = Math.max(
    platform.position.y - halfHeight,
    Math.min(characterPos.y, platform.position.y + halfHeight)
  );
  const closestZ = Math.max(
    platform.position.z - halfDepth,
    Math.min(characterPos.z, platform.position.z + halfDepth)
  );

  const distanceX = characterPos.x - closestX;
  const distanceY = characterPos.y - closestY;
  const distanceZ = characterPos.z - closestZ;

  const distanceSquared = distanceX * distanceX + distanceY * distanceY + distanceZ * distanceZ;

  return distanceSquared < characterRadius * characterRadius;
}

export function isOnTopOfPlatform(
  characterPos: Position,
  characterRadius: number,
  platform: Platform,
  tolerance: number = 0.1
): boolean {
  const halfWidth = platform.width / 2;
  const halfDepth = platform.depth / 2;
  const platformTop = platform.position.y + platform.height / 2;

  const isAbovePlatform =
    characterPos.y - characterRadius >= platformTop - tolerance &&
    characterPos.y - characterRadius <= platformTop + tolerance;

  const isWithinXBounds =
    characterPos.x >= platform.position.x - halfWidth - characterRadius &&
    characterPos.x <= platform.position.x + halfWidth + characterRadius;

  const isWithinZBounds =
    characterPos.z >= platform.position.z - halfDepth - characterRadius &&
    characterPos.z <= platform.position.z + halfDepth + characterRadius;

  return isAbovePlatform && isWithinXBounds && isWithinZBounds;
}

export function generatePlatforms(): Platform[] {
  const platforms: Platform[] = [];
  
  // Starting platform
  platforms.push({
    position: { x: 0, y: 0, z: 0 },
    width: 3,
    height: 0.3,
    depth: 3,
  });

  // Generate climbing platforms
  for (let i = 1; i < GAME_CONFIG.PLATFORM_COUNT; i++) {
    const height = i * 2.2;
    const angle = (i * Math.PI) / 3;
    const radius = 2 + Math.sin(i * 0.5) * 1.5;
    
    platforms.push({
      position: {
        x: Math.cos(angle) * radius,
        y: height,
        z: Math.sin(angle) * radius,
      },
      width: 2 + Math.random() * 0.5,
      height: 0.3,
      depth: 2 + Math.random() * 0.5,
    });
  }

  return platforms;
}

export function calculateScore(height: number): number {
  return Math.floor(height * 10);
}

export function hasReachedTop(height: number): boolean {
  return height >= GAME_CONFIG.MAX_HEIGHT;
}
