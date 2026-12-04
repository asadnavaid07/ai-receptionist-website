type Referral = { code: string; handoff: "remembered" | "session" };

const marker = "_callacy_ref_handoff";
const storageKey = "callacy_referral_flow";
const appOrigin = "https://app.callacy.com";
const codePattern = /^[A-Z0-9]{1,32}$/;
let current: Referral | null = null;

function readFlow(): Referral | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(storageKey) || "null");
    if (value && codePattern.test(value.code) && (value.handoff === "session" || value.handoff === "remembered")) {
      return value;
    }
  } catch {}
  return null;
}

function saveFlow(value: Referral): void {
  current = value;
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(value));
  } catch {}
}

function isPublicSite(url: URL): boolean {
  return url.origin === window.location.origin ||
    (url.protocol === "https:" && (url.hostname === "callacy.com" || url.hostname === "www.callacy.com"));
}

function isAppEntry(url: URL): boolean {
  return url.origin === appOrigin && /^\/(?:signup(?:\/agency)?|login|demo)?\/?$/.test(url.pathname);
}

export function withReferral(destination: string): string {
  if (!current) return destination;
  let url: URL;
  try {
    url = new URL(destination, window.location.href);
  } catch {
    return destination;
  }
  if (!isPublicSite(url) && !isAppEntry(url)) return destination;
  const existing = url.searchParams.get("ref");
  if (existing && existing.toUpperCase() !== current.code) return destination;
  if (existing && !url.searchParams.has(marker) && isPublicSite(url)) return destination;
  url.searchParams.set("ref", current.code);
  url.searchParams.set(marker, current.handoff);
  return url.href;
}

function processLocation(): boolean {
  const url = new URL(window.location.href);
  const code = (url.searchParams.get("ref") || "").trim().toUpperCase();
  if (!codePattern.test(code)) return true;
  const handoff = url.searchParams.get(marker);
  if (handoff === "session" || handoff === "remembered") {
    // The marker is only a routing hint, never consent. The app checks its own consent.
    saveFlow({ code, handoff });
    return true;
  }

  url.searchParams.delete("ref");
  url.searchParams.delete(marker);
  const next = new URL("/r", appOrigin);
  next.searchParams.set("ref", code);
  next.searchParams.set("to", `${url.pathname}${url.search}${url.hash}`);
  window.location.replace(next.href);
  return false;
}

export function initReferral(): void {
  current = readFlow();
  if (!processLocation()) return;

  const links = new WeakMap<HTMLAnchorElement, { original: string; decorated: string }>();
  const updateLink = (link: HTMLAnchorElement) => {
    const href = link.getAttribute("href");
    if (!href) return;
    const previous = links.get(link);
    const original = previous?.decorated === href ? previous.original : href;
    const decorated = withReferral(original);
    links.set(link, { original, decorated });
    if (href !== decorated) link.setAttribute("href", decorated);
  };
  const updateLinks = (root: ParentNode) => {
    if (root instanceof HTMLAnchorElement) updateLink(root);
    root.querySelectorAll<HTMLAnchorElement>("a[href]").forEach(updateLink);
  };

  const refresh = () => {
    if (processLocation()) updateLinks(document);
  };
  for (const method of ["pushState", "replaceState"] as const) {
    const original = history[method].bind(history);
    history[method] = (data: unknown, unused: string, url?: string | URL | null) => {
      const target = url == null ? url : withReferral(String(url));
      original(data, unused, target);
      refresh();
    };
  }
  window.addEventListener("popstate", refresh);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) refresh();
  });
  document.addEventListener("click", (event) => {
    if (event.target instanceof Element) {
      const link = event.target.closest("a[href]");
      if (link instanceof HTMLAnchorElement) updateLink(link);
    }
  }, true);
  new MutationObserver((changes) => {
    if (!current) return;
    for (const change of changes) {
      if (change.type === "attributes" && change.target instanceof HTMLAnchorElement) {
        updateLink(change.target);
      }
      for (const node of change.addedNodes) {
        if (node instanceof Element) updateLinks(node);
      }
    }
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] });
  updateLinks(document);
}
