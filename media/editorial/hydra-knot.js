// How to Tie a Knot in Hydra — Guillaume Lauzier, VJs Mag.
// Start in a fresh Hydra editor. Run the whole sketch once.
window.turnStart = time - 8
window.turnCurve = p => Math.sin(Math.PI * p) ** 2
window.turn = () => {
  const p = Math.max(0, Math.min(1, (time - window.turnStart) / 8))
  return 2.4 * window.turnCurve(p)
}

window.ink = osc(52, 0, 0)
window.spot = shape(80, 0.34, 0.35)
window.ink.thresh(0.77, 0.06).color(0.92, 0.48, 0.22)
  .add(osc(52, 0, 0).invert().thresh(0.98, 0.014).color(0.13, 0.50, 0.56))
  .add(solid(0.018, 0.035, 0.055))
  .rotate(0.28)
  .modulateRotate(window.spot, () => window.turn())
  .out(o0)
render(o0)

// Place the cursor on the next line. Ctrl+Enter plays one turn.
window.turnStart = time
