export interface Position {
  x: number;
  y: number;
}

export interface ExerciseSettings {
  speed: number; // pixels per frame roughly
  isPlaying: boolean;
  dotSize: number; // pixel diameter
}

export const DEFAULT_SETTINGS: ExerciseSettings = {
  speed: 5,
  isPlaying: false,
  dotSize: 30,
};
