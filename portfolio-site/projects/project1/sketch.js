window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["moss-growth"] = function (p) {
  const spores = [];
  p.setup = () => {
    const box = p.select("#sketch-container");
    p.createCanvas(box.width, Math.min(620, window.innerHeight * 0.68));
    p.background(12, 17, 13);
  };
  p.draw = () => {
    p.noStroke();
    p.fill(12, 17, 13, 16);
    p.rect(0, 0, p.width, p.height);
    if (p.mouseIsPressed || spores.length < 140) {
      spores.push({ x: p.mouseX || p.width / 2, y: p.mouseY || p.height / 2, a: p.random(p.TWO_PI), r: p.random(2, 7) });
    }
    spores.slice(-520).forEach((s, i) => {
      s.a += p.noise(s.x * 0.008, s.y * 0.008, p.frameCount * 0.006) - 0.48;
      s.x += Math.cos(s.a) * 1.2;
      s.y += Math.sin(s.a) * 1.2;
      p.fill(125 + i % 60, 190, 122, 42);
      p.circle(s.x, s.y, s.r);
    });
    if (spores.length > 520) spores.splice(0, spores.length - 520);
  };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
