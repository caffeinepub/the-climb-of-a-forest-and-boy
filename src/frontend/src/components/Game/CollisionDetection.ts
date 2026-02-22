import { Position, Platform, checkPlatformCollision, isOnTopOfPlatform } from './ClimbingMechanics';

export function findSupportingPlatform(
  characterPos: Position,
  characterRadius: number,
  platforms: Platform[]
): Platform | null {
  for (const platform of platforms) {
    if (isOnTopOfPlatform(characterPos, characterRadius, platform)) {
      return platform;
    }
  }
  return null;
}

export function checkCollisionWithPlatforms(
  characterPos: Position,
  characterRadius: number,
  platforms: Platform[]
): boolean {
  for (const platform of platforms) {
    if (checkPlatformCollision(characterPos, characterRadius, platform)) {
      return true;
    }
  }
  return false;
}
