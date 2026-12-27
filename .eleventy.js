module.exports = function (eleventyConfig) {
  // Family Help Line (2026-10-17, Chris): families are routed to the Prisoner Legal Aid
  // Family Help Line, not to one person. Articles already staged before this date still
  // carry the old line; rewrite it at build time so nothing published says "ask for Charles
  // Christopher". Byline and About the Author pages are not touched.
  eleventyConfig.addTransform("family-help-line", function (content) {
    if (!(this.page && this.page.outputPath && this.page.outputPath.endsWith(".html"))) return content;
    const CALL = '<a href="tel:+17864085073">786-408-5073</a>';
    // Text line 727-635-0600 retired by Chris 2026-11-25. Staged payloads and engine-written
    // articles may still carry it; strip every form of it from the built page.
    content = content
      .replace(/,? or text <strong><a href="sms:\+17276350600">727-635-0600<\/a><\/strong>/g, '')
      .replace(/,? or text <a href="sms:\+17276350600">727-635-0600<\/a>/g, '')
      .replace(/, text <a href="sms:\+17276350600">727-635-0600<\/a>,/g, ',')
      .replace(/ &middot; Text <a href="sms:\+17276350600">727-635-0600<\/a>/g, '')
      .replace(/,? or text 727-635-0600/g, '');
    return content
      .replace(/call <strong>786-408-5073<\/strong> and ask for Charles Christopher/g,
        'call the Prisoner Legal Aid Family Help Line at <strong>' + CALL + '</strong>')
      .replace(/call Charles Christopher at 786-408-5073/g,
        'call the Prisoner Legal Aid Family Help Line at ' + CALL);
  });

  eleventyConfig.addPassthroughCopy({ "src/css": "css" });
  eleventyConfig.addPassthroughCopy({ "src/js": "js" });
  eleventyConfig.addPassthroughCopy({ "src/img": "img" });
  eleventyConfig.addPassthroughCopy({ "src/forms": "forms" });
  eleventyConfig.addPassthroughCopy({ "src/site.webmanifest": "site.webmanifest" });
  // IndexNow ownership key. Must be reachable at the site root or IndexNow
  // rejects every submission. Named by the key value itself, per the spec.
  eleventyConfig.addPassthroughCopy({ "src/bc10900418a84a23a3fb1da926b6ed98.txt": "bc10900418a84a23a3fb1da926b6ed98.txt" });

  // llms.txt (added 2026-09-09). A plain-text/Markdown overview of the site's
  // real sections for AI agents that fetch it on demand (coding assistants,
  // chat browsing). Has no effect on Google ranking or AI Overviews -- major
  // search crawlers (GPTBot, ClaudeBot, PerplexityBot, Googlebot) read the
  // HTML directly and skip this file -- so treat it as a low-cost, low-risk
  // addition, not an SEO lever. Must stay accurate to the real nav/footer;
  // update it in the same commit as any nav/footer link change.
  eleventyConfig.addPassthroughCopy({ "src/llms.txt": "llms.txt" });
  // IndexNow key for this host only (Hands Brief 33, 2026-10-05). One key per domain.
  eleventyConfig.addPassthroughCopy({ "src/0e3c8e6bf67f8dfe95bf35887933f851.txt": "0e3c8e6bf67f8dfe95bf35887933f851.txt" });

  // NOTE: the Google Search Console verification file is NOT served from here.
  // Cloudflare Workers Assets strips the .html extension and 307-redirects
  // /google<token>.html -> /google<token>, and Google's file verification wants
  // a clean 200 at the exact URL. It is served directly by worker/index.js.

  // Blog posts collection, newest first — future-dated posts are excluded
  // until their date arrives. This lets a batch of posts be written and
  // pushed at once, then drip-publish one per day automatically.
  eleventyConfig.addCollection("posts", (c) =>
    c
      .getFilteredByGlob("src/posts/*.md")
      .filter((p) => p.date <= new Date())
      .sort((a, b) => b.date - a.date)
  );

  // Track split (added 2026-09-02). Writ Large's core scope is federal
  // post-conviction relief; a large body of older posts covers prison
  // conditions / civil-rights topics that belong to the .com brand. Rather
  // than move those posts (which would break their live URLs), the blog
  // index presents them as two labelled sections so the post-conviction
  // focus reads clearly to both human readers and search/AI crawlers.
  // Nothing is hidden -- every post remains published at its existing URL
  // and in the sitemap. Same future-date drip filter applies to both.
  const publishedSorted = (c) =>
    c
      .getFilteredByGlob("src/posts/*.md")
      .filter((p) => p.date <= new Date())
      .sort((a, b) => b.date - a.date);

  eleventyConfig.addCollection("postsPostConviction", (c) =>
    publishedSorted(c).filter((p) => p.data.track === "post-conviction")
  );

  eleventyConfig.addCollection("postsInsideRights", (c) =>
    publishedSorted(c).filter((p) => p.data.track !== "post-conviction")
  );

  eleventyConfig.addFilter("dateDisplay", (d) =>
    new Date(d).toLocaleDateString("en-US", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
    })
  );

  eleventyConfig.addFilter("limit", (arr, n) => arr.slice(0, n));

  // Inserts `block` before the first <h2 of the rendered article (2026-12-27, same logic as .com's
  // packetCtaTop). No H2: after the first paragraph. Neither: first.
  eleventyConfig.addFilter("beforeFirstH2", (html, block) => {
    const s = String(html || "");
    const i = s.search(/<h2[\s>]/i);
    if (i !== -1) return s.slice(0, i) + block + s.slice(i);
    const p = s.indexOf("</p>");
    if (p !== -1) return s.slice(0, p + 4) + block + s.slice(p + 4);
    return block + s;
  });

  eleventyConfig.addFilter("dateISO", (d) => new Date(d).toISOString().slice(0, 10));
  // RFC-822 dates for /sitemap.rss (Hands Brief 33). Noon UTC so a date-only post never slips a day.
  eleventyConfig.addFilter("rssDate", (d) => { const x = new Date(d); if (!x.getUTCHours() && !x.getUTCMinutes()) x.setUTCHours(12); return x.toUTCString().replace("GMT", "+0000"); });
  eleventyConfig.addFilter("xmlEscape", (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"));

  // Newest published post date — used as <lastmod> for the index pages so the
  // sitemap reflects real freshness instead of the build timestamp.
  eleventyConfig.addFilter("newestPostDate", (posts) => {
    if (!posts || !posts.length) return new Date().toISOString().slice(0, 10);
    const newest = posts.reduce((a, p) => (p.date > a ? p.date : a), posts[0].date);
    return new Date(newest).toISOString().slice(0, 10);
  });


  // SEO check (added 2026-10-18 from the SEO audit). Warns, never fails the
  // build, so an unattended publish is never blocked. Grep the build log for
  // "SEO CHECK" to see problems. Limits: meta description 160 characters,
  // <title> 60 characters, no em or en dashes in either.
  eleventyConfig.addLinter("seo-check", function (content) {
    const out = this.page && this.page.outputPath;
    if (!out || !String(out).endsWith(".html") || String(out).includes("/team/")) return;
    const d = (content.match(/<meta name="description" content="([^"]*)"/) || [])[1];
    const t = (content.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
    const un = (s) => String(s).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();
    const where = this.page.inputPath;
    if (d !== undefined) {
      const dd = un(d);
      if (dd.length > 160) console.warn(`SEO CHECK: description is ${dd.length} chars (max 160) in ${where}`);
      if (/[\u2013\u2014]/.test(dd)) console.warn(`SEO CHECK: dash in description in ${where}`);
    }
    if (t !== undefined) {
      const tt = un(t);
      if (tt.length > 60) console.warn(`SEO CHECK: title is ${tt.length} chars (max 60, use seoTitle) in ${where}`);
      if (/[\u2013\u2014]/.test(tt)) console.warn(`SEO CHECK: dash in title in ${where}`);
    }
    // Body copy (added 2026-12-01, Chris's no-dash rule). Court language is exempt:
    // blockquotes, <q>, and text inside quotation marks are skipped, as are forms,
    // scripts, styles and comments.
    const body = String(content)
      .replace(/<(script|style|form|blockquote|q|nav|header|footer)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&mdash;/g, "\u2014").replace(/&ndash;/g, "\u2013")
      .replace(/\u201c[^\u201d]*\u201d/g, " ")
      .replace(/"[^"\n]{3,}"/g, " ");
    const bd = (body.match(/[\u2013\u2014]/g) || []).length;
    if (bd) console.warn(`SEO CHECK: ${bd} dash(es) in body copy (outside quotes) in ${where}`);
  });


  // Warn when a post's hub: value is not a key in src/_data/hubs.js. A wrong
  // key silently drops the post from its topic hub page (found 2026-10-18).
  eleventyConfig.on("eleventy.after", function () {
    const fs = require("fs"), path = require("path");
    const keys = new Set(require("./src/_data/hubs.js").map((h) => h.key));
    const dir = path.join(__dirname, "src", "posts");
    for (const f of fs.readdirSync(dir)) {
      if (!f.endsWith(".md")) continue;
      const m = fs.readFileSync(path.join(dir, f), "utf8").match(/^hub:\s*"?([^"\n]+)"?\s*$/m);
      if (m && !keys.has(m[1].trim())) console.warn(`SEO CHECK: unknown hub key "${m[1].trim()}" in src/posts/${f}`);
    }
  });


  // U.S. Code links (added 2026-10-25). uscode.house.gov retired its old
  // view.xhtml addresses in October 2026; they now return 404. The new official
  // address is /us/usc/119-124/t<title>/s<section>/ (edition segment read from the
  // live browse page). Rewriting at build time fixes every page, including staged
  // payloads written with the old form, without touching their source files.
  // If the edition segment changes, update USC_EDITION here; the link check will catch it.
  const USC_EDITION = "119-124";
  eleventyConfig.addTransform("uscode-links", function (content) {
    if (!this.page || !String(this.page.outputPath || "").endsWith(".html")) return content;
    return content
      .replace(/https?:\/\/uscode\.house\.gov\/view\.xhtml\?req=granuleid:usc-prelim-title(\d+)-section(\w+)(?:&amp;|&)num=0(?:&amp;|&)edition=prelim/gi,
        (m, t, s) => `https://uscode.house.gov/us/usc/${USC_EDITION}/t${t}/s${s}/`)
      .replace(/https?:\/\/uscode\.house\.gov\/view\.xhtml\?req=%28title%3A(\d+)\+section%3A(\w+)\+edition%3Aprelim%29/gi,
        (m, t, s) => `https://uscode.house.gov/us/usc/${USC_EDITION}/t${t}/s${s}/`);
  });

  // Retired articles (added 2026-12-24). When an article is folded into another page,
  // worker/index.js CONSOLIDATED_REDIRECTS 301s the old address. Articles already staged in
  // the Drive queue can still link the old address; readers are redirected, but the link
  // check (correctly) fails, which also blocks the daily rebuild. That happened 2026-12-23
  // and 12-24. Point such links straight at the new page at build time. The worker's map is
  // the only list, so a future consolidation is covered with no change here.
  const retired = (() => {
    const src = require("fs").readFileSync(require("path").join(__dirname, "worker", "index.js"), "utf8");
    const block = (src.match(/const CONSOLIDATED_REDIRECTS = \{([\s\S]*?)\n\s*\};/) || [])[1] || "";
    const map = new Map([...block.matchAll(/^\s*"(\/[^"]+\/)":\s*"([^"]+)"/gm)].map((m) => [m[1], m[2]]));
    if (!map.size) console.warn("LINK REWRITE: no entries read from CONSOLIDATED_REDIRECTS in worker/index.js");
    return map;
  })();
  eleventyConfig.addTransform("retired-links", function (content) {
    if (!this.page || !String(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/href="(?:https:\/\/prisonerlegalaid\.blog)?(\/blog\/[a-z0-9-]+)\/?(?:[?#][^"]*)?"/g, (m, p) => {
      const to = retired.get(p + "/");
      if (!to) return m;
      console.warn(`LINK REWRITE: ${p}/ -> ${to} in ${this.page.inputPath}`);
      return `href="${to}"`;
    });
  });

  return { dir: { input: "src", includes: "_includes", output: "_site" } };
};
