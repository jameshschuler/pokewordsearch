export interface Options {
  numWords: number;
  orientations: Orientation[];
  reversed: boolean;
  buffer: number;
  canSharedLetters: boolean;
}

export interface Tile {
  id: string;
  letter: string;
  placeholder: boolean;
  backgroundColor: string;
}

export enum Orientation {
  TopToBottom = 0,
  LeftToRight = 1,
  Diagonal = 2,
}

export interface SelectedTile {
  x: number;
  y: number;
}

export interface Position {
  x: number;
  y: number;
}

export interface PokeResponse {
  name: string;
  id: number;
  sprites: Sprites;
}

interface Sprites {
  other: Other;
}

interface Other {
  ["official-artwork"]: OfficialArtwork;
}

interface OfficialArtwork {
  ["front_default"]: string;
  ["front_shiny"]: string;
}

export interface Poke {
  name: string;
  id: number;
  imageUrl?: string;
}
