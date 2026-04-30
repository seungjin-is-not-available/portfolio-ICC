window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["shape-diary"] = function (p) {
  const marks = [];
  p.setup = () => p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
  p.draw = () => {
    p.background(29, 22, 18);
    if (marks.length === 0) marks.push({ x: p.width / 2, y: p.height / 2, t: 0, c: "#d29b73" });
    marks.forEach((m, i) => {
      m.t += 0.02;
      p.push();
      p.translate(m.x, m.y);
      p.rotate(m.t + i);
      p.noFill();
      p.stroke(i % 2 ? "#c682a8" : m.c);
      p.strokeWeight(2);
      p.rectMode(p.CENTER);
      p.rect(0, 0, 28 + Math.sin(m.t) * 8, 28 + Math.cos(m.t) * 8);
      p.pop();
    });
  };
  p.mousePressed = () => {
    marks.push({ x: p.mouseX, y: p.mouseY, t: 0, c: p.random(["#d29b73", "#8ccf8b", "#7db8d8"]) });
    if (marks.length > 80) marks.shift();
  };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
