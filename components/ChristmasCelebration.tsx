"use client";

import { useEffect, useState } from "react";

const CTA_LINK = "#contact";
const KEY = "ybc-xmas-2026";
const SHOW_UNTIL = new Date("2027-01-02T23:59:59"); // hides itself after this
const FACES = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(270deg)", "rotateX(90deg)", "rotateX(-90deg)"];
const SNOW = ["#fff", "#fff000", "#fff", "#ed3038"];
// side, distance from edge (px), string length (px), colour
const GEMS = [
  ["left", 24, 40, "#ed3038"],
  ["left", 76, 96, "#fff000"],
  ["right", 90, 80, "#fff000"],
  ["right", 34, 48, "#ed3038"],
] as const;

export default function ChristmasCelebration() {
  const [active, setActive] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (new Date() > SHOW_UNTIL) return;
    setActive(true);
    try { if (sessionStorage.getItem(KEY) === "1") return; } catch {}
    const t = setTimeout(() => setOpen(true), 800);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    try { sessionStorage.setItem(KEY, "1"); } catch {}
    setOpen(false);
  };

  if (!active) return null;

  return (
    <>
      <style>{css}</style>

      <div className="xm-deco" aria-hidden="true">
        {GEMS.map(([side, x, len, color], i) => (
          <span key={i} className="xm-hang" style={{ [side]: x, height: len, animationDelay: `-${i * 1.3}s` }}>
            <b style={{ background: color }} />
          </span>
        ))}
        {Array.from({ length: 36 }, (_, i) => (
          <i
            key={i}
            style={{
              left: `${(i * 37 + 3) % 100}%`,
              width: 3 + (i % 5),
              height: 3 + (i % 5),
              background: SNOW[i % 4],
              animationDuration: `${9 + (i % 7)}s`,
              animationDelay: `-${(i * 1.7) % 15}s`,
            }}
          />
        ))}
      </div>

      {open ? (
        <aside className="xm-card" aria-label="Christmas greeting">
          <div className="xm-scene" aria-hidden="true">
            <div className="xm-cube">
              {FACES.map((f) => <span key={f} style={{ transform: `${f} translateZ(32px)` }} />)}
            </div>
          </div>
          <button className="xm-close" onClick={close} aria-label="Close greeting">✕</button>
          <h2>Celebrate the Magic of Christmas!</h2>
          <p>Celebrate the season with joy, new beginnings, and endless possibilities. Wishing you a wonderful holiday!</p>
          <a className="btn btn-yellow" href={CTA_LINK} onClick={close}>Talk to Our Team</a>
        </aside>
      ) : (
        <button className="xm-pill" onClick={() => setOpen(true)}>🎄 Merry Christmas</button>
      )}
    </>
  );
}

const css = `
.xm-deco{position:fixed;inset:var(--header-h,72px) 0 0;overflow:hidden;pointer-events:none;z-index:40}
.xm-deco i{position:absolute;top:-12px;opacity:.75;transform:rotate(45deg);animation:xm-fall linear infinite}
.xm-hang{position:absolute;top:0;width:1px;background:rgba(255,240,0,.6);transform-origin:top;animation:xm-swing 3.5s ease-in-out infinite alternate}
.xm-hang b{position:absolute;top:100%;left:-17px;width:34px;height:38px;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);background-image:linear-gradient(135deg,rgba(255,255,255,.55) 0 33%,transparent 33% 66%,rgba(0,0,0,.35) 66%)!important}
.xm-card{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:61;width:min(350px,calc(100vw - 32px));padding:52px 24px 24px;text-align:center;border:2px solid transparent;border-radius:16px;background:linear-gradient(#242424,#1b1b1b) padding-box,linear-gradient(90deg,#fff000,#ed3038,#fff000,#ed3038,#fff000) border-box;background-size:100% 100%,200% 100%;box-shadow:0 24px 60px -16px rgba(237,48,56,.55);animation:xm-in .7s cubic-bezier(.2,.8,.2,1) both,xm-border 4s linear infinite}
.xm-card h2{color:#ed3038;font-size:1.65rem;font-weight:800;text-transform:uppercase;text-wrap:balance;text-shadow:1px 1px 0 #8a8200,2px 2px 0 #8a8200,3px 3px 0 #736c00,4px 4px 0 #736c00,0 10px 18px rgba(0,0,0,.6)}
.xm-card p{color:#ddd;font-size:.9rem;margin:14px 0 18px}
.xm-scene{position:absolute;top:-36px;left:50%;width:64px;height:64px;margin-left:-32px;perspective:500px}
.xm-cube{position:relative;width:64px;height:64px;transform-style:preserve-3d;animation:xm-spin 7s linear infinite}
.xm-cube span{position:absolute;inset:0;border:1px solid rgba(0,0,0,.25);background:linear-gradient(90deg,transparent 42%,#fff000 42% 58%,transparent 58%),#ed3038}
.xm-cube span:nth-child(even){filter:brightness(.75)}
.xm-close{position:absolute;top:8px;right:8px;width:36px;height:36px;border-radius:50%;color:#fff;background:rgba(255,255,255,.08)}
.xm-pill{position:fixed;left:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:61;min-height:48px;padding:0 18px;border-radius:8px;background:#ed3038;color:#fff;font-weight:700}
@keyframes xm-fall{to{transform:translate(40px,108vh) rotate(405deg)}}
@keyframes xm-swing{from{transform:rotate(5deg)}to{transform:rotate(-5deg)}}
@keyframes xm-spin{from{transform:rotateX(-24deg) rotateY(0)}to{transform:rotateX(-24deg) rotateY(360deg)}}
@keyframes xm-border{to{background-position:0 0,200% 0}}
@keyframes xm-in{from{opacity:0;transform:perspective(900px) translateX(-60px) rotateY(35deg)}}
@media (max-width:640px){.xm-hang{display:none}.xm-card{padding:44px 18px 18px}.xm-card h2{font-size:1.35rem}}
@media (prefers-reduced-motion:reduce){.xm-deco i{display:none}}
`;
