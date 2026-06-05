import { useState } from "react";
import { Users, CreditCard, HelpCircle, Settings, LogOut, ChevronRight, Moon, Sun, Pencil, Percent, Zap, Utensils, MapPin } from "lucide-react";
import profilePic from "../../imports/image-9.png";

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
  amber: "#F59E0B",
  error: "#EF4444",
};
const F = "'Plus Jakarta Sans', sans-serif";

const stats = [
  { value: "12", label: "Saved Restaurants" },
  { value: "3,240 EGP", label: "Value Unlocked" },
  { value: "28", label: "Dined Out" },
  { value: "3", label: "Level" },
];

const menuItems = [
  { icon: Users, label: "Friends", color: C.emerald },
  { icon: CreditCard, label: "Membership", color: C.emerald },
  { icon: HelpCircle, label: "Help & Support", color: C.emerald },
  { icon: Settings, label: "Settings", color: C.emerald },
];

const perks = [
  { icon: Percent, label: "Save an average of 120 EGP per deal" },
  { icon: Zap, label: "Unlock flash deals like 10 EGP pizza" },
  { icon: Utensils, label: "Explore 500+ Cairo restaurants" },
  { icon: MapPin, label: "Use in Cairo & Giza" },
];

export default function ProfileScreen({ onLogout, onShowSubscription }: { onLogout?: () => void; onShowSubscription?: () => void }) {
  const [darkMode, setDarkMode] = useState(false);
  const [activeView, setActiveView] = useState<"profile" | "membership">("profile");

  if (activeView === "membership") {
    return (
      <div style={{ height: "100%", overflowY: "auto", background: C.paper, scrollbarWidth: "none" } as any}>
        {/* Header */}
        <div style={{ padding: "52px 16px 16px" }}>
          <button onClick={() => setActiveView("profile")} style={{ background: C.bone, border: "none", borderRadius: 99, width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", marginBottom: 12 }}>
            <ChevronRight size={18} color={C.ink} style={{ transform: "rotate(180deg)" }} />
          </button>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.ink, letterSpacing: "-0.03em", fontFamily: F }}>Membership</div>
        </div>

        {/* Join card */}
        <div style={{ margin: "0 16px", borderRadius: 20, background: C.emerald, padding: "24px 22px", overflow: "hidden", position: "relative" }}>
          <div style={{ position: "absolute", right: -20, top: -20, width: 120, height: 120, borderRadius: 99, background: "rgba(255,255,255,0.15)" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40 }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.forest, letterSpacing: "-0.03em", fontFamily: F }}>Join EatNow</div>
            <div style={{ width: 44, height: 44, background: C.forest, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: C.emerald, fontSize: 20, fontWeight: 900 }}>N</span>
            </div>
          </div>
          <button onClick={onShowSubscription} style={{ width: "100%", background: C.forest, color: "#fff", border: "none", borderRadius: 14, height: 50, fontSize: 15, fontWeight: 700, fontFamily: F, cursor: "pointer" }}>
            Start membership
          </button>
        </div>

        {/* Perks */}
        <div style={{ padding: "24px 16px 100px" }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: C.ink, letterSpacing: "-0.02em", fontFamily: F, marginBottom: 14 }}>Your perks</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {perks.map((p, i) => {
              const Icon = p.icon;
              return (
                <div key={i} style={{ background: "#fff", borderRadius: 16, border: `1px solid ${C.line}`, padding: "16px 14px", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
                  <div style={{ width: 38, height: 38, background: C.mint, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12 }}>
                    <Icon size={18} color={C.forest} />
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: F, lineHeight: 1.4 }}>{p.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ height: "100%", overflowY: "auto", background: C.paper, scrollbarWidth: "none" } as any}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "52px 16px 16px" }}>
        <span style={{ fontSize: 22, fontWeight: 800, color: C.ink, letterSpacing: "-0.03em", fontFamily: F }}>You</span>
        <button style={{ display: "flex", alignItems: "center", gap: 6, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 99, padding: "7px 14px", cursor: "pointer" }}>
          <Pencil size={13} color={C.slate} />
          <span style={{ fontSize: 13, fontWeight: 500, color: C.slate, fontFamily: F }}>Edit profile</span>
        </button>
      </div>

      {/* Identity block */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "8px 16px 20px" }}>
        <div style={{ position: "relative" }}>
          <div style={{ width: 80, height: 80, borderRadius: 99, overflow: "hidden", border: "2px solid #fff", boxShadow: "0 0 0 2px rgba(18,195,145,0.3)" }}>
            <img src={profilePic} alt="Marwan Darwish" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} />
          </div>
          <div style={{ position: "absolute", bottom: 2, right: 2, width: 14, height: 14, background: C.emerald, borderRadius: 99, border: "2px solid #fff" }} />
        </div>
        <div style={{ fontSize: 18, fontWeight: 800, color: C.ink, letterSpacing: "-0.02em", fontFamily: F, marginTop: 12 }}>Marwan Darwish</div>
        <div style={{ fontSize: 13, color: C.muted, fontFamily: F, marginTop: 3 }}>EatNow Member since Jan 2025</div>
        <div style={{ marginTop: 8, background: C.amber, color: "#fff", borderRadius: 99, padding: "4px 14px", fontSize: 12, fontWeight: 700, fontFamily: F, display: "flex", alignItems: "center", gap: 6 }}>
          <span>Level 3</span>
          <span style={{ width: 1, height: 10, background: "rgba(255,255,255,0.4)", borderRadius: 1 }} />
          <span>Explorer</span>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "0 16px" }}>
        {stats.map((s, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.line}`, padding: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: C.ink, letterSpacing: "-0.02em", fontFamily: F }}>{s.value}</div>
            <div style={{ fontSize: 12, color: C.muted, fontFamily: F, marginTop: 3 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Referral card */}
      <div style={{ margin: "16px 16px 0", borderRadius: 18, background: C.forest, padding: "20px 18px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", right: -24, top: -24, width: 100, height: 100, borderRadius: 99, background: "rgba(18,195,145,0.12)" }} />
        <div style={{ fontSize: 16, fontWeight: 700, color: "#fff", fontFamily: F }}>Give a month, get a month</div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontFamily: F, marginTop: 6, lineHeight: 1.5 }}>Invite a friend and you both get one month free.</div>
        <button style={{ marginTop: 12, background: C.emerald, color: C.forest, border: "none", borderRadius: 10, padding: "9px 18px", fontSize: 13, fontWeight: 700, fontFamily: F, cursor: "pointer" }}>
          Invite a friend
        </button>
      </div>

      {/* Menu items */}
      <div style={{ margin: "16px 16px 0", background: "#fff", borderRadius: 16, border: `1px solid ${C.line}`, overflow: "hidden" }}>
        {/* Dark mode row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: `1px solid ${C.line}` }}>
          <span style={{ fontSize: 15, fontWeight: 500, color: C.ink, fontFamily: F }}>Dark Mode</span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              width: 48,
              height: 28,
              borderRadius: 99,
              background: darkMode ? C.emerald : C.bone,
              border: "none",
              cursor: "pointer",
              position: "relative",
              transition: "background 0.2s",
            }}
          >
            <div style={{
              position: "absolute",
              top: 3,
              left: darkMode ? 23 : 3,
              width: 22,
              height: 22,
              borderRadius: 99,
              background: "#fff",
              boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
              transition: "left 0.2s",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              {darkMode ? <Moon size={11} color={C.forest} /> : <Sun size={11} color={C.muted} />}
            </div>
          </button>
        </div>

        {menuItems.map((item, i) => {
          const Icon = item.icon;
          const isLast = i === menuItems.length - 1;
          const isLocked = item.label === "Membership";
          return (
            <button
              key={i}
              onClick={isLocked ? () => setActiveView("membership") : undefined}
              style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", width: "100%", background: "none", border: "none", borderBottom: isLast ? "none" : `1px solid ${C.line}`, cursor: "pointer", textAlign: "left" }}
            >
              <div style={{ width: 34, height: 34, background: C.mint, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={16} color={C.forest} />
              </div>
              <span style={{ flex: 1, fontSize: 15, fontWeight: 500, color: C.ink, fontFamily: F }}>{item.label}</span>
              <ChevronRight size={16} color={C.muted} />
            </button>
          );
        })}
      </div>

      {/* Logout */}
      <div style={{ margin: "12px 16px 0", background: "#fff", borderRadius: 16, border: `1px solid ${C.line}`, overflow: "hidden" }}>
        <button onClick={onLogout} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "16px", width: "100%", background: "none", border: "none", cursor: "pointer" }}>
          <LogOut size={16} color={C.error} />
          <span style={{ fontSize: 15, fontWeight: 600, color: C.error, fontFamily: F }}>Log out</span>
        </button>
      </div>

      {/* Safe area */}
      <div style={{ height: 100 }} />
    </div>
  );
}
