window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["cellular-tide"] = function (p) {
  p.setup = () => p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
  p.draw = () => {
    p.background(12, 22, 19);
    p.noStroke();
    const gap = 32;
    for (let y = gap; y < p.height; y += gap) {
      for (let x = gap; x < p.width; x += gap) {
        const d = p.dist(x, y, p.mouseX || p.width / 2, p.mouseY || p.height / 2);
        const s = 9 + Math.sin(p.frameCount * 0.04 + x * 0.03 + y * 0.02) * 5 + Math.max(0, 18 - d * 0.08);
        p.fill(140, 207, 139, 70 + s * 5);
        p.circle(x, y, s);
      }
    }
  };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
