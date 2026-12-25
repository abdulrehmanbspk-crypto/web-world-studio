"use client";

/**
 * Case Stack Scroll: an agency's case studies as a stack of site cards.
 * They are filed up and back like folders in a drawer: the nearest
 * card faces you, the ones behind it show only their top strip. Wheel, drag,
 * swipe or the arrow keys roll the stack; hovering a card lifts it out to face you.
 *
 * Every card is painted in z-order under one shared perspective (the stage is
 * not preserve-3d), so neighbouring planes never cut through each other.
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";

export type CaseFaceKind =
  | "terminal"
  | "barn"
  | "gallery"
  | "gripper"
  | "poster"
  | "clinic"
  | "mesh"
  | "foundry"
  | "audio"
  | "serif"
  | "candy"
  | "sponsor";

export type CaseCard = {
  title: string;
  category: string;
  /** A screenshot of the site (16:10 reads best). Without it the built-in face is drawn. */
  image?: string;
  /** Which built-in mini-site face to draw when there is no image. */
  face?: CaseFaceKind;
  /** Optional custom 16:10 card face node rendered directly inside the scaled slot. */
  render?: ReactNode;
  href?: string;
};

export type CaseStackScrollProps = {
  /** Front card first; the rest file in behind it. */
  cards?: CaseCard[];
  /** Two short lines bottom-left. */
  tagline?: [string, string];
  ctaLabel?: string;
  ctaHref?: string;
  /** Label after the card count, top-right of the stack. */
  countLabel?: string;
  cursorLabel?: string;
  onSelect?: (card: CaseCard, index: number) => void;
  /** Must be a definite length: percentages collapse on a page with no height chain. */
  height?: string;
  /** Optional external stylesheet href; defaults to null so Next.js fonts are used cleanly. */
  fontHref?: string | null;
  className?: string;
};

// Default showcase cards when none are supplied
const DEFAULT_CARDS: CaseCard[] = [
  { title: "Meta Ads Architecture", category: "Paid Ads", face: "mesh" },
  { title: "Landing Page CRO", category: "Conversion", face: "poster" },
  { title: "UI/UX Design Systems", category: "UI/UX", face: "clinic" },
  { title: "Custom Next.js Builds", category: "Engineering", face: "terminal" },
  { title: "Performance Media Buying", category: "Growth", face: "foundry" },
  { title: "Email Lifecycle Flows", category: "Retention", face: "serif" },
  { title: "Global Payment Rails", category: "Payments", face: "sponsor" },
  { title: "UK Consumer Scale", category: "Case Study", face: "gallery" },
  { title: "UAE Fintech Interface", category: "Case Study", face: "gripper" },
  { title: "Modular Storefront", category: "E-Commerce", face: "audio" },
  { title: "Cross-Border Checkout", category: "Marketplace", face: "candy" },
  { title: "Sprint Delivery System", category: "Agency", face: "barn" },
];

/** Design size of a card face; the face is drawn at this size and scaled to the card. */
const FACE_W = 1280;
const FACE_H = 800;

/** How far a card falls past the front before it wraps round to the back of the stack. */
const FALL = 1.6;

/** Card k's slot behind the front one, wrapped so the stack loops both ways. */
export const slotOf = (k: number, roll: number, n: number) =>
  ((((k - roll + FALL) % n) + n) % n) - FALL;

/**
 * Where card k of n sits when the stack is rolled to `roll` and card `hover` is
 * lifted by `lift` (0..1). y and z are in card heights and rot in degrees, so the
 * same numbers work at any size.
 */
export function cardPose(
  k: number,
  roll: number,
  hover: number,
  lift: number,
  n: number,
) {
  const s = slotOf(k, roll, n);
  let y: number;
  let z: number;
  let rot: number;
  if (s >= 0) {
    y = -s * 0.15 - s * s * 0.003;
    z = -s * 0.15;
    rot = Math.min(s, 1) * 13;
  } else {
    y = -s * 0.75;
    z = -s * 0.04;
    rot = 0;
  }
  if (hover >= 0 && lift > 0) {
    if (k === hover) {
      rot *= 1 - lift;
      y -= lift * 0.1;
      z += lift * 0.08;
    } else if (s < slotOf(hover, roll, n)) y += lift * 0.62;
    else y -= lift * 0.05;
  }
  const back = Math.min(13, n - FALL);
  const opacity =
    s < -1
      ? Math.max(0, (s + FALL) / 0.6)
      : s > back - 1.5
        ? Math.max(0, (back - s) / 1.5)
        : 1;
  return { y, z, rot, opacity, slot: s };
}

const useIsoLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;
const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Nav({
  logo,
  links,
  cta,
  dark,
}: {
  logo: ReactNode;
  links: string[];
  cta?: string;
  dark?: boolean;
}) {
  return (
    <div className={"cs-nav" + (dark ? " cs-nav-dark" : "")}>
      <span className="cs-nav-logo">{logo}</span>
      <span className="cs-nav-links">
        {links.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </span>
      {cta && <span className="cs-nav-cta">{cta}</span>}
    </div>
  );
}

function Face({ kind }: { kind: CaseFaceKind }) {
  switch (kind) {
    case "terminal":
      return (
        <div className="cs-face cs-f-terminal">
          <Nav
            logo="WWS DEV"
            links={["Architecture", "APIs", "Speed", "QA"]}
            cta="Request scope"
            dark
          />
          <div className="cs-f-terminal-in">
            <div className="cs-f-terminal-eye">
              <svg viewBox="0 0 13 9" width="230" height="160" aria-hidden="true">
                <path
                  fill="#0d0d0d"
                  d="M4 0h5v1H4zM2 1h2v1H2zm7 0h2v1H9zM1 2h1v1H1zm10 0h1v1h-1zM0 3h1v3H0zm12 0h1v3h-1zM5 3h3v3H5zM1 6h1v1H1zm10 0h1v1h-1zM2 7h2v1H2zm7 0h2v1H9zM4 8h5v1H4z"
                />
              </svg>
            </div>
            <div className="cs-f-terminal-copy">
              <b>
                CUSTOM
                <br />
                ENGINEERING
              </b>
              <p>
                Bespoke Next.js, TypeScript, and Shopify builds engineered for
                sub-second Core Web Vitals.
              </p>
              <ul>
                <li>
                  <i>01</i>Modular frontend &amp; API architecture
                </li>
                <li>
                  <i>02</i>Zero bloated template plugins
                </li>
                <li>
                  <i>03</i>Clean repository-ready handoff
                </li>
              </ul>
            </div>
          </div>
        </div>
      );
    case "barn":
      return (
        <div className="cs-face cs-f-barn">
          <Nav
            logo="WWS"
            links={["Discovery", "Build", "Scale"]}
            cta="Start Sprint"
            dark
          />
          <div className="cs-f-barn-cols">
            <span>
              Sprint
              <br />
              4–6 Weeks
            </span>
            <span>
              Markets
              <br />
              UK &amp; UAE
            </span>
            <span>
              Model
              <br />
              Human Team
            </span>
          </div>
          <b className="cs-f-barn-tag">
            Web Word
            <br />
            Studio
          </b>
          <p className="cs-f-barn-sub">
            Unified execution across dev, design, ads, and global payments.
          </p>
        </div>
      );
    case "gallery":
      return (
        <div className="cs-face cs-f-gallery">
          <Nav
            logo="wws studio"
            links={["Services", "Work", "About", "Insights"]}
            dark
          />
          <div className="cs-f-gallery-row">
            <div className="cs-f-gallery-tile cs-f-gallery-grad-1">
              <span className="cs-play" />
            </div>
            <div className="cs-f-gallery-disc cs-f-gallery-grad-2" />
            <div className="cs-f-gallery-tile cs-f-gallery-round cs-f-gallery-grad-3" />
          </div>
          <b className="cs-f-gallery-h">Creative systems built to convert.</b>
        </div>
      );
    case "gripper":
      return (
        <div className="cs-face cs-f-gripper">
          <Nav
            logo="wws ui"
            links={["Flows", "Tokens", "Systems"]}
            cta="View scope"
          />
          <span className="cs-f-gripper-count">03 / 07</span>
          <b className="cs-f-gripper-h">
            High-contrast
            <br />
            product UI/UX
          </b>
          <div className="cs-f-gripper-panel" />
          <span className="cs-f-gripper-mark">W</span>
        </div>
      );
    case "poster":
      return (
        <div className="cs-face cs-f-poster">
          <Nav
            logo="landing cro"
            links={["Audit", "Hierarchy", "Speed"]}
            cta="Optimize"
          />
          <div className="cs-f-poster-band">
            <b>
              <span className="cs-dot" />
              Turn paid
              <br />
              clicks into
              <br />
              conversions
            </b>
          </div>
          <p className="cs-f-poster-sub">
            Above-the-fold clarity, mobile responsiveness, and friction removal.
          </p>
        </div>
      );
    case "clinic":
      return (
        <div className="cs-face cs-f-clinic">
          <Nav
            logo={<span className="cs-ring" />}
            links={["Wireframes", "Figma", "Prototype", "Handoff"]}
            cta="Request Quote"
          />
          <b className="cs-f-clinic-h">UI / UX</b>
          <div className="cs-f-clinic-row">
            <p>
              Reusable Figma component systems designed with WCAG AA contrast
              and clean handoff specs.
            </p>
            <div className="cs-f-clinic-card" />
          </div>
        </div>
      );
    case "mesh":
      return (
        <div className="cs-face cs-f-mesh">
          <Nav
            logo={
              <span>
                META ADS<i>.</i>
              </span>
            }
            links={["Prospecting", "CAPI", "Testing", "ROAS"]}
            cta="Launch Retainer"
            dark
          />
          <b className="cs-f-mesh-h">
            Full-funnel
            <br />
            paid social <em>engineered</em>
            <br />
            for scale<span className="cs-caret" />
          </b>
          <div className="cs-f-mesh-grid" />
        </div>
      );
    case "foundry":
      return (
        <div className="cs-face cs-f-foundry">
          <div className="cs-f-foundry-top">
            <span className="cs-f-foundry-logo">
              <i />
              <i />
              MB
            </span>
            <span className="cs-f-foundry-name">
              Media
              <br />
              Buying
            </span>
            <b>
              Cross-channel
              <br />
              acquisition, CRO
              <br />
              &amp; attribution
            </b>
          </div>
          <div className="cs-f-foundry-bar" />
        </div>
      );
    case "audio":
      return (
        <div className="cs-face cs-f-audio">
          <Nav
            logo={<span className="cs-f-audio-logo">● wws</span>}
            links={["UK", "UAE", "Global", "Payments"]}
            cta="Start"
            dark
          />
          <b className="cs-f-audio-h">
            Editorial speed,
            <br />
            global scale.
          </b>
          <p className="cs-f-audio-sub">
            Storefronts and acquisition systems aligned inside one team.
          </p>
          <span className="cs-f-audio-btn">Explore Services</span>
        </div>
      );
    case "serif":
      return (
        <div className="cs-face cs-f-serif">
          <Nav
            logo="Lifecycle"
            links={["SPF/DKIM", "Flows", "Campaigns"]}
            cta="Set up ESP"
          />
          <b className="cs-f-serif-h">
            Automated <em>retention</em> flows
            <br />
            that compound repeat revenue
          </b>
          <div className="cs-f-serif-card" />
        </div>
      );
    case "candy":
      return (
        <div className="cs-face cs-f-candy">
          <Nav
            logo="CHECKOUT"
            links={["Stripe", "Amazon", "eBay", "Multi-Currency"]}
            cta="Verify"
          />
          <i className="cs-c1" />
          <i className="cs-c2" />
          <i className="cs-c3" />
          <i className="cs-c4" />
          <b className="cs-f-candy-h">PAY</b>
        </div>
      );
    case "sponsor":
      return (
        <div className="cs-face cs-f-sponsor">
          <Nav
            logo={<span className="cs-f-sponsor-logo">▦ Global Rails</span>}
            links={["Stripe", "Amazon", "eBay", "Compliance"]}
            cta="Request Quote"
          />
          <div className="cs-f-sponsor-row">
            <b>
              Payment gateways
              <br />
              &amp; seller accounts
            </b>
            <div className="cs-f-sponsor-card" />
          </div>
        </div>
      );
  }
}

export default function CaseStackScroll({
  cards = DEFAULT_CARDS,
  tagline = ["Filed by discipline.", "Engineered for scale."],
  ctaLabel = "View all cases",
  ctaHref = "#case-grid",
  countLabel = "items",
  cursorLabel = "Open",
  onSelect,
  height = "min(86svh, 760px)",
  fontHref = null,
  className = "",
}: CaseStackScrollProps) {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const cursorRef = useRef<HTMLDivElement>(null);
  const state = useRef({
    roll: 0,
    target: 0,
    hover: -1,
    lifts: [] as number[],
    ch: 300,
    cw: 480,
    front: 0,
  });
  const [front, setFront] = useState(0);
  const [hover, setHover] = useState(-1);
  const n = cards.length;

  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || n === 0) return;
    const st = state.current;
    st.lifts = Array.from({ length: n }, (_, i) => st.lifts[i] ?? 0);

    const size = () => {
      const w = root.clientWidth;
      const h = root.clientHeight;
      const narrow = w < 720;
      st.cw = Math.min(
        narrow ? w * 0.84 : w * 0.46,
        (h * 0.62 * FACE_W) / FACE_H,
      );
      st.ch = (st.cw * FACE_H) / FACE_W;
      root.style.setProperty("--cs-cw", st.cw + "px");
      root.style.setProperty("--cs-ch", st.ch + "px");
      root.style.setProperty("--cs-k", String(st.cw / FACE_W));
    };

    const place = () => {
      for (let k = 0; k < n; k++) {
        const el = cardRefs.current[k];
        if (!el) continue;
        const p = cardPose(
          k,
          st.roll,
          st.hover,
          st.hover >= 0 ? st.lifts[st.hover] : 0,
          n,
        );
        el.style.transform =
          "translate3d(-50%," +
          (p.y * st.ch).toFixed(2) +
          "px," +
          (p.z * st.ch).toFixed(2) +
          "px) rotateX(" +
          (-p.rot).toFixed(2) +
          "deg)";
        el.style.opacity = p.opacity.toFixed(3);
        el.style.zIndex = String(Math.round(1000 - p.slot * 10));
        el.style.visibility = p.opacity <= 0 ? "hidden" : "visible";
        el.style.setProperty(
          "--cs-shade",
          Math.min(0.22, Math.max(0, (p.slot - 3) * 0.025)).toFixed(3),
        );
      }
    };

    const tick = () => {
      const ease = reduced() ? 1 : 0.085;
      st.roll += (st.target - st.roll) * ease;
      if (Math.abs(st.target - st.roll) < 0.0005) st.roll = st.target;
      for (let k = 0; k < n; k++) {
        const goal = k === st.hover ? 1 : 0;
        st.lifts[k] += (goal - st.lifts[k]) * (reduced() ? 1 : 0.12);
      }
      const f = ((Math.round(st.roll) % n) + n) % n;
      if (f !== st.front) {
        st.front = f;
        setFront(f);
      }
      place();
    };

    size();
    place();
    const ro = new ResizeObserver(() => {
      size();
      place();
    });
    ro.observe(root);
    gsap.ticker.add(tick);
    return () => {
      ro.disconnect();
      gsap.ticker.remove(tick);
    };
  }, [n]);

  // Wheel, drag, and swipe roll the stack continuously
  useEffect(() => {
    const root = rootRef.current;
    if (!root || n === 0) return;
    const st = state.current;
    let snap = 0;

    const onWheel = (e: WheelEvent) => {
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      e.preventDefault();
      const px = e.deltaMode === 1 ? d * 32 : d;
      st.target += px / 420;
      clearTimeout(snap);
      snap = window.setTimeout(() => {
        st.target = Math.round(st.target);
      }, 160);
    };

    let drag: { id: number; y: number; t: number; moved: boolean } | null = null;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drag = { id: e.pointerId, y: e.clientY, t: st.target, moved: false };
    };
    const onMove = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      const d = drag.y - e.clientY;
      if (!drag.moved && Math.abs(d) > 6) {
        drag.moved = true;
        root.setPointerCapture(e.pointerId);
      }
      if (drag.moved) st.target = drag.t + d / (st.ch * 0.42);
    };
    const onUp = (e: PointerEvent) => {
      if (!drag || drag.id !== e.pointerId) return;
      if (drag.moved) {
        st.target = Math.round(st.target);
        root.addEventListener("click", (c) => c.stopPropagation(), {
          capture: true,
          once: true,
        });
      }
      drag = null;
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    return () => {
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      clearTimeout(snap);
    };
  }, [n]);

  // Cursor disc follows pointer while a card is lifted
  useEffect(() => {
    const root = rootRef.current;
    const cur = cursorRef.current;
    if (!root || !cur) return;
    const x = gsap.quickTo(cur, "x", {
      duration: reduced() ? 0 : 0.35,
      ease: "power3.out",
    });
    const y = gsap.quickTo(cur, "y", {
      duration: reduced() ? 0 : 0.35,
      ease: "power3.out",
    });
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      x(e.clientX - r.left);
      y(e.clientY - r.top);
    };
    root.addEventListener("pointermove", onMove);
    return () => root.removeEventListener("pointermove", onMove);
  }, []);

  const setLift = (k: number) => {
    state.current.hover = k;
    setHover(k);
  };

  const go = (d: number) => {
    const st = state.current;
    st.target = Math.round(st.target) + d;
  };

  const shown = hover >= 0 ? hover : front;
  const card = cards[shown];

  return (
    <div
      ref={rootRef}
      className={
        "cs-root" +
        (hover >= 0 ? " cs-lifting" : "") +
        (className ? " " + className : "")
      }
      style={{ "--cs-h": height } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "PageDown") {
          e.preventDefault();
          go(1);
        } else if (e.key === "ArrowUp" || e.key === "PageUp") {
          e.preventDefault();
          go(-1);
        }
      }}
    >
      <style>{CSS}</style>
      {fontHref && <link rel="stylesheet" href={fontHref} />}

      <div className="cs-stage">
        {cards.map((c, k) => (
          <button
            key={`${c.title}-${k}`}
            ref={(el) => {
              cardRefs.current[k] = el;
            }}
            type="button"
            className={"cs-card" + (k === hover ? " cs-on" : "")}
            aria-label={`${c.title}, ${c.category}`}
            tabIndex={k === front ? 0 : -1}
            onPointerEnter={(e) => e.pointerType === "mouse" && setLift(k)}
            onPointerLeave={(e) =>
              e.pointerType === "mouse" &&
              state.current.hover === k &&
              setLift(-1)
            }
            onFocus={() => setLift(k)}
            onBlur={() => setLift(-1)}
            onClick={() => {
              if (hover !== k) {
                setLift(k);
                return;
              }
              onSelect?.(c, k);
              if (c.href) {
                if (c.href.startsWith("#")) {
                  document
                    .querySelector(c.href)
                    ?.scrollIntoView({ behavior: "smooth" });
                } else if (c.href.startsWith("/")) {
                  router.push(c.href);
                } else {
                  window.location.href = c.href;
                }
              }
            }}
          >
            <span className="cs-card-in">
              {c.render ? (
                <div className="cs-face">{c.render}</div>
              ) : c.image ? (
                // eslint-disable-next-line @next/next/no-img-element -- supports arbitrary screenshot/data-URI assets scaled inside 3D card frame
                <img src={c.image} alt="" draggable={false} />
              ) : (
                <Face kind={c.face ?? "sponsor"} />
              )}
            </span>
          </button>
        ))}
      </div>

      <div className="cs-label cs-left" aria-live="polite">
        <span className="cs-mono">
          {hover >= 0 ? card?.category : `${shown + 1} / ${n}`}
        </span>
        <span className="cs-big">
          {hover >= 0 ? card?.title : card?.category}
        </span>
      </div>

      <div className="cs-label cs-right">
        <span className="cs-big">
          {n} {countLabel}
        </span>
        <span className="cs-mono cs-muted">Scroll · Drag · ↑↓</span>
      </div>

      <div className="cs-mono cs-tag">
        {tagline[0]}
        <br />
        {tagline[1]}
      </div>

      <a className="cs-mono cs-cta" href={ctaHref}>
        <span aria-hidden="true">↳</span> {ctaLabel}
      </a>

      <div ref={cursorRef} className="cs-cursor" aria-hidden="true">
        <span>
          {cursorLabel}
          <svg viewBox="0 0 12 12" width="12" height="12">
            <path d="M2 1l9 5-4 1-2 4z" fill="currentColor" />
          </svg>
        </span>
      </div>
    </div>
  );
}

