export async function keepSavedData(): Promise<void> {
  try {
    if (await navigator.storage.persisted()) return;
    await navigator.storage.persist();
  } catch {
    return;
  }
}
