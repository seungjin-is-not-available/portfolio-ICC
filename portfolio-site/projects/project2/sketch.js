window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["rain-memory"] = function (p) {
  const drops = [];
  p.setup = () => {
    p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
    for (let i = 0; i < 180; i++) drops.push({ x: p.random(p.width), y: p.random(p.height), v: p.random(2, 6) });
    p.background(9, 15, 18);
  };
  p.draw = () => {
    p.fill(9, 15, 18, 18);
    p.noStroke();
    p.rect(0, 0, p.width, p.height);
    p.stroke(125, 184, 216, 95);
    drops.forEach((d) => {
      const bend = p.map(p.mouseX || p.width / 2, 0, p.width, -1.6, 1.6);
      p.line(d.x, d.y, d.x + bend * 3, d.y + 12);
      d.x += bend;
      d.y += d.v;
      if (d.y > p.height) Object.assign(d, { x: p.random(p.width), y: -20, v: p.random(2, 6) });
    });
  };
  p.mousePressed = () => p.background(9, 15, 18);
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
