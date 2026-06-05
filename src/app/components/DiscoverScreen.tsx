import { useState, useRef } from "react";
import { Search, SlidersHorizontal, Clock, ChevronDown, ArrowUpDown, Star, Map, Navigation, Utensils, List } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import pinStandard from "../../imports/EatNow_Pin_-_Standard.png";
import pinFlash from "../../imports/EatNow_Pin_-_Tonights_Picks.png";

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

const deals = [
  { id: 1, name: "Ovio Garden Terrace", cuisine: "Café, Brunch", rating: 4.9, reviews: 652, distance: "1.2", deals: ["2for1 Coffee", "FREE Croissant"], redemptions: "1.9k+", img: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=300&h=300&fit=crop&auto=format", imgBg: "#2E3A28", hasFlash: true },
  { id: 2, name: "Sequoia", cuisine: "Seafood, Mediterranean", rating: 4.9, reviews: 2890, distance: "5.3", deals: ["2for1 Brunch"], redemptions: "2.3k+", img: "https://images.unsplash.com/photo-1762631934037-5d19a6d9454a?w=300&h=300&fit=crop&auto=format", imgBg: "#0D2818", badge: "#1" },
  { id: 3, name: "Crave Maadi", cuisine: "Steakhouse, Grill", rating: 4.8, reviews: 312, distance: "3.5", deals: ["2for1 Main Course"], redemptions: "500+", img: "https://images.unsplash.com/photo-1762631383486-1b81d0b80c3e?w=300&h=300&fit=crop&auto=format", imgBg: "#3A2010", hasFlash: true },
  { id: 4, name: "Zooba", cuisine: "Egyptian, Street Food", rating: 4.7, reviews: 1240, distance: "2.1", deals: ["FREE Fiteer", "2for1 Snack"], redemptions: "1.2k+", img: "https://images.unsplash.com/photo-1762631884776-e1a2e5cd6d8d?w=300&h=300&fit=crop&auto=format", imgBg: "#4A2A10", badge: "NEW", hasFlash: true },
  { id: 5, name: "La Bodega", cuisine: "Mediterranean, Tapas", rating: 4.9, reviews: 1567, distance: "2.8", deals: ["2for1 Mezze", "FREE Hummus"], redemptions: "1.2k+", img: "https://images.unsplash.com/photo-1622115837997-90c89ae689f9?w=300&h=300&fit=crop&auto=format", imgBg: "#201828" },
  { id: 6, name: "Kiri Sushi & Ramen", cuisine: "Japanese, Sushi", rating: 4.8, reviews: 445, distance: "4.1", deals: ["2for1 Sushi Roll"], redemptions: "500+", img: "https://images.unsplash.com/photo-1580821082847-c53037ecfe0a?w=300&h=300&fit=crop&auto=format", imgBg: "#1A1828", badge: "#2" },
  { id: 7, name: "The Smokehouse", cuisine: "BBQ, American", rating: 4.8, reviews: 678, distance: "3.2", deals: ["2for1 Ribs", "FREE Side"], redemptions: "300+", img: "https://images.unsplash.com/photo-1651440204296-a79fa9988007?w=300&h=300&fit=crop&auto=format", imgBg: "#2A1808" },
];

const flashDeals: Record<number, string[]> = {
  1: ["10 EGP Espresso"],
  3: ["2for1 Steak"],
  4: ["10 EGP Fiteer", "FREE Snack"],
};

const mapPins = [
  { top: 34, left: 18, dealId: 1, isFlash: true },
  { top: 55, left: 50, dealId: 4, isFlash: true },
  { top: 26, left: 62, dealId: 6, isFlash: false },
  { top: 62, left: 28, dealId: 3, isFlash: true },
  { top: 18, left: 42, dealId: 2, isFlash: false },
];

// Snap points as fraction of container height where sheet top sits
const SNAP = { map: 0.80, mid: 0.46, list: 0.13 };
// When a pin is selected in list view, sheet sits lower to leave room for the popup card
const LIST_PIN_FRAC = 0.27;

type SnapKey = keyof typeof SNAP;

export default function DiscoverScreen({ onSelectRestaurant }: { onSelectRestaurant?: (r: any) => void }) {
  const [query, setQuery] = useState("");
  const [snap, setSnap] = useState<SnapKey>("mid");
  const [liveY, setLiveY] = useState<number | null>(null);
  const [selectedPin, setSelectedPin] = useState<typeof mapPins[0] | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef(0);
  const startFracRef = useRef(SNAP.mid);
  const isDragging = useRef(false);

  const containerH = () => containerRef.current?.offsetHeight ?? 750;
  // In list view with a selected pin, push sheet down to leave room for the popup above it
  const baseFrac = snap === "list" && selectedPin ? LIST_PIN_FRAC : SNAP[snap];
  const currentFrac = liveY !== null ? liveY : baseFrac;

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    startYRef.current = e.clientY;
    startFracRef.current = SNAP[snap];
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current) return;
    const delta = (e.clientY - startYRef.current) / containerH();
    const next = Math.max(0.13, Math.min(0.88, startFracRef.current + delta));
    setLiveY(next);
  };
  const onPointerUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const frac = liveY ?? SNAP[snap];
    setLiveY(null);
    if (frac < 0.30) setSnap("list");
    else if (frac > 0.66) setSnap("map");
    else setSnap("mid");
  };

  const filtered = deals.filter(d =>
    query === "" ||
    d.name.toLowerCase().includes(query.toLowerCase()) ||
    d.cuisine.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div ref={containerRef} style={{ height: "100%", position: "relative", overflow: "hidden" }}>

      {/* ── MAP (always behind) ── */}
      <div style={{ position: "absolute", inset: 0, background: "#F0EDE8" }}>
        {/* Light map grid */}
        <div style={{ position: "absolute", inset: 0, background: "#F8F6F2" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(200,195,185,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(200,195,185,0.3) 1px,transparent 1px)", backgroundSize: "32px 32px" }} />

        {/* Major road horizontal */}
        <div style={{ position: "absolute", top: "44%", left: 0, right: 0, height: 10, background: "#E8E3DA" }} />
        <div style={{ position: "absolute", top: "44%", left: 0, right: 0, height: 10, background: "#fff", opacity: 0.6 }} />
        {/* Major road vertical */}
        <div style={{ position: "absolute", top: 0, bottom: 0, left: "42%", width: 8, background: "#E8E3DA" }} />
        <div style={{ position: "absolute", top: 0, bottom: 0, left: "42%", width: 8, background: "#fff", opacity: 0.6 }} />
        {/* Minor roads */}
        <div style={{ position: "absolute", top: "22%", left: "15%", right: "8%", height: 3, background: "#E0DBD2", transform: "rotate(-4deg)" }} />
        <div style={{ position: "absolute", top: "63%", left: "8%", right: "28%", height: 3, background: "#E0DBD2", transform: "rotate(2deg)" }} />
        <div style={{ position: "absolute", top: 0, bottom: "18%", left: "70%", width: 3, background: "#E0DBD2" }} />
        <div style={{ position: "absolute", top: "32%", left: "55%", right: 0, height: 3, background: "#E0DBD2", transform: "rotate(6deg)" }} />

        {/* Green areas */}
        <div style={{ position: "absolute", top: "8%", right: "4%", width: 70, height: 55, background: "#D4E8C2", borderRadius: 10, opacity: 0.8 }} />
        <div style={{ position: "absolute", bottom: "18%", left: "54%", width: 44, height: 32, background: "#D4E8C2", borderRadius: 8, opacity: 0.7 }} />
        {/* Water */}
        <div style={{ position: "absolute", top: "70%", left: "30%", right: "20%", height: 3, background: "#BAD4E8", borderRadius: 4, opacity: 0.7 }} />

        {/* Pins */}
        {mapPins.map((pin, i) => {
          const isSelected = selectedPin?.dealId === pin.dealId;
          return (
            <div
              key={i}
              onClick={() => {
                if (isSelected) {
                  setSelectedPin(null);
                } else {
                  setSelectedPin(pin);
                  // Always snap to mid so map is visible with the popup
                  setSnap("mid");
                  setLiveY(null);
                }
              }}
              style={{ position: "absolute", top: `${pin.top}%`, left: `${pin.left}%`, zIndex: 5, transform: "translate(-50%, -100%)", cursor: "pointer", transition: "transform 0.15s ease" }}
            >
              <img
                src={pin.isFlash ? pinFlash : pinStandard}
                alt=""
                style={{ width: isSelected ? 44 : 36, height: isSelected ? 54 : 44, objectFit: "contain", filter: `drop-shadow(0 3px 8px rgba(0,0,0,${isSelected ? "0.4" : "0.28"}))`, transition: "width 0.15s ease, height 0.15s ease" }}
              />
            </div>
          );
        })}

        {/* User dot */}
        <div style={{ position: "absolute", top: "49%", left: "40%", zIndex: 5 }}>
          <div style={{ width: 16, height: 16, background: "#3B82F6", borderRadius: 99, border: "2px5px solid #fff", boxShadow: "0 0 0 5px rgba(59,130,246,0.18)" }} />
        </div>

        {/* Join EatNow card — top right */}
        <div style={{ position: "absolute", top: 56, right: 12, background: C.forest, borderRadius: 16, padding: "10px 14px", zIndex: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: C.emerald, fontFamily: F }}>Join</span>
          <div style={{ width: 32, height: 32, background: C.emerald, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: C.forest, fontSize: 16, fontWeight: 900 }}>N</span>
          </div>
        </div>

        {/* Navigation arrow — bottom right */}
        <div style={{ position: "absolute", bottom: `${(1 - currentFrac) * 100 + 12}%`, right: 12, zIndex: 8, background: "#fff", borderRadius: 99, width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 10px rgba(0,0,0,0.15)", transition: "bottom 0.35s cubic-bezier(0.4,0,0.2,1)" }}>
          <Navigation size={18} color={C.ink} />
        </div>
      </div>

      {/* ── PIN POPUP CARD ── */}
      {selectedPin && (() => {
        const r = deals.find(d => d.id === selectedPin.dealId)!;
        const shownDeals = r.hasFlash && flashDeals[r.id] ? flashDeals[r.id] : r.deals;
        return (
          <div onClick={() => {
            onSelectRestaurant?.(r);
            setSelectedPin(null);
          }} style={{
            position: "absolute",
            left: 12, right: 12,
            bottom: `calc(${(1 - currentFrac) * 100}% + 14px)`,
            zIndex: 45,
            background: "#fff",
            borderRadius: 18,
            boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
            display: "flex",
            gap: 12,
            cursor: "pointer",
            padding: 12,
            transition: "bottom 0.38s cubic-bezier(0.4,0,0.2,1)",
            animation: "pinCardIn 0.22s cubic-bezier(0.34,1.4,0.64,1)",
          }}>
            <style>{`@keyframes pinCardIn { from { opacity:0; transform:translateY(12px);} to { opacity:1; transform:translateY(0);} }`}</style>
            <div style={{ width: 72, height: 72, borderRadius: 12, background: r.imgBg, overflow: "hidden", flexShrink: 0, position: "relative" }}>
              <ImageWithFallback src={r.img} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              {r.hasFlash && (
                <div style={{
                  position: "absolute",
                  top: 4,
                  right: 4,
                  background: "#F59E0B",
                  color: "#fff",
                  borderRadius: 6,
                  padding: "2px 6px",
                  fontSize: 9,
                  fontWeight: 800,
                  fontFamily: F,
                }}>
                  ⚡
                </div>
              )}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: C.ink, fontFamily: F, letterSpacing: "-0.02em" }}>{r.name}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 3 }}>
                <Star size={11} fill={C.emerald} color={C.emerald} strokeWidth={0} />
                <span style={{ fontSize: 11, color: C.muted, fontFamily: F }}>{r.rating} · {r.distance} km · {r.cuisine}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 8 }}>
                {shownDeals.map((d, i) => (
                  <span key={i} style={{
                    background: selectedPin.isFlash ? "#F59E0B" : C.emerald,
                    color: selectedPin.isFlash ? "#7A3B00" : C.forest,
                    borderRadius: 99, padding: "4px 10px",
                    fontSize: 11, fontWeight: 700, fontFamily: F, whiteSpace: "nowrap",
                  }}>{d}</span>
                ))}
              </div>
            </div>
            <button onClick={(e) => { e.stopPropagation(); setSelectedPin(null); }} style={{ position: "absolute", top: 10, right: 10, background: C.bone, border: "none", borderRadius: 99, width: 22, height: 22, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: C.muted }}>✕</button>
          </div>
        );
      })()}

      {/* ── SEARCH BAR (always on top of map) ── */}
      <div style={{ position: "absolute", top: 52, left: 12, right: 12, zIndex: 40 }}>
        <div style={{ background: "#fff", borderRadius: 99, padding: "11px 16px", display: "flex", alignItems: "center", gap: 10, boxShadow: "0 2px 16px rgba(0,0,0,0.10)", border: `1px solid ${C.line}` }}>
          <Search size={17} color={C.muted} strokeWidth={2} />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Discover restaurants & more"
            style={{ flex: 1, border: "none", outline: "none", fontSize: 14, color: C.ink, background: "transparent", fontFamily: F }}
          />
        </div>
      </div>

      {/* ── FILTER CHIPS OVERLAY (map / mid view) ── */}
      {snap !== "list" && (
        <div style={{ position: "absolute", top: 108, left: 12, right: 12, zIndex: 40, display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" } as any}>
          {[
            { icon: <SlidersHorizontal size={13} />, label: "Filters", chevron: true },
            { icon: <Clock size={13} />, label: "Now", chevron: false },
            { icon: <Utensils size={13} />, label: "Cuisine", chevron: true },
            { icon: <ArrowUpDown size={13} />, label: "Sort", chevron: false },
          ].map((chip, i) => (
            <div key={i} style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 6, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 99, padding: "7px 14px", cursor: "pointer", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
              <span style={{ color: C.ink, display: "flex" }}>{chip.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: F }}>{chip.label}</span>
              {chip.chevron && <ChevronDown size={12} color={C.ink} strokeWidth={2.5} />}
            </div>
          ))}
        </div>
      )}

      {/* ── BOTTOM SHEET ── */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          top: `${currentFrac * 100}%`,
          zIndex: 30,
          background: "#fff",
          borderRadius: "22px 22px 0 0",
          boxShadow: "0 -3px 24px rgba(11,15,13,0.12)",
          display: "flex",
          flexDirection: "column",
          transition: liveY !== null ? "none" : "top 0.38s cubic-bezier(0.4,0,0.2,1)",
          overflow: "hidden",
        }}
      >
        {/* Drag handle */}
        <div
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          style={{ flexShrink: 0, paddingTop: 12, paddingBottom: 10, display: "flex", justifyContent: "center", cursor: "grab", touchAction: "none", userSelect: "none" } as any}
        >
          <div style={{ width: 40, height: 4, background: C.line, borderRadius: 99 }} />
        </div>

        {/* Sheet header */}
        <div style={{ flexShrink: 0, padding: "2px 16px 14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 22, fontWeight: 800, color: C.ink, letterSpacing: "-0.03em", fontFamily: F }}>Explore restaurants</span>
          {/* Map / List toggle */}
          <div style={{ display: "flex", background: C.bone, borderRadius: 99, padding: 3, gap: 2 }}>
            <button
              onClick={() => setSnap("map")}
              style={{
                display: "flex", alignItems: "center", gap: 5,
                background: snap !== "list" ? "#fff" : "transparent",
                border: "none", borderRadius: 99, padding: "6px 12px",
                cursor: "pointer",
                boxShadow: snap !== "list" ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
                transition: "all 0.18s ease",
              }}
            >
              <Map size={13} color={snap !== "list" ? C.forest : C.muted} strokeWidth={2} />
              <span style={{ fontSize: 12, fontWeight: 700, color: snap !== "list" ? C.forest : C.muted, fontFamily: F }}>Map</span>
            </button>
            <button
              onClick={() => setSnap("list")}
              style={{
                display: "flex", alignItems: "center", gap: 5,
                background: snap === "list" ? "#fff" : "transparent",
                border: "none", borderRadius: 99, padding: "6px 12px",
                cursor: "pointer",
                boxShadow: snap === "list" ? "0 1px 4px rgba(0,0,0,0.12)" : "none",
                transition: "all 0.18s ease",
              }}
            >
              <List size={13} color={snap === "list" ? C.forest : C.muted} strokeWidth={2} />
              <span style={{ fontSize: 12, fontWeight: 700, color: snap === "list" ? C.forest : C.muted, fontFamily: F }}>List</span>
            </button>
          </div>
        </div>

        {/* Filter chips (list view only) */}
        {snap === "list" && <div style={{ flexShrink: 0, display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none", padding: "0 16px 14px" } as any}>
          {[
            { icon: <SlidersHorizontal size={13} />, label: "Filters", chevron: true },
            { icon: <Clock size={13} />, label: "Now", chevron: false },
            { icon: <Utensils size={13} />, label: "Cuisine", chevron: true },
            { icon: <ArrowUpDown size={13} />, label: "Sort", chevron: false },
          ].map((chip, i) => (
            <div key={i} style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 6, background: C.bone, border: `1px solid ${C.line}`, borderRadius: 99, padding: "7px 14px", cursor: "pointer" }}>
              <span style={{ color: C.ink, display: "flex" }}>{chip.icon}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: F }}>{chip.label}</span>
              {chip.chevron && <ChevronDown size={12} color={C.ink} strokeWidth={2.5} />}
            </div>
          ))}
        </div>}

        {/* Restaurant list */}
        <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none", padding: "0 16px 100px" } as any}>
          {filtered.map(r => (
            <div key={r.id} onClick={() => onSelectRestaurant?.(r)} style={{ display: "flex", gap: 14, paddingBottom: 20, marginBottom: 20, borderBottom: `1px solid ${C.line}`, alignItems: "flex-start", cursor: "pointer" }}>
              {/* Square image */}
              <div style={{ width: 100, height: 100, borderRadius: 16, background: r.imgBg, overflow: "hidden", flexShrink: 0, position: "relative" }}>
                <ImageWithFallback src={r.img} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", top: 7, left: 7, background: "rgba(11,15,13,0.72)", borderRadius: 7, padding: "3px 7px", display: "flex", alignItems: "center", gap: 3 }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: "#fff", fontFamily: F }}>🔥 {r.redemptions}</span>
                </div>
                {r.hasFlash && (
                  <div style={{ position: "absolute", top: 7, right: 7, background: "#F59E0B", color: "#fff", borderRadius: 6, padding: "3px 6px", fontSize: 11, fontWeight: 800, fontFamily: F }}>
                    ⚡
                  </div>
                )}
                {r.badge && (
                  <div style={{ position: "absolute", bottom: 7, left: 7, background: r.badge === "NEW" ? "#F59E0B" : "rgba(11,15,13,0.82)", color: "#fff", borderRadius: 7, padding: "3px 7px", fontSize: 9, fontWeight: 700, fontFamily: F }}>
                    {r.badge}
                  </div>
                )}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0, paddingTop: 2 }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, fontFamily: F, letterSpacing: "-0.02em", lineHeight: 1.2 }}>{r.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 5, flexWrap: "nowrap", overflow: "hidden" }}>
                  <Star size={12} fill={C.emerald} color={C.emerald} strokeWidth={0} style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: C.muted, fontFamily: F, whiteSpace: "nowrap", flexShrink: 0 }}>{r.rating} ({r.reviews})</span>
                  <span style={{ color: C.line, flexShrink: 0 }}>·</span>
                  <span style={{ fontSize: 12, color: C.muted, fontFamily: F, whiteSpace: "nowrap", flexShrink: 0 }}>{r.distance} km</span>
                  <span style={{ color: C.line, flexShrink: 0 }}>·</span>
                  <span style={{ fontSize: 12, color: C.muted, fontFamily: F, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{r.cuisine}</span>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                  {(r.hasFlash && flashDeals[r.id] ? flashDeals[r.id] : r.deals).map((d, i) => (
                    <span key={i} style={{ background: r.hasFlash ? "#F59E0B" : C.emerald, color: r.hasFlash ? "#7A3B00" : C.forest, borderRadius: 99, padding: "6px 14px", fontSize: 12, fontWeight: 700, fontFamily: F, whiteSpace: "nowrap" }}>
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
