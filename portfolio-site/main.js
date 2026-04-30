const app = document.querySelector("#app");
let projects = [];
let activeP5 = null;
let activeScript = null;

const tones = [
  ["#31513a", "#7db8d8"],
  ["#1d3c4a", "#d29b73"],
  ["#49314b", "#8ccf8b"],
  ["#233d31", "#c682a8"],
  ["#143743", "#8ccf8b"],
  ["#262f4c", "#d29b73"],
  ["#33411f", "#7db8d8"],
  ["#4d3329", "#c682a8"],
  ["#24413a", "#d6c47f"],
  ["#343044", "#8ccf8b"],
  ["#22342b", "#d29b73"]
];

async function init() {
  try {
    const response = await fetch("data/projects.json");
    projects = await response.json();
    window.addEventListener("hashchange", renderRoute);
    renderRoute();
  } catch (error) {
    app.innerHTML = `<section class="error-state"><h1>Project data could not load.</h1><p>Run this site through <code>npm start</code> instead of opening the HTML file directly.</p></section>`;
  }
}

function stopSketch() {
  if (activeP5) {
    activeP5.remove();
    activeP5 = null;
  }

  if (activeScript) {
    activeScript.remove();
    activeScript = null;
  }
}

function renderRoute() {
  stopSketch();
  const hash = location.hash || "#/";
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);

  if (parts[0] === "project" && parts[1]) {
    renderProject(parts[1]);
  } else if (parts[0] === "about") {
    renderAbout();
  } else {
    renderHome();
  }

  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHome() {
  const cards = projects.map((project, index) => {
    const [toneA, toneB] = tones[index % tones.length];
    return `
      <a class="project-card" href="#/project/${project.slug}" style="--tone-a: ${toneA}; --tone-b: ${toneB}; --x: ${25 + (index % 3) * 18}%; --y: ${30 + (index % 4) * 12}%;">
        <div class="thumb" aria-hidden="true"></div>
        <div class="card-body">
          <div>
            <p class="eyebrow">Project ${String(project.id).padStart(2, "0")}</p>
            <h2>${project.title}</h2>
          </div>
          <p>${project.description}</p>
          <div class="tag-row">${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        </div>
      </a>
    `;
  }).join("");

  app.innerHTML = `
    <section class="hero">
      <div>
        <p class="eyebrow">Creative code portfolio</p>
        <h1>Interactive p5.js studies</h1>
        <p class="intro">A semester collection of responsive sketches exploring natural systems, motion, sound-inspired visuals, and playful interaction for Intro to Creative Computing.</p>
      </div>
      <aside class="hero-panel" aria-label="Portfolio summary">
        <p>This single-page portfolio uses hash routing so every project opens quickly without loading all p5 canvases at once.</p>
        <div class="stat-row">
          <div class="stat"><strong>11</strong><span>projects</span></div>
          <div class="stat"><strong>1</strong><span>p5 canvas</span></div>
          <div class="stat"><strong>SPA</strong><span>Option B</span></div>
        </div>
      </aside>
    </section>
    <p class="section-title">Project Gallery</p>
    <section class="project-grid" aria-label="Projects">${cards}</section>
  `;
}

function renderAbout() {
  app.innerHTML = `
    <section class="about-panel">
      <p class="eyebrow">About</p>
      <h1>p5.js Interactive Portfolio</h1>
      <p>This website was built from the PRD as a minimal, nature-inspired portfolio for academic and creative review. It uses HTML, CSS, JavaScript, p5.js, project metadata in JSON, and hash routing for the preferred single-page app strategy.</p>
      <p>Replace the starter sketches in <code>projects/project*/sketch.js</code> with your semester work whenever you are ready. Keep the exported function names the same, or update each project slug in <code>data/projects.json</code>.</p>
      <div class="project-nav"><a class="nav-button" href="#/">Back to projects</a></div>
    </section>
  `;
}

function renderProject(slug) {
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    app.innerHTML = `<section class="error-state"><h1>Project not found.</h1><p>This route does not match a project in <code>data/projects.json</code>.</p><a class="nav-button" href="#/">Back home</a></section>`;
    return;
  }

  const index = projects.indexOf(project);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  app.innerHTML = `
    <section class="detail-layout">
      <div class="sketch-shell">
        <div id="sketch-container" role="img" aria-label="${project.title} interactive p5 sketch"></div>
      </div>
      <aside class="detail-panel">
        <p class="eyebrow">Project ${String(project.id).padStart(2, "0")}</p>
        <h1>${project.title}</h1>
        <p>${project.description}</p>
        <h2>Concept</h2>
        <p>${project.concept}</p>
        <h2>Interaction</h2>
        <p>${project.interaction}</p>
        <h2>Technical Notes</h2>
        <p>${project.technical}</p>
        <div class="tag-row">${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <nav class="project-nav" aria-label="Project navigation">
          <a class="nav-button" href="#/project/${previous.slug}">Previous</a>
          <a class="nav-button" href="#/">Home</a>
          <a class="nav-button" href="#/project/${next.slug}">Next</a>
        </nav>
      </aside>
    </section>
  `;

  loadSketch(project);
}

function loadSketch(project) {
  const start = () => {
    const factory = window.portfolioSketches && window.portfolioSketches[project.slug];
    if (!factory) {
      document.querySelector("#sketch-container").innerHTML = "<p class=\"error-state\">Sketch file loaded, but no matching sketch factory was found.</p>";
      return;
    }
    activeP5 = new p5(factory, "sketch-container");
  };

  if (window.p5) {
    activeScript = document.createElement("script");
    activeScript.src = `projects/project${project.id}/sketch.js`;
    activeScript.onload = start;
    activeScript.onerror = () => {
      document.querySelector("#sketch-container").innerHTML = "<p class=\"error-state\">Sketch could not be loaded.</p>";
    };
    document.body.appendChild(activeScript);
    return;
  }

  const waitForP5 = setInterval(() => {
    if (window.p5) {
      clearInterval(waitForP5);
      loadSketch(project);
    }
  }, 50);
}

init();
