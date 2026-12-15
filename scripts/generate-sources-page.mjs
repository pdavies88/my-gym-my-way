// Writes docs/sources/index.html from src/lib/sources.ts, so the website lists exactly the sources
// the app shows on its Sources and safety screen. Run with `npm run generate:sources`.
import { writeFileSync } from 'node:fs';

import { METHODS } from '../src/lib/sources.ts';

const escape = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const topics = METHODS.map(
  (method) => `      <h2 id="${slug(method.topic)}">${escape(method.topic)}</h2>
      <p>${escape(method.summary)}</p>
      <ul>
${method.sources
  .map((source) => `        <li><a href="${source.url}">${escape(source.title)}</a>. ${escape(source.publisher)}.</li>`)
  .join('\n')}
      </ul>`,
).join('\n\n');

const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Sources and safety – My Gym My Way</title>
    <meta name="description" content="The published guidelines behind My Gym My Way's training advice, with safety notes." />
    <link rel="icon" href="../favicon.png" />
    <link rel="stylesheet" href="../styles.css" />
  </head>
  <body>
    <main>
      <header>
        <a href="../"><img src="../logo.png" alt="" /></a>
        <a href="../" class="brand">My Gym My Way</a>
      </header>

      <h1>Sources and safety</h1>
      <p>The app shows the same information under <strong>Me → About → Sources and safety</strong>.</p>
      <p>My Gym My Way gives general fitness information for adults. It is not medical advice. Check with a doctor before you start a new exercise program.</p>

${topics}

      <footer>
        <a href="../">Home</a>
        <a href="../privacy/">Privacy Policy</a>
        <a href="../support/">Support</a>
      </footer>
    </main>
  </body>
</html>
`;

writeFileSync(new URL('../docs/sources/index.html', import.meta.url), page);
console.log('wrote docs/sources/index.html');
