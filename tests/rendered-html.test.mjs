import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  return dispatch(path, { headers: { accept: "text/html" } });
}

async function dispatch(path = "/", init = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(`http://localhost${path}`, init), { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } }, { waitUntil() {}, passThroughOnException() {} });
}

test("renders the publication homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Ragnar’s Review/);
  assert.match(html, /Does It Sustain\?/i);
  assert.match(html, /Sandabado/i);
  assert.match(html, /Independent cultural criticism · Est\. 2026/i);
  assert.match(html, /Whatever the Greater Good Demands/i);
  assert.match(html, /class="launch-hero"/);
  assert.match(html, /aria-roledescription="carousel"/);
  assert.match(html, /aria-label="Pause carousel"/);
  assert.match(html, /aria-label="Next highlight"/);
  assert.ok(html.indexOf("Independent cultural criticism · Est. 2026") > html.indexOf("Next in the issue"));
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
});

test("renders the editorial navigation and truthful issue pulse", async () => {
  const response = await render();
  const html = await response.text();
  assert.equal(response.status, 200);
  for (const href of ["/reviews", "/standing-wave", "/transmission", "/blueprint", "/from-the-node", "/about"]) {
    assert.match(html, new RegExp(`href=["']${href.replaceAll("/", "\\/")}["']`));
  }
  assert.match(html, /aria-label="Publication sections"/);
  assert.match(html, /aria-controls="section-navigation"/);
  assert.ok(html.indexOf('id="section-navigation"') > html.indexOf("</header>"));
  assert.match(html, /Current issue/);
  assert.match(html, /Launch dossier/);
  assert.doesNotMatch(html, /live now|review published|trending tracks/i);
});

test("renders all core publication routes", async () => {
  for (const [path, text] of [
    ["/reviews", "The complete record"],
    ["/reviews/music", "The music desk"],
    ["/reviews/sandabado-sessions", "Inside the Sandabado Sessions"],
    ["/standing-wave", "The Standing Wave"],
    ["/transmission", "The Transmission"],
    ["/transmission/conductor-speaks", "Questions on the table"],
    ["/blueprint", "The Blueprint"],
    ["/from-the-node", "From the Node"],
    ["/about", "Who is Ragnar?"],
    ["/subscribe", "Standing Wave Dispatch"],
    ["/the-constellation", "The wider field"],
    ["/ethics-policy", "Editorial ethics"],
    ["/privacy", "Collect less"],
    ["/contact", "Open a channel"],
    ["/members", "Member field"],
    ["/tag/sandabado", "Subject index"],
    ["/author/ragnar", "Editorial voice"],
    ["/search?q=528hz", "result"],
  ]) {
    const response = await render(path);
    assert.equal(response.status, 200);
    assert.match(await response.text(), new RegExp(text, "i"));
  }
});

test("serves the publication feed", async () => {
  const response = await render("/feed");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /application\/rss\+xml/i);
  assert.match(await response.text(), /Who Is Ragnar\?/);
});

test("falls back to the source image when local optimization bindings are unavailable", async () => {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-image-fallback`);
  const { default: worker } = await import(workerUrl.href);
  const response = await worker.fetch(
    new Request("http://localhost/_vinext/image?url=%2Fsandabado-sessions.jpg&w=1200&q=75"),
    {},
    { waitUntil() {}, passThroughOnException() {} },
  );
  assert.equal(response.status, 307);
  assert.equal(response.headers.get("location"), "http://localhost/sandabado-sessions.jpg");
});

test("renders the provider-safe editorial newsroom preview", async () => {
  const response = await render("/dashboard");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /The editorial desk/i);
  assert.match(html, /Local preview/i);
  assert.match(html, /The machine drafts\. The editor decides\./i);
  assert.match(html, /Ragnar’s Review/i);
});

test("renders the article editor and reusable voice-engine boundary", async () => {
  const response = await render("/dashboard/articles/new");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /New dossier/i);
  assert.match(html, /Ragnar Voice Engine/i);
  assert.match(html, /Preview only/i);
  assert.match(html, /Media and search metadata/i);
});

test("refuses provider-backed writes and AI calls when credentials are absent", async () => {
  const articleResponse = await dispatch("/api/articles", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ title: "Unsafe implicit write" }),
  });
  assert.equal(articleResponse.status, 503);
  assert.match(await articleResponse.text(), /Connect Supabase/i);

  const aiResponse = await dispatch("/api/ai/generate", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ topic: "A bounded test", articleType: "review" }),
  });
  assert.equal(aiResponse.status, 503);
  assert.match(await aiResponse.text(), /Voice Engine is not configured/i);

  const subscriberResponse = await dispatch("/api/subscribers", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email: "reader@example.com" }),
  });
  assert.equal(subscriberResponse.status, 503);
  assert.match(await subscriberResponse.text(), /not configured/i);
});
