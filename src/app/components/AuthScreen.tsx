import { useState, useRef, useEffect } from "react";
import { ChevronLeft, Search, CreditCard, Utensils, ArrowRight } from "lucide-react";
import logo from "../../imports/EatNow_Logo_Horizontal.png";
import heroPhoto from "../../imports/hf_20260531_222723_331bfb61-a1a1-480c-8106-e3783d6f4e53.png";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const C = {
  emerald: "#12C391",
  forest: "#0F3D30",
  mint: "#DFF7EC",
  paper: "#FAF8F3",
  bone: "#EFEAE0",
  ink: "#0B0F0D",
  slate: "#2E3330",
  muted: "#8A8A80",
  line: "#E5E0D4",
};
const F = "'Plus Jakarta Sans', sans-serif";

type View = "welcome" | "phone" | "otp" | "details" | "onboarding";
interface Props { onAuth: () => void; }

const onboardingSteps = [
  {
    title: "Explore restaurants",
    description: "Browse 500+ partner restaurants and book your table",
    emoji: "🍽️"
  },
  {
    title: "Swipe to redeem",
    description: "Arrive and swipe your deal in front of the cashier",
    emoji: "📱"
  },
  {
    title: "Enjoy your meal",
    description: "Sit back, relax, and enjoy amazing food at great prices",
    emoji: "😋"
  },
];

const reviews = [
  {
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&auto=format",
    name: "Marwan K.",
    location: "Zamalek",
    text: "EatNow turned my Friday nights into an adventure. It's how we discover Cairo together.",
  },
  {
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
    name: "Nour M.",
    location: "Maadi",
    text: "More than just deals — it's a whole community of foodies. I find new spots every week.",
  },
  {
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&auto=format",
    name: "Sara H.",
    location: "New Cairo",
    text: "The flash deals are insane. Got 2-for-1 sushi on a Tuesday. My friends are obsessed.",
  },
];

// ── OTP boxes ─────────────────────────────────────────────────────
function OtpInput({ onComplete }: { onComplete: () => void }) {
  const [vals, setVals] = useState(["", "", "", "", "", ""]);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const update = (i: number, v: string) => {
    const digit = v.replace(/\D/g, "").slice(-1);
    const next = [...vals];
    next[i] = digit;
    setVals(next);
    if (digit && i < 5) refs.current[i + 1]?.focus();
    if (next.every(d => d !== "")) onComplete();
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !vals[i] && i > 0) {
      const next = [...vals];
      next[i - 1] = "";
      setVals(next);
      refs.current[i - 1]?.focus();
    }
  };

  return (
    <div style={{ display: "flex", gap: 10, justifyContent: "center", margin: "32px 0" }}>
      {vals.map((v, i) => (
        <input
          key={i}
          ref={el => { refs.current[i] = el; }}
          value={v}
          onChange={e => update(i, e.target.value)}
          onKeyDown={e => onKeyDown(i, e)}
          maxLength={1}
          inputMode="numeric"
          style={{
            width: 46, height: 54,
            textAlign: "center",
            fontSize: 22, fontWeight: 700, fontFamily: F, color: C.ink,
            background: v ? C.mint : "#fff",
            border: `2px solid ${v ? C.emerald : C.line}`,
            borderRadius: 14, outline: "none",
            transition: "border-color 0.15s, background 0.15s",
          }}
        />
      ))}
    </div>
  );
}

function Dots({ step, total }: { step: number; total: number }) {
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
      {Array.from({ length: total }).map((_, i) => (
        <div key={i} style={{ height: 4, width: i === step ? 28 : 8, borderRadius: 99, background: i === step ? C.emerald : C.line, transition: "width 0.25s ease" }} />
      ))}
    </div>
  );
}

