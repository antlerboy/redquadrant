import assert from "node:assert/strict";
import test from "node:test";

const developmentPreviewMeta =
  /<meta(?=[^>]*\bname=["']codex-preview["'])(?=[^>]*\bcontent=["']development["'])[^>]*>/i;

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const workerPromise = import(workerUrl.href).then(module => module.default);

async function render(pathname) {
  const worker = await workerPromise;
  const response = await worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );

  return { response, html: await response.text() };
}

test("renders production metadata without Wix account controls", async () => {
  const { response, html } = await render("/");

  assert.equal(response.status, 200);
  assert.match(
    response.headers.get("content-type") ?? "",
    /^text\/html\b/i,
  );
  assert.doesNotMatch(html, developmentPreviewMeta);
  assert.match(html, /<meta(?=[^>]*\bname=["']robots["'])(?=[^>]*\bcontent=["']index, follow["'])[^>]*>/i);
  assert.doesNotMatch(html, /Log in|My Subscriptions/i);
});

test("homepage links to LGR and training without the old IR35 feature", async () => {
  const { response, html } = await render("/");

  assert.equal(response.status, 200);
  assert.match(html, /href=["']\/lgrhub["']/i);
  assert.match(html, /href=["']\/training-and-development["']/i);
  assert.match(html, /Local government reorganisation/i);
  assert.match(html, /\/assets\/owned\/819ad8a68f4e2d5e\.mp4/i);
  assert.doesNotMatch(html, /Dealing with IR35/i);
});

test("homepage has a decorative background without playback controls", async () => {
  const { response, html } = await render("/");
  assert.equal(response.status, 200);
  assert.doesNotMatch(html, /(?:play|pause) (?:background|animation)/i);
  assert.doesNotMatch(html, /home-motion-toggle/i);
  const video = html.match(/<video\b[^>]*\bid=["']home-landscape["'][^>]*>/i)?.[0];
  assert.ok(video, "The licensed landscape video remains available");
  assert.doesNotMatch(video, /\bcontrols(?:\s|=|>)/i);
  assert.match(video, /\bloop(?:\s|=|>)/i);
  assert.match(video, /\bposter=/i);
  assert.match(video, /\baria-hidden=["']true["']/i);
});

test("renders the new training and development page", async () => {
  const { response, html } = await render("/training-and-development");

  assert.equal(response.status, 200);
  assert.match(html, /Build the capability to transform your own services/i);
  assert.match(html, /Level 7 systems thinking practitioner apprenticeship/i);
  assert.match(html, /Public Service Transformation Academy/i);
});

test("Resource Optimisation is a native brochure with local media and entry routes", async () => {
  const page = await render("/resource-optimisation");
  assert.equal(page.response.status, 200);
  assert.match(page.html, /<h1>Resource Optimisation<\/h1>/i);
  assert.doesNotMatch(page.html, /<iframe\b/i);
  assert.match(page.html, /<link(?=[^>]*rel=["']canonical["'])(?=[^>]*href=["']https:\/\/redquadrant\.com\/resource-optimisation\/?["'])[^>]*>/i);
  for (const diagram of ['lens-diagram', 'package-scale', 'seven-ways']) {
    assert.match(page.html, new RegExp(`class=["'][^"']*\\b${diagram}\\b`, 'i'));
  }
  for (const image of ['resource-maze.webp', 'team-working.webp']) {
    assert.ok(page.html.includes(`/assets/resource-optimisation/${image}`));
  }
  for (const route of ['/services', '/transformation-and-change']) {
    const entry = await render(route);
    assert.equal(entry.response.status, 200);
    assert.match(entry.html, /href=["']\/resource-optimisation\/["']/i, `${route} must link to the native offer`);
  }
});

test("LGR hub includes the current four-video selection", async () => {
  const { response, html } = await render("/lgrhub");

  assert.equal(response.status, 200);
  for (const videoId of ["YDhsdGVVBsg", "SEUi5V5GEWE", "LCh6cCjUaPI", "mTWVgKTmYM8"]) {
    assert.match(html, new RegExp(`youtube-nocookie\\.com/embed/${videoId}`, "i"));
  }
});

test("services keeps partner logos separate from explanatory copy", async () => {
  const { response, html } = await render("/services");

  assert.equal(response.status, 200);
  assert.match(html, /class=["']service-logo-field/i);
  assert.match(html, /Explore training and development/i);
  assert.doesNotMatch(html, /outside of IR35 considerations/i);
});

test("footer offers the toolshed without consultancy mode", async () => {
  const { response, html } = await render("/");

  assert.equal(response.status, 200);
  assert.match(html, /Sample the RedQuadrant toolshed/i);
  assert.doesNotMatch(html, /Consultancy mode/i);
});

test("origin story has one subtle, accessible route", async () => {
  const { response, html } = await render("/");

  assert.equal(response.status, 200);
  assert.match(html, /<footer[\s\S]*href=["']\/our-story\/["']/i);
  assert.doesNotMatch(html.split("</header>")[0], /Our story/i);
  const story = await render("/our-story");
  assert.equal(story.response.status, 200);
  assert.match(story.html, /minicab/i);
  assert.doesNotMatch(html, /logo-story-hint/i);
  assert.doesNotMatch(html, /logo quadrant/i);
});

test("design gallery uses a consistent responsive structure", async () => {
  const { response, html } = await render("/designrichpictures");

  assert.equal(response.status, 200);
  assert.match(html, /RedQuadrant design/i);
  assert.match(html, /class=["']gallery-heading["']/i);
  assert.match(html, /class=["']gallery-grid gallery-grid-/i);
});
