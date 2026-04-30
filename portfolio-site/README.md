# p5.js Interactive Portfolio

Responsive single-page portfolio website for 11 p5.js projects. This follows **Option B** from the PRD: JavaScript hash routing with project metadata stored in JSON.

## Run Locally

```bash
cd portfolio-site
npm start
```

Open [http://localhost:3000](http://localhost:3000).

If `npm` is not installed but Node.js is available, run this instead:

```bash
cd portfolio-site
node server.js
```

Do not open `index.html` directly as a `file://` URL. The site fetches `data/projects.json`, so it needs to be served over `http://localhost`.

## Project Structure

```text
portfolio-site/
  assets/styles/styles.css
  data/projects.json
  projects/project1/sketch.js
  projects/project2/sketch.js
  ...
  index.html
  main.js
  server.js
```

## Replace Starter Sketches

Each project file registers a p5 instance-mode sketch:

```js
window.portfolioSketches["project-slug"] = function (p) {
  p.setup = () => {};
  p.draw = () => {};
};
```

Update project titles, descriptions, tags, and slugs in `data/projects.json`. If you change a slug, make sure the matching `window.portfolioSketches["slug"]` key in the sketch file is updated too.

## Publish Publicly With GitHub Pages

1. Create a GitHub repository.
2. Push the contents of this `portfolio-site` folder as the repository root.
3. In GitHub, go to **Settings > Pages > Build and deployment**.
4. Set **Source** to **GitHub Actions**.
5. Push to the `main` branch.
6. After the workflow succeeds, GitHub will show your public URL at the top of **Settings > Pages**.

The URL will look like:

```text
https://YOUR_USERNAME.github.io/YOUR_REPOSITORY_NAME/
```

## Notes

- Only one p5 sketch is loaded at a time for better performance.
- The site uses relative paths so it can work from a GitHub Pages project URL.
- p5.js is loaded from a CDN in `index.html`.