const CSS = `
.cs-root{position:relative;height:var(--cs-h);min-height:460px;width:100%;overflow:hidden;background:#f3f4f6;color:#0a0d14;font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif;container:cs/inline-size;user-select:none;-webkit-user-select:none}
.cs-root img{max-width:none}
.cs-stage{position:absolute;inset:0;perspective:1100px;perspective-origin:50% 0%;touch-action:pan-x}
.cs-card{position:absolute;left:50%;top:88%;width:var(--cs-cw);height:var(--cs-ch);margin-top:calc(var(--cs-ch) / -2);padding:0;border:1px solid rgba(17,24,39,.08);border-radius:16px;overflow:hidden;background:#0a0d14;cursor:pointer;transform-origin:50% 50%;backface-visibility:hidden;will-change:transform;outline:none;box-shadow:0 -1px 0 rgb(0 0 0 / .08),0 18px 40px -22px rgb(10 13 20 / .5)}
.cs-card::after{content:"";position:absolute;inset:0;background:#0a0d14;opacity:var(--cs-shade,0);pointer-events:none;transition:opacity .2s}
.cs-card:focus-visible{outline:2px solid #1e3a8a;outline-offset:4px}
.cs-card-in{position:absolute;inset:0;overflow:hidden;display:block}
.cs-card-in img{width:100%;height:100%;object-fit:cover;object-position:top;display:block}
.cs-root.cs-lifting .cs-card.cs-on{cursor:none}
.cs-label{position:absolute;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:.35rem;pointer-events:none;z-index:20}
.cs-left{left:clamp(16px,2.4cqw,36px)}
.cs-right{right:clamp(16px,2.4cqw,36px);text-align:right}
.cs-big{font-size:clamp(15px,1.35cqw,22px);font-weight:600;letter-spacing:-.02em;line-height:1.1;color:#111827}
.cs-mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:clamp(9px,.68cqw,11px);letter-spacing:.05em;text-transform:uppercase;line-height:1.45;color:#1f2937}
.cs-muted{color:#4b5563}
.cs-tag{position:absolute;left:clamp(16px,2.4cqw,36px);bottom:clamp(16px,2.6cqw,34px);z-index:20;pointer-events:none}
.cs-cta{position:absolute;right:clamp(16px,2.4cqw,36px);bottom:clamp(14px,2.4cqw,30px);z-index:20;color:#fff;text-decoration:none;padding:.55em 1.05em;background:#1e3a8a;border-radius:9999px;font-weight:600;transition:background-color .2s}
.cs-cta:hover{background:#2563eb}
.cs-cursor{position:absolute;left:0;top:0;z-index:30;pointer-events:none;width:0;height:0}
.cs-cursor span{position:absolute;left:-38px;top:-38px;width:76px;height:76px;border-radius:50%;background:#1e3a8a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:9px;letter-spacing:.06em;text-transform:uppercase;text-align:center;line-height:1.2;padding:0 12px;transform:scale(0);transition:transform .35s cubic-bezier(.2,.8,.2,1);box-shadow:0 12px 30px -10px rgba(30,58,138,.75)}
.cs-root.cs-lifting .cs-cursor span{transform:scale(1)}
@media (hover: none){.cs-cursor{display:none}}

.cs-face{position:absolute;left:0;top:0;width:1280px;height:800px;transform:scale(var(--cs-k,.4));transform-origin:0 0;overflow:hidden;text-align:left;font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif;color:#0d0d0d;background:#fff}
.cs-face b{font-weight:600}
.cs-nav{position:absolute;left:0;right:0;top:0;height:64px;display:flex;align-items:center;gap:40px;padding:0 40px;font-size:17px;border-bottom:1px solid rgb(0 0 0 / .08);background:inherit;z-index:2}
.cs-nav-dark{color:#f2f2f2;border-color:rgb(255 255 255 / .1)}
.cs-nav-logo{font-weight:700;font-size:20px;letter-spacing:-.02em;display:flex;align-items:center}
.cs-nav-links{display:flex;gap:30px;margin:0 auto;opacity:.75}
.cs-nav-cta{padding:10px 18px;border-radius:9999px;background:#1e3a8a;color:#fff;font-size:14px;font-weight:600}
.cs-nav-dark .cs-nav-cta{background:#fff;color:#0a0d14}

.cs-f-terminal{background:#1e3a8a;padding:18px}
.cs-f-terminal .cs-nav{position:relative;background:#0a0d14;font-family:ui-monospace,monospace;font-size:13px;text-transform:uppercase;letter-spacing:.06em}
.cs-f-terminal-in{position:absolute;left:18px;right:18px;top:82px;bottom:18px;display:grid;grid-template-columns:1fr 1fr;background:#2563eb}
.cs-f-terminal-eye{display:flex;align-items:center;justify-content:center;background:#1e3a8a}
.cs-f-terminal-eye svg{shape-rendering:crispEdges}
.cs-f-terminal-eye path{fill:#ffffff}
.cs-f-terminal-copy{background:#0a0d14;color:#f3f3f3;padding:56px 48px;font-family:ui-monospace,monospace}
.cs-f-terminal-copy b{display:block;font-size:60px;line-height:.98;font-weight:700;letter-spacing:.01em}
.cs-f-terminal-copy p{font-size:17px;line-height:1.5;opacity:.78;margin:28px 0 30px;max-width:460px}
.cs-f-terminal-copy ul{list-style:none;margin:0;padding:0;font-size:14px;text-transform:uppercase;letter-spacing:.04em}
.cs-f-terminal-copy li{border-top:1px solid rgb(255 255 255 / .15);padding:12px 0;display:flex;gap:24px}
.cs-f-terminal-copy i{font-style:normal;opacity:.5}

.cs-f-barn{background:radial-gradient(120% 90% at 30% 20%,#1e3a8a,#0f172a 62%,#0a0d14);color:#f5f7ff}
.cs-f-barn .cs-nav{background:transparent}
.cs-f-barn-cols{position:absolute;left:40px;right:40px;top:110px;display:flex;gap:120px;font-size:16px;line-height:1.4;opacity:.85}
.cs-f-barn-tag{position:absolute;left:40px;top:250px;background:#f97316;color:#fff;font-size:108px;line-height:.95;padding:14px 26px 22px;font-weight:700;letter-spacing:-.03em}
.cs-f-barn-sub{position:absolute;left:44px;bottom:60px;font-size:22px;margin:0;opacity:.85}

.cs-f-gallery{background:#0a0d14;color:#eee}
.cs-f-gallery-row{position:absolute;left:40px;right:40px;top:100px;height:430px;display:grid;grid-template-columns:1.1fr .8fr 1fr;gap:28px;align-items:center}
.cs-f-gallery-tile{height:100%;border-radius:22px;position:relative}
.cs-f-gallery-grad-1{background:radial-gradient(circle at 75% 25%,rgba(37,99,235,.75),transparent 58%),linear-gradient(135deg,#0f172a,#1e3a8a)}
.cs-f-gallery-grad-2{background:radial-gradient(circle at 30% 30%,rgba(249,115,22,.8),#1e3a8a)}
.cs-f-gallery-grad-3{background:radial-gradient(circle at 70% 25%,rgba(6,182,212,.7),#0f172a)}
.cs-f-gallery-round{border-radius:50%;height:88%}
.cs-f-gallery-disc{width:220px;height:220px;justify-self:center;border-radius:50%;box-shadow:0 0 0 18px #111827}
.cs-play{position:absolute;left:50%;top:50%;width:84px;height:84px;margin:-42px;border-radius:50%;background:#fff}
.cs-play::after{content:"";position:absolute;left:34px;top:26px;border-left:24px solid #0a0d14;border-top:16px solid transparent;border-bottom:16px solid transparent}
.cs-f-gallery-h{position:absolute;left:40px;bottom:64px;font-size:60px;letter-spacing:-.03em;line-height:1}

.cs-f-gripper{background:#e8eefc}
.cs-f-gripper .cs-nav{background:#e8eefc}
.cs-f-gripper-count{position:absolute;left:40px;top:110px;font-family:ui-monospace,monospace;font-size:18px;color:#1e3a8a}
.cs-f-gripper-h{position:absolute;left:40px;top:170px;font-size:84px;line-height:.98;color:#0a0d14;letter-spacing:-.03em;z-index:1}
.cs-f-gripper-panel{position:absolute;right:40px;bottom:40px;width:540px;height:420px;border-radius:24px;background:radial-gradient(circle at 70% 30%,rgba(249,115,22,.35),transparent 58%),linear-gradient(135deg,#0a0d14,#1e3a8a)}
.cs-f-gripper-mark{position:absolute;right:40px;top:96px;width:64px;height:64px;border-radius:12px;background:#1e3a8a;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:32px;color:#fff}

.cs-f-poster{background:#fff}
.cs-f-poster .cs-nav-cta{background:#0a0d14}
.cs-f-poster-band{position:absolute;left:0;right:0;top:64px;height:520px;background:#f97316;padding:52px 40px}
.cs-f-poster-band b{display:block;font-size:112px;line-height:.92;font-weight:700;letter-spacing:-.04em;color:#0a0d14}
.cs-dot{display:inline-block;width:56px;height:56px;border-radius:50%;background:#0a0d14;margin-right:24px;vertical-align:.05em}
.cs-f-poster-sub{position:absolute;left:40px;bottom:72px;margin:0;font-size:28px;max-width:780px;letter-spacing:-.01em}

.cs-f-clinic{background:#f3f4f6}
.cs-f-clinic .cs-nav{background:#f3f4f6}
.cs-ring{width:30px;height:30px;border-radius:50%;border:5px solid #1e3a8a;border-right-color:transparent}
.cs-f-clinic-h{position:absolute;left:36px;top:104px;font-size:230px;line-height:.9;letter-spacing:-.06em;font-weight:700;color:#0a0d14}
.cs-f-clinic-row{position:absolute;left:40px;right:40px;bottom:40px;height:300px;display:grid;grid-template-columns:1fr 1.3fr;gap:40px;align-items:end}
.cs-f-clinic-row p{font-size:26px;line-height:1.3;margin:0;max-width:460px;color:#374151}
.cs-f-clinic-card{height:100%;border-radius:18px;background:radial-gradient(circle at 80% 25%,rgba(37,99,235,.4),transparent 55%),linear-gradient(135deg,#0a0d14,#1e3a8a)}

.cs-f-mesh{background:#0a0d14;color:#f3f4f6}
.cs-f-mesh .cs-nav i{color:#f97316;font-style:normal}
.cs-f-mesh .cs-nav-cta{background:#1e3a8a;color:#fff}
.cs-f-mesh-h{position:absolute;left:40px;top:190px;font-family:ui-monospace,monospace;font-weight:600;font-size:80px;line-height:1.05;letter-spacing:-.04em;z-index:1}
.cs-f-mesh-h em{font-style:normal;color:#60a5fa}
.cs-caret{display:inline-block;width:.45em;height:.8em;background:#f97316;margin-left:.15em;vertical-align:-.05em}
.cs-f-mesh-grid{position:absolute;inset:64px 0 0;background:linear-gradient(rgb(37 99 235 / .12) 1px,transparent 1px) 0 0/48px 48px,linear-gradient(90deg,rgb(37 99 235 / .12) 1px,transparent 1px) 0 0/48px 48px}

.cs-f-foundry{background:#fff}
.cs-f-foundry-top{position:absolute;left:0;right:0;top:0;height:320px;display:grid;grid-template-columns:auto 1fr 1.25fr;gap:36px;align-items:center;padding:0 48px;border-bottom:1px solid #e5e7eb}
.cs-f-foundry-logo{position:relative;font-size:104px;font-weight:300;letter-spacing:-.06em;display:flex;align-items:center;color:#1e3a8a}
.cs-f-foundry-logo i{position:absolute;left:-14px;right:-14px;height:4px;background:#0a0d14;top:44%}
.cs-f-foundry-logo i+i{top:62%}
.cs-f-foundry-name{font-size:20px;line-height:1.15}
.cs-f-foundry-top b{font-size:56px;line-height:1.02;letter-spacing:-.03em}
.cs-f-foundry-bar{position:absolute;left:0;right:0;top:320px;bottom:0;background:radial-gradient(ellipse 65% 80% at 75% 40%,rgba(249,115,22,.32),transparent 62%),linear-gradient(135deg,#0a0d14,#1e3a8a)}

.cs-f-audio{background:radial-gradient(ellipse 75% 80% at 82% 28%,rgba(37,99,235,.45),transparent 60%),radial-gradient(ellipse 50% 60% at 15% 85%,rgba(249,115,22,.28),transparent 60%),#0a0d14;color:#fff}
.cs-f-audio .cs-nav{background:transparent}
.cs-f-audio .cs-nav-cta{background:#1e3a8a;color:#fff}
.cs-f-audio-logo{color:#60a5fa}
.cs-f-audio-h{position:absolute;left:40px;top:140px;font-size:96px;line-height:.98;letter-spacing:-.04em;font-weight:700}
.cs-f-audio-sub{position:absolute;left:44px;top:360px;font-size:24px;max-width:520px;line-height:1.35;opacity:.82;margin:0}
.cs-f-audio-btn{position:absolute;left:44px;top:470px;background:#1e3a8a;padding:16px 30px;font-size:18px;border-radius:9999px;font-weight:600}

.cs-f-serif{background:#fff}
.cs-f-serif-h{position:absolute;left:0;right:0;top:110px;text-align:center;font-size:74px;line-height:1.02;letter-spacing:-.035em}
.cs-f-serif-h em{font-style:italic;color:#1e3a8a}
.cs-f-serif-card{position:absolute;left:160px;right:160px;top:330px;bottom:0;border-radius:20px 20px 0 0;background:radial-gradient(circle at 75% 25%,rgba(6,182,212,.38),transparent 58%),linear-gradient(135deg,#0a0d14,#1e3a8a)}

.cs-f-candy{background:#dbeafe}
.cs-f-candy .cs-nav{background:#dbeafe;border-color:rgb(30 58 138 / .12)}
.cs-f-candy .cs-nav-cta{background:#0a0d14}
.cs-f-candy-h{position:absolute;left:0;right:0;bottom:-30px;text-align:center;font-size:320px;line-height:1;font-weight:800;letter-spacing:-.06em;color:#1e3a8a}
.cs-f-candy i{position:absolute;width:150px;height:150px;border-radius:38px;box-shadow:inset -14px -18px 0 rgb(0 0 0 / .14),inset 10px 12px 0 rgb(255 255 255 / .35)}
.cs-c1{left:110px;top:150px;background:#2563eb;transform:rotate(-18deg)}
.cs-c2{left:420px;top:110px;background:#f97316;transform:rotate(12deg)}
.cs-c3{right:400px;top:170px;background:#0a0d14;transform:rotate(-8deg)}
.cs-c4{right:110px;top:120px;background:#06b6d4;transform:rotate(22deg)}

.cs-f-sponsor{background:#f3f4f6}
.cs-f-sponsor .cs-nav{background:#fff}
.cs-f-sponsor .cs-nav-cta{background:#1e3a8a}
.cs-f-sponsor-row{position:absolute;left:40px;right:40px;top:120px;bottom:40px;display:grid;grid-template-columns:1fr 1.1fr;gap:40px}
.cs-f-sponsor-row b{font-size:66px;line-height:1.02;letter-spacing:-.035em;padding-top:30px}
.cs-f-sponsor-card{border-radius:20px;background:radial-gradient(circle at 25% 75%,rgba(249,115,22,.35),transparent 55%),linear-gradient(135deg,#0a0d14,#1e3a8a)}
.cs-f-sponsor-logo{font-size:20px;color:#1e3a8a}

@container cs (max-width: 720px){
  .cs-stage{top:64px;bottom:72px;overflow:hidden}
  .cs-card{top:82%}
  .cs-label{top:clamp(16px,4cqw,28px);transform:none}
  .cs-big{font-size:15px}
}
@media (prefers-reduced-motion: reduce){
  .cs-cursor span,.cs-card::after,.cs-cta{transition:none}
}
`;
