window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["orbit-garden"] = function (p) {
  p.setup = () => p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
  p.draw = () => {
    p.background(14, 19, 15, 48);
    const cx = p.lerp(p.width / 2, p.mouseX || p.width / 2, 0.28);
    const cy = p.lerp(p.height / 2, p.mouseY || p.height / 2, 0.28);
    for (let i = 0; i < 36; i++) {
      const a = p.frameCount * 0.012 * (1 + i * 0.015) + i;
      const r = 42 + i * 6;
      p.noFill();
      p.stroke(255, 255, 255, 12);
      p.circle(cx, cy, r * 2);
      p.noStroke();
      p.fill(i % 2 ? "#8ccf8b" : "#d29b73");
      p.circle(cx + Math.cos(a) * r, cy + Math.sin(a * 1.2) * r * 0.72, 5 + (i % 5));
    }
  };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
