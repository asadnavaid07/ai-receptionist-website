import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import vm from "node:vm";
import ts from "typescript";

const source = fs.readFileSync(new URL("../src/lib/referral.ts", import.meta.url), "utf8");
const script = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText;

function setup(url, { blocked = false, stored = null } = {}) {
  let location = new URL(url);
  let redirect;
  const values = new Map(stored ? [["callacy_referral_flow", stored]] : []);
  const handlers = {};
  class Element {
    querySelectorAll() { return []; }
  }
  class HTMLAnchorElement extends Element {
    constructor(href) { super(); this.href = href; }
    getAttribute(name) { return name === "href" ? this.href : null; }
    setAttribute(name, value) { if (name === "href") this.href = value; }
  }
  const anchors = [];
  const document = {
    documentElement: new Element(),
    querySelectorAll: () => anchors,
    addEventListener: () => {},
  };
  const sessionStorage = {
    getItem(key) { if (blocked) throw Error("blocked"); return values.get(key) ?? null; },
    setItem(key, value) { if (blocked) throw Error("blocked"); values.set(key, value); },
  };
  const window = {
    location: {
      get href() { return location.href; },
      get origin() { return location.origin; },
      replace(url) { redirect = url; },
    },
    addEventListener(name, callback) { handlers[name] = callback; },
  };
  const history = {
    pushState(_data, _unused, url) { if (url != null) location = new URL(url, location); },
    replaceState(_data, _unused, url) { if (url != null) location = new URL(url, location); },
  };
  const context = {
    exports: {}, URL, window, history, document, sessionStorage, Element, HTMLAnchorElement,
    MutationObserver: class { observe() {} },
  };
  vm.runInNewContext(script, context);
  return {
    referral: context.exports, window, history, anchors, HTMLAnchorElement, values, handlers,
    get redirect() { return redirect; },
  };
}

test("old direct links go to the handoff with the original page, query and hash", () => {
  const env = setup("https://callacy.com/pricing?plan=starter&ref=abc123&coupon=x#plans");
  env.referral.initReferral();
  const target = new URL(env.redirect);
  assert.equal(target.origin + target.pathname, "https://app.callacy.com/r");
  assert.equal(target.searchParams.get("ref"), "ABC123");
  assert.equal(target.searchParams.get("to"), "/pricing?plan=starter&coupon=x#plans");
});

for (const handoff of ["session", "remembered"]) {
  test(`${handoff} handoff survives navigation and decorates only intended links`, () => {
    const env = setup(`https://callacy.com/pricing?ref=ABC123&_callacy_ref_handoff=${handoff}`);
    const app = new env.HTMLAnchorElement("https://app.callacy.com/signup?plan=pro#top");
    const external = new env.HTMLAnchorElement("https://example.org/?offer=yes");
    env.anchors.push(app, external);
    env.referral.initReferral();
    assert.equal(env.redirect, undefined);
    const signup = new URL(app.href);
    assert.equal(signup.searchParams.get("ref"), "ABC123");
    assert.equal(signup.searchParams.get("_callacy_ref_handoff"), handoff);
    assert.equal(signup.searchParams.get("plan"), "pro");
    assert.equal(signup.hash, "#top");
    assert.equal(external.href, "https://example.org/?offer=yes");
    env.history.pushState(null, "", "/about?x=1#team");
    const page = new URL(env.window.location.href);
    assert.equal(page.searchParams.get("ref"), "ABC123");
    assert.equal(page.searchParams.get("_callacy_ref_handoff"), handoff);
    assert.equal(page.searchParams.get("x"), "1");
    assert.equal(page.hash, "#team");
    const login = new URL(env.referral.withReferral("https://app.callacy.com/login"));
    assert.equal(login.searchParams.get("ref"), "ABC123");
    assert.equal(login.searchParams.get("_callacy_ref_handoff"), handoff);
    assert.equal(env.referral.withReferral("https://app.callacy.com/account-deletion"), "https://app.callacy.com/account-deletion");
  });
}

test("session-only state works with blocked storage and does not write a cookie", () => {
  const env = setup("https://callacy.com/?ref=ABC&_callacy_ref_handoff=session", { blocked: true });
  const page = new env.HTMLAnchorElement("/pricing");
  env.anchors.push(page);
  env.referral.initReferral();
  assert.equal(new URL(page.href).searchParams.get("ref"), "ABC");
  const newTab = setup(page.href, { blocked: true });
  newTab.referral.initReferral();
  assert.equal(new URL(newTab.referral.withReferral("https://app.callacy.com/signup")).searchParams.get("ref"), "ABC");
  assert.equal(env.values.size, 0);
});

test("session state survives a reload without referral parameters", () => {
  const env = setup("https://callacy.com/about", {
    stored: JSON.stringify({ code: "ABC", handoff: "session" }),
  });
  env.referral.initReferral();
  const signup = new URL(env.referral.withReferral("https://app.callacy.com/signup"));
  assert.equal(signup.searchParams.get("ref"), "ABC");
  assert.equal(signup.searchParams.get("_callacy_ref_handoff"), "session");
});

test("a newer completed handoff replaces the code on existing links", () => {
  const env = setup("https://callacy.com/?ref=FIRST&_callacy_ref_handoff=remembered");
  const signup = new env.HTMLAnchorElement("https://app.callacy.com/signup");
  env.anchors.push(signup);
  env.referral.initReferral();
  env.history.pushState(null, "", "/pricing?ref=SECOND&_callacy_ref_handoff=session");
  const target = new URL(signup.href);
  assert.equal(target.searchParams.get("ref"), "SECOND");
  assert.equal(target.searchParams.get("_callacy_ref_handoff"), "session");
});

test("a new direct code returns through handoff instead of inheriting the old choice", () => {
  const env = setup("https://callacy.com/?ref=FIRST&_callacy_ref_handoff=remembered");
  env.referral.initReferral();
  env.history.pushState(null, "", "/pricing?ref=SECOND&plan=starter");
  const next = new URL(env.redirect);
  assert.equal(next.searchParams.get("ref"), "SECOND");
  assert.equal(next.searchParams.get("to"), "/pricing?plan=starter");
});

test("a copied marker is not persisted as cookie consent", () => {
  const env = setup("https://callacy.com/?ref=ABC&_callacy_ref_handoff=remembered");
  env.referral.initReferral();
  assert.equal(env.redirect, undefined);
  assert.deepEqual([...env.values.keys()], ["callacy_referral_flow"]);
  assert.deepEqual(JSON.parse(env.values.get("callacy_referral_flow")), { code: "ABC", handoff: "remembered" });
});

test("visitors without a referral keep their original links", () => {
  const env = setup("https://callacy.com/pricing?plan=starter");
  const app = new env.HTMLAnchorElement("https://app.callacy.com/signup");
  env.anchors.push(app);
  env.referral.initReferral();
  assert.equal(app.href, "https://app.callacy.com/signup");
  assert.equal(env.redirect, undefined);
});
