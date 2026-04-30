window.portfolioSketches = window.portfolioSketches || {};
window.portfolioSketches["type-echo"] = function (p) {
  const letters = [];
  p.setup = () => {
    p.createCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
    p.textAlign(p.CENTER, p.CENTER);
    p.textFont("Georgia");
  };
  p.draw = () => {
    p.background(18, 17, 25, 42);
    letters.forEach((l) => {
      l.x += l.vx;
      l.y += l.vy;
      l.life -= 1.2;
      p.fill(241, 240, 232, l.life);
      p.textSize(l.size);
      p.text(l.ch, l.x, l.y);
    });
    for (let i = letters.length - 1; i >= 0; i--) if (letters[i].life <= 0) letters.splice(i, 1);
    if (letters.length === 0) {
      p.fill(174, 182, 170, 110);
      p.textSize(24);
      p.text("type to make echoes", p.width / 2, p.height / 2);
    }
  };
  p.keyTyped = () => letters.push({ ch: p.key, x: p.random(p.width), y: p.height / 2, vx: p.random(-1, 1), vy: p.random(-2, -0.3), life: 255, size: p.random(34, 82) });
  p.keyPressed = () => { if (p.keyCode === p.BACKSPACE) letters.pop(); };
  p.windowResized = () => p.resizeCanvas(p.select("#sketch-container").width, Math.min(620, window.innerHeight * 0.68));
};
