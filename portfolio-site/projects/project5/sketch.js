window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["pixel-pond"] = function (p) {
  p.setup = () => p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
  p.draw = () => {
    p.background(8, 28, 34);
    p.noStroke();
    const size = Math.max(14, p.width / 34);
    for (let y = 0; y < p.height; y += size) {
      for (let x = 0; x < p.width; x += size) {
        const d = p.dist(x, y, p.mouseX || p.width / 2, p.mouseY || p.height / 2);
        const wave = Math.sin(d * 0.07 - p.frameCount * 0.08);
        p.fill(40, 120 + wave * 42, 145 + wave * 35);
        p.rect(x, y, size - 2, size - 2, 3);
      }
    }
  };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
