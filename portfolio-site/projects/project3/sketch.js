window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["sound-bloom"] = function (p) {
  p.setup = () => p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
  p.draw = () => {
    p.background(20, 14, 25);
    p.translate(p.width / 2, p.height / 2);
    const level = p.map(p.mouseX || p.width / 2, 0, p.width, 0.15, 1.4);
    for (let ring = 0; ring < 5; ring++) {
      p.noFill();
      p.stroke(198, 130, 168, 95 - ring * 12);
      p.circle(0, 0, 120 + ring * 52 + Math.sin(p.frameCount * 0.04 + ring) * 18 * level);
    }
    for (let i = 0; i < 28; i++) {
      const a = (p.TWO_PI / 28) * i;
      const radius = 60 + Math.sin(p.frameCount * 0.07 + i) * 18 * level;
      p.fill(140, 207, 139, 145);
      p.noStroke();
      p.ellipse(Math.cos(a) * radius, Math.sin(a) * radius, 18 * level, 56 * level);
    }
  };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
