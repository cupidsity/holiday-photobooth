// one more saved strip on the content dashboard's analytics. it's an empty request, so nothing
// about the guest or their photos goes with it
export function countStrip(): void {
  try {
    navigator.sendBeacon?.('https://cupid-content.william112.workers.dev/content/use/photobooth')
  } catch {
    // counting is never worth breaking a save over
  }
}
