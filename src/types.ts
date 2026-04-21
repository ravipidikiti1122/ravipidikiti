export interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
  cover: string;
  color: string;
}

export type Point = { x: number; y: number };

export enum Direction {
  UP,
  DOWN,
  LEFT,
  RIGHT
}
