export function startWait(milliseconds: number, onEnd: () => void): () => void {
  const identifierOfWait = setTimeout(onEnd, milliseconds);
  return () => clearTimeout(identifierOfWait);
}
