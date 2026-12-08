export type MediaKind = 'shaders' | 'templates' | 'posters';

/** Single source of truth for library media paths under public/media/. */
export function mediaPath(kind: MediaKind, file: string): string {
  return `/media/${kind}/${file}`;
}

