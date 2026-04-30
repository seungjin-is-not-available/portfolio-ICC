window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["final-synthesis"] = function (p) {
  const dots = [];
  const palettes = [["#8ccf8b", "#7db8d8", "#d29b73"], ["#c682a8", "#f1f0e8", "#8ccf8b"]];
  let palette = 0;
  p.setup = () => {
    p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
    for (let i = 0; i < 120; i++) dots.push({ a: p.random(p.TWO_PI), r: p.random(20, 260), s: p.random(0.004, 0.018) });
    p.background(11, 15, 12);
  };
  p.draw = () => {
    p.fill(11, 15, 12, 24);
    p.noStroke();
    p.rect(0, 0, p.width, p.height);
    const cx = p.lerp(p.width / 2, p.mouseX || p.width / 2, 0.18);
    const cy = p.lerp(p.height / 2, p.mouseY || p.height / 2, 0.18);
    dots.forEach((d, i) => {
      d.a += d.s;
      const wobble = p.noise(i, p.frameCount * 0.01) * 35;
      const x = cx + Math.cos(d.a) * (d.r + wobble);
      const y = cy + Math.sin(d.a * 1.25) * (d.r * 0.55 + wobble);
      p.fill(palettes[palette][i % 3] + "99");
      p.circle(x, y, 3 + (i % 7));
    });
  };
  p.mousePressed = () => { palette = (palette + 1) % palettes.length; };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
