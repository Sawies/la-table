export interface LandscapeOfDream {
  sky: string;
  light: string;
  ground: string;
}

export interface PlaceInPicture {
  left: number;
  top: number;
  size: number;
  angle: number;
}

export interface EmojiInPicture extends PlaceInPicture {
  emoji: string;
}

export interface PictureOfDream {
  landscape: LandscapeOfDream;
  emojis: EmojiInPicture[];
}
