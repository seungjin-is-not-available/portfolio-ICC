window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["constellation-notes"] = function (p) {
  const nodes = [];
  p.setup = () => {
    p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
    for (let i = 0; i < 54; i++) nodes.push({ x: p.random(p.width), y: p.random(p.height), a: p.random(p.TWO_PI), s: p.random(0.3, 1.2) });
  };
  p.draw = () => {
    p.background(13, 14, 24);
    nodes.forEach((n) => {
      n.x += Math.cos(n.a + p.frameCount * 0.01) * n.s;
      n.y += Math.sin(n.a) * n.s;
      n.x = (n.x + p.width) % p.width;
      n.y = (n.y + p.height) % p.height;
      const pull = Math.max(0, 1 - p.dist(n.x, n.y, p.mouseX || p.width / 2, p.mouseY || p.height / 2) / 190);
      n.x = p.lerp(n.x, p.mouseX || n.x, pull * 0.015);
      n.y = p.lerp(n.y, p.mouseY || n.y, pull * 0.015);
    });
    for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
      const d = p.dist(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
      if (d < 118) {
        p.stroke(140, 207, 139, p.map(d, 0, 118, 92, 0));
        p.line(nodes[i].x, nodes[i].y, nodes[j].x, nodes[j].y);
      }
    }
    p.noStroke();
    p.fill(241, 240, 232);
    nodes.forEach((n) => p.circle(n.x, n.y, 4));
  };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
