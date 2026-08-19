/**
 * Reworks the accounts panel's bottom rows.
 *
 * They were inbound questions with replies — which argues that Callacy answers
 * things, not that it is connected to anything. The panel's job is the
 * connection, so the rows now show the link itself: each network paired with
 * Callacy, what flows between them, and that the link is live.
 */
const fs = require("fs");

const file = "src/components/HeroVisuals.tsx";
const raw = fs.readFileSync(file, "utf8");
const crlf = raw.includes("\r\n");
let s = raw.split("\r\n").join("\n");

if (s.includes("Two-way sync")) {
  console.log("already applied");
  process.exit(0);
}

/* 1. The data: links rather than replies. */
const FEED_OLD = `  /* What the connection is actually doing, once it exists. */
  const feed: { Icon: IconType; text: string; meta: string; tone: string; chip: string; delay: string }[] = [
    { Icon: FaInstagram, text: '“Do you cover Northside?”', meta: 'answered in 8s', tone: 'text-[#E4405F]', chip: 'bg-[#E4405F]/10', delay: '0s' },
    { Icon: FaWhatsapp, text: '“Can you come Thursday?”', meta: 'booked', tone: 'text-[#25D366]', chip: 'bg-[#25D366]/10', delay: '0.4s' },
  ]`;

const FEED_NEW = `  /* What the connection carries, once it exists. Each row is a link, not a
     message — the panel is arguing that the channels are wired in, and a
     transcript of replies argues something else. */
  const links: { Icon: IconType; name: string; flow: string; tone: string; chip: string; delay: string }[] = [
    { Icon: FaInstagram, name: 'Instagram', flow: 'DMs, comments & posts', tone: 'text-[#E4405F]', chip: 'bg-[#E4405F]/10', delay: '0s' },
    { Icon: FaWhatsapp, name: 'WhatsApp', flow: 'Business number linked', tone: 'text-[#25D366]', chip: 'bg-[#25D366]/10', delay: '0.4s' },
  ]`;

if (!s.includes(FEED_OLD)) throw new Error("anchor not found: feed data");
s = s.replace(FEED_OLD, FEED_NEW);

/* 2. The markup: platform ⇄ Callacy, with the link shown rather than stated. */
const LIST_OLD = `            {/* Proof the connection is doing something, not just established. */}
            <p className="mt-2.5 flex items-center gap-1.5 text-[0.5rem] font-black uppercase tracking-[0.14em] text-ink/55 dark:text-white/55">
              Handled today
              <span className="rounded-full bg-viz/15 px-1.5 py-0.5 text-viz">live</span>
            </p>

            <ul className="mt-1 space-y-1">
              {feed.map(({ Icon, text, meta, tone, chip, delay }) => (
                <li
                  key={text}
                  className="animate-socialscene-feed flex items-center gap-2 rounded-lg border border-zinc-100 bg-white px-2 py-1.5 dark:border-white/10 dark:bg-white/[0.04]"
                  style={{ '--row-delay': delay } as CSSProperties}
                >
                  <span className={\`grid h-4 w-4 shrink-0 place-items-center rounded-full \${chip} \${tone}\`}>
                    <Icon className="h-2 w-2" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[0.5625rem] font-bold text-ink/85 dark:text-white/85">
                    {text}
                  </span>
                  <span className="flex shrink-0 items-center gap-1 text-[0.5625rem] font-black text-viz">
                    {meta}
                    <CheckCheck className="h-2.5 w-2.5" />
                  </span>
                </li>
              ))}
            </ul>`;

const LIST_NEW = `            <p className="mt-2.5 flex items-center gap-1.5 text-[0.5rem] font-black uppercase tracking-[0.14em] text-ink/55 dark:text-white/55">
              Two-way sync
              <span className="rounded-full bg-viz/15 px-1.5 py-0.5 text-viz">live</span>
            </p>

            <ul className="mt-1 space-y-1">
              {links.map(({ Icon, name, flow, tone, chip, delay }) => (
                <li
                  key={name}
                  className="animate-socialscene-feed flex items-center gap-1.5 rounded-lg border border-zinc-100 bg-white px-2 py-1.5 dark:border-white/10 dark:bg-white/[0.04]"
                  style={{ '--row-delay': delay } as CSSProperties}
                >
                  {/* The link, drawn: the network, the wire, and Callacy. */}
                  <span className={\`grid h-4 w-4 shrink-0 place-items-center rounded-full \${chip} \${tone}\`}>
                    <Icon className="h-2 w-2" aria-hidden="true" />
                  </span>
                  <ArrowLeftRight className="h-2.5 w-2.5 shrink-0 text-viz" />
                  <span className="grid h-4 w-4 shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-viz/25 dark:bg-zinc-900">
                    <img src="/logo-64.webp" alt="" width="11" height="11" className="h-[11px] w-[11px]" />
                  </span>

                  <span className="min-w-0 flex-1 truncate pl-0.5 text-[0.5625rem] font-bold text-ink/85 dark:text-white/85">
                    <span className="font-black text-ink dark:text-white">{name}</span>
                    <span className="text-ink/55 dark:text-white/55"> · {flow}</span>
                  </span>

                  <span className="flex shrink-0 items-center gap-1 text-[0.5rem] font-black uppercase tracking-wider text-viz">
                    <span className="call-dot h-1 w-1 rounded-full bg-viz" />
                    Synced
                  </span>
                </li>
              ))}
            </ul>`;

if (!s.includes(LIST_OLD)) throw new Error("anchor not found: feed markup");
s = s.replace(LIST_OLD, LIST_NEW);

/* 3. The icon the wire needs. */
if (!s.includes("\n  ArrowLeftRight,")) {
  const anchor = "  AtSign,\n";
  if (!s.includes(anchor)) throw new Error("anchor not found: lucide import (AtSign)");
  s = s.replace(anchor, "  ArrowLeftRight,\n" + anchor);
}

fs.writeFileSync(file, crlf ? s.split("\n").join("\r\n") : s);
console.log("HeroVisuals.tsx: rows now show the connection instead of a reply log");