export default function AuthScreen({ onAuth }: Props) {
  const [view, setView] = useState<View>("welcome");
  const [isNewUser, setIsNewUser] = useState(true);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [resendSecs, setResendSecs] = useState(30);
  const [onboardingStep, setOnboardingStep] = useState(0);

  const totalSteps = isNewUser ? 3 : 2;
  const phoneValid = phone.replace(/\D/g, "").length >= 10;

  useEffect(() => {
    if (view !== "otp") return;
    setResendSecs(30);
    const t = setInterval(() => setResendSecs(s => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, [view]);

  const goPhone = (newUser: boolean) => {
    setIsNewUser(newUser);
    setView("phone");
  };

  // ── Welcome ───────────────────────────────────────────────────────
  if (view === "welcome") {
    return (
      <div style={{ height: "100%", background: "#fff", display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Hero — fills remaining space above content */}
        <div style={{ position: "relative", flex: 1, minHeight: 0 }}>
          <img
            src={heroPhoto}
            alt="Friends dining together"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }}
          />
          {/* Bottom fade to white */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(255,255,255,0) 55%, rgba(255,255,255,1) 100%)" }} />
        </div>

        {/* Review cards — infinite marquee */}
        <style>{`
          @keyframes marquee {
            0%   { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
        <div style={{ flexShrink: 0, overflow: "hidden", marginTop: -10, paddingBottom: 4 }}>
          <div style={{ display: "flex", gap: 12, width: "max-content", animation: "marquee 22s linear infinite" }}>
            {[...reviews, ...reviews].map((r, i) => (
              <div key={i} style={{
                flexShrink: 0, width: 210,
                background: "#fff",
                borderRadius: 18,
                padding: "12px 14px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.10)",
                border: `1px solid ${C.line}`,
              }}>
                <div style={{ display: "flex", gap: 2, marginBottom: 6 }}>
                  {[1,2,3,4,5].map(s => <span key={s} style={{ color: C.emerald, fontSize: 11 }}>★</span>)}
                </div>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.slate, fontFamily: F, lineHeight: 1.55, marginBottom: 8 }}>
                  "{r.text}"
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 99, overflow: "hidden", border: `1.5px solid ${C.mint}`, flexShrink: 0 }}>
                    <ImageWithFallback src={r.avatar} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: C.ink, fontFamily: F }}>{r.name}</div>
                    <div style={{ fontSize: 10, color: C.muted, fontFamily: F }}>{r.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom content — fixed height, no flex growth */}
        <div style={{ flexShrink: 0, padding: "14px 24px 28px", display: "flex", flexDirection: "column" }}>
          {/* Logo — left aligned */}
          <img className="ml-[-5px] mr-[0px] mt-[0px] mb-[10px]"
            src={logo}
            alt="EatNow"
            style={{ width: 130, objectFit: "contain", display: "block", marginBottom: 10 }}
          />

          <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, letterSpacing: "-0.04em", fontFamily: F, lineHeight: 1.2, marginBottom: 8, whiteSpace: "nowrap" }}>
            Egypt's <span style={{ color: C.emerald }}>first social dining app.</span>
          </div>
          <div style={{ fontSize: 13, color: C.muted, fontFamily: F, lineHeight: 1.65, marginBottom: 16 }}>
            Discover hidden gems, unlock flash deals, and share your favourite bites with 50,000+ foodies.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button
              onClick={() => goPhone(true)}
              style={{ width: "100%", background: C.emerald, color: C.forest, border: "none", borderRadius: 18, padding: "17px", fontSize: 16, fontWeight: 800, fontFamily: F, cursor: "pointer" }}
            >
              Join the EatNow Community
            </button>
            <button
              onClick={() => goPhone(false)}
              style={{ width: "100%", background: C.bone, color: C.slate, border: "none", borderRadius: 18, padding: "16px", fontSize: 15, fontWeight: 600, fontFamily: F, cursor: "pointer" }}
            >
              I'm already a member
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Phone entry ───────────────────────────────────────────────────
  if (view === "phone") {
    const canContinue = phoneValid && (isNewUser ? agreed : true);
    return (
      <div style={{ height: "100%", background: "#fff", padding: "52px 24px 40px", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <button onClick={() => setView("welcome")} style={{ background: C.bone, border: "none", borderRadius: 99, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <ChevronLeft size={18} color={C.ink} />
          </button>
          <Dots step={0} total={totalSteps} />
          <div style={{ width: 38 }} />
        </div>

        <div style={{ fontSize: 30, fontWeight: 900, color: C.ink, letterSpacing: "-0.04em", fontFamily: F, lineHeight: 1.15, marginBottom: 10 }}>
          Enter your<br />mobile number
        </div>
        <div style={{ fontSize: 14, color: C.muted, fontFamily: F, lineHeight: 1.6, marginBottom: 32 }}>
          {isNewUser
            ? "We'll send a code to verify. Your number stays private — always."
            : "We'll text you a one-time code to log you back in."}
        </div>

        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <div style={{ flexShrink: 0, background: C.bone, border: `1.5px solid ${C.line}`, borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 18 }}>🇪🇬</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: C.ink, fontFamily: F }}>+20</span>
          </div>
          <input
            type="tel"
            value={phone}
            onChange={e => setPhone(e.target.value.replace(/\D/g, ""))}
            placeholder="1XX XXX XXXX"
            inputMode="numeric"
            style={{ flex: 1, background: "#fff", border: `1.5px solid ${C.line}`, borderRadius: 14, padding: "14px 16px", fontSize: 15, fontWeight: 600, color: C.ink, fontFamily: F, outline: "none" }}
          />
        </div>

        {isNewUser && (
          <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 24, cursor: "pointer" }} onClick={() => setAgreed(a => !a)}>
            <div style={{ width: 22, height: 22, borderRadius: 7, border: `2px solid ${agreed ? C.emerald : C.line}`, background: agreed ? C.emerald : "#fff", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", marginTop: 1, transition: "all 0.15s" }}>
              {agreed && <span style={{ color: "#fff", fontSize: 13, fontWeight: 900 }}>✓</span>}
            </div>
            <div style={{ fontSize: 13, color: C.slate, fontFamily: F, lineHeight: 1.6 }}>
              I accept the <span style={{ fontWeight: 700, color: C.ink }}>Terms & Conditions</span> and <span style={{ fontWeight: 700, color: C.ink }}>Privacy Policy</span>
            </div>
          </div>
        )}

        <div style={{ marginTop: "auto" }}>
          <button
            onClick={() => { if (canContinue) setView("otp"); }}
            style={{ width: "100%", background: canContinue ? C.emerald : C.bone, color: canContinue ? C.forest : C.muted, border: "none", borderRadius: 18, padding: "18px", fontSize: 16, fontWeight: 800, fontFamily: F, cursor: canContinue ? "pointer" : "default", transition: "all 0.2s" }}
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  // ── OTP ───────────────────────────────────────────────────────────
  if (view === "otp") {
    return (
      <div style={{ height: "100%", background: "#fff", padding: "52px 24px 40px", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <button onClick={() => setView("phone")} style={{ background: C.bone, border: "none", borderRadius: 99, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <ChevronLeft size={18} color={C.ink} />
          </button>
          <Dots step={1} total={totalSteps} />
          <div style={{ width: 38 }} />
        </div>

        <div style={{ fontSize: 30, fontWeight: 900, color: C.ink, letterSpacing: "-0.04em", fontFamily: F, lineHeight: 1.15, marginBottom: 10 }}>
          Enter the code
        </div>
        <div style={{ fontSize: 14, color: C.muted, fontFamily: F, lineHeight: 1.6 }}>
          Sent to <span style={{ fontWeight: 700, color: C.ink }}>+20 {phone}</span>
        </div>

        <OtpInput onComplete={() => {
          if (isNewUser) setView("details");
          else onAuth();
        }} />

        <div style={{ textAlign: "center", marginBottom: 32 }}>
          {resendSecs > 0
            ? <span style={{ fontSize: 13, color: C.muted, fontFamily: F }}>Resend code in <span style={{ fontWeight: 700, color: C.slate }}>{resendSecs}s</span></span>
            : <span onClick={() => setResendSecs(30)} style={{ fontSize: 13, fontWeight: 700, color: C.emerald, fontFamily: F, cursor: "pointer" }}>Resend code</span>}
        </div>

        <div style={{ marginTop: "auto" }}>
          <button
            onClick={() => { if (isNewUser) setView("details"); else onAuth(); }}
            style={{ width: "100%", background: C.emerald, color: C.forest, border: "none", borderRadius: 18, padding: "18px", fontSize: 16, fontWeight: 800, fontFamily: F, cursor: "pointer" }}
          >
            Verify
          </button>
        </div>
      </div>
    );
  }

  // ── Details (new users only) ──────────────────────────────────────
  if (view === "details") {
    return (
      <div style={{ height: "100%", background: "#fff", padding: "52px 24px 40px", display: "flex", flexDirection: "column", overflowY: "auto", scrollbarWidth: "none" } as any}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32 }}>
          <button onClick={() => setView("otp")} style={{ background: C.bone, border: "none", borderRadius: 99, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
            <ChevronLeft size={18} color={C.ink} />
          </button>
          <Dots step={2} total={totalSteps} />
          <div style={{ width: 38 }} />
        </div>

        <div style={{ fontSize: 30, fontWeight: 900, color: C.ink, letterSpacing: "-0.04em", fontFamily: F, lineHeight: 1.15, marginBottom: 10 }}>
          Almost there! 🎉
        </div>
        <div style={{ fontSize: 14, color: C.muted, fontFamily: F, lineHeight: 1.6, marginBottom: 28 }}>
          Tell us a little about you so we can personalise your experience.
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, fontFamily: F, marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>Full Name</div>
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Marwan Darwish"
            style={{ width: "100%", boxSizing: "border-box", background: "#fff", border: `1.5px solid ${C.line}`, borderRadius: 14, padding: "14px 16px", fontSize: 15, color: C.ink, fontFamily: F, outline: "none" }} />
        </div>

        <div style={{ marginBottom: 28 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, fontFamily: F, marginBottom: 6, letterSpacing: "0.06em", textTransform: "uppercase" }}>Email</div>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"
            style={{ width: "100%", boxSizing: "border-box", background: "#fff", border: `1.5px solid ${C.line}`, borderRadius: 14, padding: "14px 16px", fontSize: 15, color: C.ink, fontFamily: F, outline: "none" }} />
        </div>

        <div style={{ background: C.mint, borderRadius: 16, padding: "14px 16px", marginBottom: 28, display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 22 }}>🎁</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: C.forest, fontFamily: F, lineHeight: 1.5 }}>First month free — no credit card needed</span>
        </div>

        <div style={{ marginTop: "auto" }}>
          <button
            onClick={() => { if (name.trim() && email.trim()) setView("onboarding"); }}
            style={{ width: "100%", background: name.trim() && email.trim() ? C.emerald : C.bone, color: name.trim() && email.trim() ? C.forest : C.muted, border: "none", borderRadius: 18, padding: "18px", fontSize: 16, fontWeight: 800, fontFamily: F, cursor: name.trim() && email.trim() ? "pointer" : "default", transition: "all 0.2s" }}
          >
            Let's Eat 🍽
          </button>
        </div>
      </div>
    );
  }

  // ── Onboarding ────────────────────────────────────────────────────────
  if (view === "onboarding") {
    return (
      <div style={{ height: "100%", background: C.paper, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Header */}
        <div style={{
          flexShrink: 0,
          padding: "52px 24px 14px",
          textAlign: "center"
        }}>
          <div style={{
            fontSize: 26,
            fontWeight: 900,
            color: C.ink,
            fontFamily: F,
            letterSpacing: "-0.03em",
            lineHeight: 1.2,
            marginBottom: 6
          }}>
            How to use EatNow
          </div>
          <div style={{
            fontSize: 13,
            color: C.muted,
            fontFamily: F,
            lineHeight: 1.5
          }}>
            3 simple steps to start saving
          </div>
        </div>

        {/* Steps - no scrolling */}
        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 24px"
        }}>

          {/* Step 1 */}
          <div style={{
            background: "#fff",
            borderRadius: 20,
            padding: "18px 18px",
            marginBottom: 10,
            border: `2px solid ${C.line}`,
            boxShadow: "0 4px 16px rgba(11,15,13,0.06)"
          }}>
            <div style={{
              width: 54,
              height: 54,
              borderRadius: 999,
              background: `linear-gradient(135deg, ${C.mint} 0%, ${C.emerald}20 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
              boxShadow: `0 8px 24px ${C.emerald}15`
            }}>
              <div style={{ fontSize: 28 }}>🍽️</div>
            </div>
            <div style={{
              fontSize: 18,
              fontWeight: 800,
              color: C.ink,
              fontFamily: F,
              letterSpacing: "-0.02em",
              marginBottom: 6
            }}>
              1. Explore restaurants
            </div>
            <div style={{
              fontSize: 14,
              color: C.slate,
              fontFamily: F,
              lineHeight: 1.5
            }}>
              Browse 500+ partner restaurants and book your table
            </div>
          </div>

          {/* Arrow down */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            margin: "6px 0"
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="#12C391" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Step 2 */}
          <div style={{
            background: "#fff",
            borderRadius: 20,
            padding: "18px 18px",
            marginBottom: 10,
            border: `2px solid ${C.line}`,
            boxShadow: "0 4px 16px rgba(11,15,13,0.06)"
          }}>
            <div style={{
              width: 54,
              height: 54,
              borderRadius: 999,
              background: `linear-gradient(135deg, ${C.mint} 0%, ${C.emerald}20 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
              boxShadow: `0 8px 24px ${C.emerald}15`
            }}>
              <div style={{ fontSize: 28 }}>📱</div>
            </div>
            <div style={{
              fontSize: 18,
              fontWeight: 800,
              color: C.ink,
              fontFamily: F,
              letterSpacing: "-0.02em",
              marginBottom: 6
            }}>
              2. Swipe to redeem
            </div>
            <div style={{
              fontSize: 14,
              color: C.slate,
              fontFamily: F,
              lineHeight: 1.5
            }}>
              Arrive and swipe your deal in front of the cashier
            </div>
          </div>

          {/* Arrow down */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            margin: "6px 0"
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19M12 19L19 12M12 19L5 12" stroke="#12C391" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Step 3 */}
          <div style={{
            background: "#fff",
            borderRadius: 20,
            padding: "18px 18px",
            border: `2px solid ${C.line}`,
            boxShadow: "0 4px 16px rgba(11,15,13,0.06)"
          }}>
            <div style={{
              width: 54,
              height: 54,
              borderRadius: 999,
              background: `linear-gradient(135deg, ${C.mint} 0%, ${C.emerald}20 100%)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
              boxShadow: `0 8px 24px ${C.emerald}15`
            }}>
              <div style={{ fontSize: 28 }}>😋</div>
            </div>
            <div style={{
              fontSize: 18,
              fontWeight: 800,
              color: C.ink,
              fontFamily: F,
              letterSpacing: "-0.02em",
              marginBottom: 6
            }}>
              3. Enjoy your meal
            </div>
            <div style={{
              fontSize: 14,
              color: C.slate,
              fontFamily: F,
              lineHeight: 1.5
            }}>
              Sit back, relax, and enjoy amazing food at great prices
            </div>
          </div>

        </div>

        {/* Bottom CTA */}
        <div style={{
          flexShrink: 0,
          padding: "24px 24px 32px"
        }}>
          <button
            onClick={onAuth}
            style={{
              width: "100%",
              height: 52,
              background: `linear-gradient(135deg, ${C.emerald} 0%, ${C.forest} 100%)`,
              color: "#fff",
              border: "none",
              borderRadius: 16,
              fontSize: 16,
              fontWeight: 800,
              fontFamily: F,
              cursor: "pointer",
              boxShadow: `0 8px 24px ${C.emerald}40`
            }}
          >
            Get Started 🍽️
          </button>
        </div>

      </div>
    );
  }

  // This shouldn't happen
  return null;
}
