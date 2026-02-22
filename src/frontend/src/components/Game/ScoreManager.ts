import { calculateScore, hasReachedTop, GAME_CONFIG } from './ClimbingMechanics';

export class ScoreManager {
  private currentHeight: number = 0;
  private maxHeight: number = 0;

  updateHeight(height: number) {
    this.currentHeight = Math.max(0, height);
    this.maxHeight = Math.max(this.maxHeight, this.currentHeight);
  }

  getCurrentScore(): number {
    return calculateScore(this.currentHeight);
  }

  getMaxScore(): number {
    return calculateScore(this.maxHeight);
  }

  getProgress(): number {
    return Math.min(100, (this.currentHeight / GAME_CONFIG.MAX_HEIGHT) * 100);
  }

  hasWon(): boolean {
    return hasReachedTop(this.currentHeight);
  }

  getMaxHeight(): number {
    return this.maxHeight;
  }

  reset() {
    this.currentHeight = 0;
  }
}
