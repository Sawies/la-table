export function keepPicturesReady(addresses: string[]): () => void {
  const pictures = new Set<HTMLImageElement>();
  for (const address of addresses) {
    const picture = new Image();
    picture.src = address;
    pictures.add(picture);
  }
  return () => pictures.clear();
}
