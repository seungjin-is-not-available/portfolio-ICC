window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["wind-field"] = function (p) {
  let wind = 0;
  p.setup = () => p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
  p.draw = () => {
    p.background(16, 24, 15);
    if (p.mouseIsPressed) wind = p.map(p.mouseX, 0, p.width, -1.4, 1.4);
    p.stroke(170, 205, 150, 150);
    for (let y = 22; y < p.height; y += 22) {
      for (let x = 18; x < p.width; x += 22) {
        const a = p.noise(x * 0.01, y * 0.01, p.frameCount * 0.008) * p.TWO_PI + wind;
        p.line(x, y, x + Math.cos(a) * 15, y + Math.sin(a) * 15);
      }
    }
  };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
