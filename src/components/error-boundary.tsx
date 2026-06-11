import { Component, type ReactNode } from "react";

const RELOAD_GUARD_KEY = "callacy:chunk-reloaded-at";
const RELOAD_WINDOW_MS = 10_000;

// True for the "stale chunk after a new deploy" / transient dynamic-import
// failures that produce a blank page on navigation.
export function isChunkLoadError(err: unknown): boolean {
  const msg = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
  return /ChunkLoadError|Loading chunk|Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|dynamically imported module/i.test(
    msg
  );
}

// Reload once to pick up the fresh build manifest. Guarded via sessionStorage so
// a genuinely-missing chunk can't trigger an infinite reload loop. Returns true
// if a reload was triggered.
export function reloadForChunkError(): boolean {
  const last = Number(sessionStorage.getItem(RELOAD_GUARD_KEY) || 0);
  if (Date.now() - last > RELOAD_WINDOW_MS) {
    sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
    window.location.reload();
    return true;
  }
  return false;
}

interface Props {
  children: ReactNode;
}
interface State {
  failed: boolean;
  // True while an auto-reload is in flight — show a neutral loader, not the
  // error UI, so the normal stale-chunk recovery never flashes scary text.
  reloading: boolean;
  message?: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { failed: false, reloading: false };

  static getDerivedStateFromError(error: unknown): State {
    const message = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
    return { failed: true, reloading: isChunkLoadError(error), message };
  }

  componentDidCatch(error: unknown) {
    // A page chunk failed to load — almost always a stale hashed file from a
    // previous deploy. Auto-reload to fetch the current build instead of
    // leaving the user on a blank page.
    if (isChunkLoadError(error)) {
      if (reloadForChunkError()) return; // reload in flight, keep the loader
      // Guard blocked the reload (already retried recently) — fall back to the
      // manual Reload UI rather than a stuck loader.
      this.setState({ reloading: false });
      return;
    }
    console.error("[ErrorBoundary]", error);
  }

  render() {
    // Auto-reload in progress: neutral full-screen background, no message.
    if (this.state.reloading) {
      return <div style={{ minHeight: "100vh", background: "#040000" }} />;
    }
    if (this.state.failed) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            background: "#040000",
            color: "#fff",
            fontFamily: "system-ui, sans-serif",
            padding: 24,
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: 18, fontWeight: 600, margin: 0 }}>
            Something went wrong loading this page.
          </p>
          {import.meta.env.DEV && this.state.message && (
            <pre
              style={{
                maxWidth: 720,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                color: "#fca5a5",
                fontSize: 12,
                margin: 0,
                textAlign: "left",
              }}
            >
              {this.state.message}
            </pre>
          )}
          <button
            onClick={() => {
              sessionStorage.removeItem(RELOAD_GUARD_KEY);
              window.location.reload();
            }}
            style={{
              padding: "10px 22px",
              borderRadius: 8,
              border: "none",
              background: "linear-gradient(to right, #7c3aed, #db2777)",
              color: "#fff",
              fontWeight: 600,
              fontSize: 14,
              cursor: "pointer",
            }}
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
