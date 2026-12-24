import { useState } from "react";
import { X } from "lucide-react";
import { WhatsAppIcon as WhatsApp } from "@/components/icons";
import Modal from "@/components/ui/Modal";
import { waLink } from "@/data/site";
import { trackWhatsApp } from "@/lib/analytics";

const SEGMENTS = [
  { num: 1, label: "10% OFF Membership", color: "#2E8DFF", text: "#04101F" },
  { num: 2, label: "Do 10 Push-ups for 15% OFF", color: "#1A2230", text: "#6FB0FF" },
  { num: 3, label: "Free Trial Week", color: "#1F6FE0", text: "#ffffff" },
  { num: 4, label: "5% OFF", color: "#1A2230", text: "#6FB0FF" },
  { num: 5, label: "Do 5 Pull-ups for 20% OFF", color: "#2E8DFF", text: "#04101F" },
  { num: 6, label: "Free Cali Terrain T-shirt", color: "#1A2230", text: "#6FB0FF" },
  { num: 7, label: "3-Day Free Pass", color: "#1F6FE0", text: "#ffffff" },
  { num: 8, label: "30s Handstand for 25% OFF", color: "#1A2230", text: "#6FB0FF" },
];
const SEG_ANGLE = 360 / SEGMENTS.length;

// Rendered only while open (Pricing.jsx), so mounting is opening.
export default function SpinWheel({ onClose }) {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [rotation, setRotation] = useState(0);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setResult(null);

    const randomIdx = Math.floor(Math.random() * SEGMENTS.length);
    const jitter = (Math.random() - 0.5) * 28;
    // 270° is the pointer (top); land the chosen segment's centre under it.
    const targetAngleMod = ((247.5 + jitter - randomIdx * SEG_ANGLE) % 360 + 360) % 360;
    const currentMod = rotation % 360;
    setRotation(rotation + 1800 + ((targetAngleMod - currentMod + 360) % 360));

    setTimeout(() => {
      setSpinning(false);
      setResult(SEGMENTS[randomIdx]);
    }, 4200);
  };

  return (
    <Modal onClose={onClose} label="New member offer" panelClassName="w-full max-w-md border border-white/10 bg-[#0E141C] p-6 text-center sm:p-8">
      <button
        type="button"
        onClick={onClose}
        data-testid="spin-wheel-close"
        aria-label="Close"
        className="absolute right-2 top-2 grid h-11 w-11 place-items-center text-[#9AA7B6] transition-colors hover:text-white"
      >
        <X className="h-5 w-5" />
      </button>

      <p className="ct-eyebrow ct-eyebrow--center justify-center">New Member Offer</p>
      <h2 className="mb-6 mt-3 font-heading text-3xl text-white">SPIN THE WHEEL</h2>

      <div className="relative mx-auto mb-6 h-72 w-72 sm:h-80 sm:w-80" aria-hidden="true">
        {/* Pointer */}
        <div className="absolute left-1/2 top-0 z-10 h-0 w-0 -translate-x-1/2 -translate-y-1 border-l-[12px] border-r-[12px] border-t-[24px] border-l-transparent border-r-transparent border-t-white" />

        <svg
          viewBox="0 0 300 300"
          className="h-full w-full"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning ? "transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none",
          }}
        >
          {SEGMENTS.map((seg, i) => {
            const angle = SEG_ANGLE * i;
            const startRad = (angle * Math.PI) / 180;
            const endRad = ((angle + SEG_ANGLE) * Math.PI) / 180;
            const midRad = ((angle + SEG_ANGLE / 2) * Math.PI) / 180;
            const tx = 150 + 90 * Math.cos(midRad);
            const ty = 150 + 90 * Math.sin(midRad);
            return (
              <g key={seg.num}>
                <path
                  d={`M150,150 L${150 + 140 * Math.cos(startRad)},${150 + 140 * Math.sin(startRad)} A140,140 0 0,1 ${150 + 140 * Math.cos(endRad)},${150 + 140 * Math.sin(endRad)} Z`}
                  fill={seg.color}
                  stroke="#0B1016"
                  strokeWidth="2"
                />
                <text
                  x={tx} y={ty} fill={seg.text}
                  fontSize="28" fontFamily="Bebas Neue, sans-serif"
                  textAnchor="middle" dominantBaseline="central"
                  transform={`rotate(${angle + SEG_ANGLE / 2}, ${tx}, ${ty})`}
                >
                  {seg.num}
                </text>
              </g>
            );
          })}
          <circle cx="150" cy="150" r="22" fill="#0B1016" stroke="#2E8DFF" strokeWidth="2" />
          <text x="150" y="150" fill="#6FB0FF" fontSize="11" fontFamily="Bebas Neue, sans-serif" textAnchor="middle" dominantBaseline="central">CT</text>
        </svg>
      </div>

      {/* Announced to screen readers when the wheel stops */}
      <div aria-live="polite">
        {!result ? (
          <button
            type="button"
            data-testid="spin-wheel-spin-btn"
            onClick={spin}
            disabled={spinning}
            className="btn-primary w-full justify-center text-sm"
          >
            {spinning ? "Spinning..." : "Spin"}
          </button>
        ) : (
          <div className="space-y-4">
            <div className="border border-[#2E8DFF]/40 bg-[#2E8DFF]/10 p-4">
              <p className="mb-1 text-xs uppercase tracking-widest text-[#9AA7B6]">Number {result.num}</p>
              <p data-testid="spin-wheel-result" className="font-heading text-2xl text-white">{result.label}</p>
            </div>
            <a
              data-testid="spin-wheel-whatsapp-share"
              href={waLink(`Hi Cali Terrain! I spun the wheel and got Number ${result.num}: "${result.label}". I'd like to claim this offer!`)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsApp("spin_wheel")}
              className="flex min-h-12 w-full items-center justify-center gap-2 bg-[#25D366] px-6 py-3 text-sm font-bold uppercase tracking-wider text-[#04101F] transition-colors duration-200 hover:bg-[#3FE07C]"
            >
              <WhatsApp className="h-4 w-4" /> Claim on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => setResult(null)}
              className="min-h-11 text-xs text-[#9AA7B6] underline underline-offset-2 transition-colors hover:text-white"
            >
              Spin again
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
