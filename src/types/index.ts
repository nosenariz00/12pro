export interface Wallet {
  name: string;
  icon: string;
  id: string;
}

export interface GameState {
  isPlaying: boolean;
  score: number;
  highScore: number;
  gameOver: boolean;
}

export interface Bird {
  x: number;
  y: number;
  velocity: number;
}

export interface Pipe {
  x: number;
  topHeight: number;
  bottomY: number;
  passed: boolean;
}

export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  attributes: Array<{
    trait_type: string;
    value: string;
  }>;
}