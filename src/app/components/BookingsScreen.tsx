import { useState, useRef } from "react";
import { CalendarDays, Clock, Users, MapPin, Star, ChevronLeft, CheckCircle, Zap, ArrowRight, Scissors } from "lucide-react";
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

const upcomingBookings = [
  {
    id: 1,
    restaurant: "Sequoia",
    cuisine: "Seafood · Mediterranean",
    date: "Sat, 1 Jun 2026",
    time: "7:30 PM",
    guests: 2,
    status: "Confirmed",
    deal: "2for1 Brunch",
    dealDesc: "Present this deal when you arrive. Valid for your booking tonight.",
    dealHours: "12:00 PM – 4:00 PM",
    img: "https://images.unsplash.com/photo-1762631934037-5d19a6d9454a?w=400&h=300&fit=crop&auto=format",
    imgBg: "#0D2818",
    rating: 4.9,
    location: "Corniche El Nil, Cairo",
    mapsUrl: "https://maps.google.com/?q=Sequoia+Cairo",
  },
  {
    id: 2,
    restaurant: "La Bodega",
    cuisine: "Mediterranean · Tapas",
    date: "Wed, 5 Jun 2026",
    time: "8:00 PM",
    guests: 4,
    status: "Confirmed",
    deal: "2for1 Mezze",
    dealDesc: "Show this to your waiter before ordering. One deal per table.",
    dealHours: "6:00 PM – 10:00 PM",
    img: "https://images.unsplash.com/photo-1622115837997-90c89ae689f9?w=400&h=300&fit=crop&auto=format",
    imgBg: "#201828",
    rating: 4.9,
    location: "Zamalek, Cairo",
    mapsUrl: "https://maps.google.com/?q=La+Bodega+Zamalek+Cairo",
  },
];

const pastBookings = [
  {
    id: 3,
    restaurant: "Ovio Garden Terrace",
    cuisine: "Café · Brunch",
    date: "Sun, 18 May 2026",
    time: "10:00 AM",
    guests: 2,
    status: "Completed",
    deal: "2for1 Coffee",
    dealDesc: "Deal was redeemed successfully.",
    dealHours: "8:00 AM – 12:00 PM",
    img: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=400&h=300&fit=crop&auto=format",
    imgBg: "#2E3A28",
    rating: 4.9,
    location: "Maadi, Cairo",
    mapsUrl: "https://maps.google.com/?q=Ovio+Maadi+Cairo",
  },
  {
    id: 4,
    restaurant: "Crave Maadi",
    cuisine: "Steakhouse · Grill",
    date: "Fri, 9 May 2026",
    time: "9:00 PM",
    guests: 3,
    status: "Completed",
    deal: "2for1 Main Course",
    dealDesc: "Deal was redeemed successfully.",
    dealHours: "7:00 PM – 11:00 PM",
    img: "https://images.unsplash.com/photo-1762631383486-1b81d0b80c3e?w=400&h=300&fit=crop&auto=format",
    imgBg: "#3A2010",
    rating: 4.8,
    location: "Maadi, Cairo",
    mapsUrl: "https://maps.google.com/?q=Crave+Maadi+Cairo",
  },
  {
    id: 5,
    restaurant: "Zooba",
    cuisine: "Egyptian · Street Food",
    date: "Tue, 29 Apr 2026",
    time: "1:30 PM",
    guests: 2,
    status: "Completed",
    deal: "FREE Fiteer",
    dealDesc: "Deal was redeemed successfully.",
    dealHours: "11:00 AM – 5:00 PM",
    img: "https://images.unsplash.com/photo-1762631884776-e1a2e5cd6d8d?w=400&h=300&fit=crop&auto=format",
    imgBg: "#4A2A10",
    rating: 4.7,
    location: "Downtown, Cairo",
    mapsUrl: "https://maps.google.com/?q=Zooba+Downtown+Cairo",
  },
];

type Booking = typeof upcomingBookings[0];

const THUMB_SIZE = 64;

function SwipeToRedeem({ deal, redeemed, onRedeem }: { deal: string; redeemed: boolean; onRedeem: () => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef(0);

  const getTrackWidth = () => (trackRef.current?.offsetWidth ?? 300) - THUMB_SIZE - 8;
  const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

  const onPointerDown = (e: React.PointerEvent) => {
    if (redeemed) return;
    setIsDragging(true);
    startXRef.current = e.clientX - dragX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDragging || redeemed) return;
    const max = getTrackWidth();
    setDragX(clamp(e.clientX - startXRef.current, 0, max));
  };

  const onPointerUp = () => {
    if (!isDragging || redeemed) return;
    setIsDragging(false);
    const max = getTrackWidth();
    if (dragX >= max * 0.88) { setDragX(max); onRedeem(); }
    else setDragX(0);
  };

  const progress = dragX / Math.max(getTrackWidth(), 1);

  return (
    <div>
      <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.55)", fontFamily: F, marginBottom: 10, textAlign: "center" }}>
        {redeemed ? "Deal redeemed successfully!" : "Swipe to redeem your deal"}
      </div>
      <div ref={trackRef} style={{ position: "relative", height: THUMB_SIZE + 8, background: redeemed ? C.emerald : "rgba(255,255,255,0.12)", borderRadius: 99, padding: 4, overflow: "hidden", transition: "background 0.3s", userSelect: "none" }}>
        <div style={{ position: "absolute", left: 4, top: 4, bottom: 4, width: `calc(${dragX}px + ${THUMB_SIZE / 2}px)`, background: redeemed ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)", borderRadius: 99, transition: isDragging ? "none" : "width 0.35s cubic-bezier(0.4,0,0.2,1)", pointerEvents: "none" }} />
        {!redeemed && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: 1 - progress * 1.4, pointerEvents: "none" }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: F }}>{deal}</span>
          </div>
        )}
        {redeemed && (
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
            <CheckCircle size={18} color="#fff" style={{ marginRight: 6 }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", fontFamily: F }}>Redeemed!</span>
          </div>
        )}
        <div onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp} style={{ position: "absolute", top: 4, left: 4 + dragX, width: THUMB_SIZE, height: THUMB_SIZE, borderRadius: 99, background: redeemed ? "#fff" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", cursor: redeemed ? "default" : "grab", boxShadow: "0 2px 12px rgba(0,0,0,0.2)", transition: isDragging ? "none" : "left 0.35s cubic-bezier(0.4,0,0.2,1)", touchAction: "none", zIndex: 2 }}>
          {redeemed ? <CheckCircle size={26} color={C.emerald} /> : <ArrowRight size={28} color={C.forest} strokeWidth={2.8} />}
        </div>
      </div>
    </div>
  );
}

function BookingDetail({ b, isPast, onBack }: { b: Booking; isPast: boolean; onBack: () => void }) {
  const [redeemed, setRedeemed] = useState(false);
  const stubBg = isPast ? C.bone : C.forest;
  const NOTCH = 28;

  return (
    <div style={{ height: "100%", overflowY: "auto", background: C.paper, scrollbarWidth: "none" } as any}>
      <style>{`
        @keyframes stubTear {
          0%   { transform: translateY(0)    rotate(0deg);   }
          50%  { transform: translateY(28px) rotate(2.5deg); }
          70%  { transform: translateY(22px) rotate(1.8deg); }
          100% { transform: translateY(24px) rotate(2deg);   }
        }
        @keyframes stampDrop {
          0%   { transform: rotate(-12deg) scale(2.8); opacity: 0; }
          55%  { transform: rotate(-12deg) scale(0.88); opacity: 1; }
          72%  { transform: rotate(-12deg) scale(1.07); }
          85%  { transform: rotate(-12deg) scale(0.96); }
          100% { transform: rotate(-12deg) scale(1);    opacity: 1; }
        }
      `}</style>

      {/* Hero */}
      <div style={{ position: "relative", height: 280, background: b.imgBg, flexShrink: 0 }}>
        <ImageWithFallback src={b.img} alt={b.restaurant} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 45%)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 110, background: `linear-gradient(180deg, transparent 0%, ${C.paper} 100%)` }} />
        <button onClick={onBack} style={{ position: "absolute", top: 52, left: 16, width: 38, height: 38, borderRadius: 99, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", border: "none", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
          <ChevronLeft size={20} color="#fff" />
        </button>
        <span style={{ position: "absolute", top: 58, right: 16, background: isPast ? "rgba(0,0,0,0.4)" : C.emerald, color: isPast ? "#fff" : C.forest, borderRadius: 99, padding: "4px 12px", fontSize: 11, fontWeight: 700, fontFamily: F, backdropFilter: "blur(8px)" }}>
          {b.status}
        </span>
      </div>

      {/* Content */}
      <div style={{ padding: "0 16px 140px", marginTop: -60, position: "relative", zIndex: 1 }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: C.ink, letterSpacing: "-0.03em", fontFamily: F }}>{b.restaurant}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
          <Star size={13} fill={C.emerald} color={C.emerald} />
          <span style={{ fontSize: 13, color: C.muted, fontFamily: F }}>{b.rating}</span>
          <span style={{ color: C.line, fontSize: 13 }}>·</span>
          <MapPin size={13} color={C.muted} />
          <span style={{ fontSize: 13, color: C.muted, fontFamily: F }}>{b.location}</span>
        </div>
        <div style={{ fontSize: 13, color: C.muted, fontFamily: F, marginTop: 2 }}>{b.cuisine}</div>
        <a href={b.mapsUrl} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 7, marginTop: 14, background: C.mint, borderRadius: 99, padding: "9px 18px", textDecoration: "none" }}>
          <MapPin size={15} color={C.forest} />
          <span style={{ fontSize: 13, fontWeight: 700, color: C.forest, fontFamily: F }}>Get Directions</span>
        </a>

        {/* ── TICKET ── */}
        <div style={{ position: "relative", marginTop: 20, paddingBottom: redeemed ? 32 : 0, transition: "padding-bottom 0.55s ease" }}>

          {/* ── White top — rounds bottom corners on tear ── */}
          <div style={{
            background: "#fff",
            borderRadius: "20px 20px 0 0",
            border: `1px solid ${C.line}`,
            borderBottom: "none",
            padding: "20px 20px 24px",
            boxShadow: redeemed ? "0 6px 28px rgba(0,0,0,0.10)" : "0 2px 10px rgba(0,0,0,0.05)",
            transition: "border-radius 0.4s ease, border-bottom 0.4s, box-shadow 0.4s ease",
            position: "relative",
            zIndex: 2,
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: C.muted, fontFamily: F, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 16 }}>Reservation Details</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
                  <CalendarDays size={13} color={C.emerald} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: C.muted, fontFamily: F, textTransform: "uppercase", letterSpacing: "0.05em" }}>Date</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, fontFamily: F }}>{b.date}</div>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
                  <Clock size={13} color={C.emerald} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: C.muted, fontFamily: F, textTransform: "uppercase", letterSpacing: "0.05em" }}>Time</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, fontFamily: F }}>{b.time}</div>
              </div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 4 }}>
                  <Users size={13} color={C.emerald} />
                  <span style={{ fontSize: 10, fontWeight: 700, color: C.muted, fontFamily: F, textTransform: "uppercase", letterSpacing: "0.05em" }}>Guests</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, fontFamily: F }}>{b.guests} people</div>
              </div>
            </div>
          </div>

          {/* ── PERFORATED DIVIDER — always visible ── */}
          <div style={{ position: "relative", height: NOTCH, zIndex: 2 }}>
            {/* white top half — always white */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50%", background: "#fff", borderLeft: `1px solid ${C.line}`, borderRight: redeemed ? "none" : `1px solid ${C.line}` }} />
            {/* bottom half — page bg after tear so stub is visually separate */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "50%", background: redeemed ? C.paper : stubBg, transition: "background 0.4s ease" }} />
            {/* Left notch */}
            <div style={{ position: "absolute", top: 0, left: -NOTCH / 2, width: NOTCH, height: NOTCH, borderRadius: 99, background: C.paper, zIndex: 3 }} />
            {/* Right notch */}
            <div style={{ position: "absolute", top: 0, right: -NOTCH / 2, width: NOTCH, height: NOTCH, borderRadius: 99, background: C.paper, zIndex: 3 }} />
            {/* Green dashes — always visible */}
            <div style={{
              position: "absolute", top: "50%", transform: "translateY(-50%)",
              left: NOTCH / 2 + 2, right: NOTCH / 2 + 2,
              height: 3,
              background: "repeating-linear-gradient(to right, #B0ADA6 0px, #B0ADA6 7px, transparent 7px, transparent 13px)",
              zIndex: 4,
            }} />
            {/* Scissors */}
            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 5 }}>
              <Scissors size={12} color="#B0ADA6" style={{ transform: "rotate(270deg)", display: "block" }} />
            </div>
          </div>

          {/* ── STUB — slides down + rotates on tear, stays there ── */}
          <div style={{
            background: stubBg,
            borderRadius: redeemed ? "4px 18px 20px 20px" : "0 0 20px 20px",
            padding: "20px 20px 22px",
            position: "relative",
            overflow: "hidden",
            transform: redeemed ? "translateY(24px) rotate(2deg)" : "translateY(0) rotate(0deg)",
            boxShadow: redeemed ? "0 12px 36px rgba(0,0,0,0.22)" : "none",
            transition: "transform 0.55s cubic-bezier(0.34,1.2,0.64,1), border-radius 0.4s ease, box-shadow 0.5s ease",
            zIndex: 1,
          }}>
            {!isPast && !redeemed && (
              <div style={{ position: "absolute", right: -20, top: -20, width: 100, height: 100, borderRadius: 99, background: "rgba(18,195,145,0.10)" }} />
            )}

            {/* Stamp overlay */}
            {redeemed && (
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 10 }}>
                <div style={{ animation: "stampDrop 0.5s cubic-bezier(0.22,1,0.36,1) 0.25s both", border: "3px solid rgba(18,195,145,0.85)", borderRadius: 10, padding: "10px 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 5, boxShadow: "inset 0 0 0 1.5px rgba(18,195,145,0.3)" }}>
                  <CheckCircle size={20} color="rgba(18,195,145,0.9)" />
                  <span style={{ fontSize: 17, fontWeight: 900, color: "rgba(18,195,145,0.9)", fontFamily: F, letterSpacing: "0.13em" }}>REDEEMED</span>
                </div>
              </div>
            )}

            <div style={{ position: "relative", zIndex: 1, opacity: redeemed ? 0.35 : 1, transition: "opacity 0.3s" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <Zap size={15} color={isPast ? C.muted : C.emerald} fill={isPast ? C.muted : C.emerald} />
                <span style={{ fontSize: 11, fontWeight: 700, color: isPast ? C.muted : C.emerald, fontFamily: F, textTransform: "uppercase", letterSpacing: "0.06em" }}>Your Deal</span>
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: isPast ? C.slate : "#fff", fontFamily: F, letterSpacing: "-0.02em" }}>{b.deal}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8 }}>
                <Clock size={13} color={isPast ? C.muted : "rgba(255,255,255,0.5)"} />
                <span style={{ fontSize: 13, fontWeight: 600, color: isPast ? C.muted : "rgba(255,255,255,0.7)", fontFamily: F }}>Available {b.dealHours}</span>
              </div>
              <div style={{ fontSize: 13, color: isPast ? C.muted : "rgba(255,255,255,0.65)", fontFamily: F, marginTop: 6, lineHeight: 1.5 }}>{b.dealDesc}</div>
              {!isPast && (
                <div style={{ marginTop: 20 }}>
                  <SwipeToRedeem deal={b.deal} redeemed={redeemed} onRedeem={() => setRedeemed(true)} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingCard({ b, isPast, onOpen }: { b: Booking; isPast: boolean; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      style={{ width: "100%", background: "#fff", borderRadius: 18, border: `1px solid ${C.line}`, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: 14, cursor: "pointer", textAlign: "left", padding: 0 }}
    >
      {/* Image strip + status */}
      <div style={{ display: "flex", gap: 14, padding: "14px 14px 0" }}>
        <div style={{ width: 68, height: 68, borderRadius: 12, background: b.imgBg, overflow: "hidden", flexShrink: 0 }}>
          <ImageWithFallback src={b.img} alt={b.restaurant} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: C.ink, fontFamily: F, letterSpacing: "-0.01em" }}>{b.restaurant}</div>
              <div style={{ fontSize: 12, color: C.muted, fontFamily: F, marginTop: 2 }}>{b.cuisine}</div>
            </div>
            <span style={{
              background: isPast ? C.bone : C.mint,
              color: isPast ? C.muted : C.forest,
              borderRadius: 99,
              padding: "3px 10px",
              fontSize: 11,
              fontWeight: 700,
              fontFamily: F,
              flexShrink: 0,
            }}>
              {b.status}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 5 }}>
            <Star size={11} fill={C.emerald} color={C.emerald} />
            <span style={{ fontSize: 12, color: C.muted, fontFamily: F }}>{b.rating} · {b.location}</span>
          </div>
        </div>
      </div>

      <div style={{ height: 1, background: C.line, margin: "12px 0 0" }} />

      {/* Date / time / guests row */}
      <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 14px 10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <CalendarDays size={13} color={C.muted} />
          <span style={{ fontSize: 12, color: C.slate, fontFamily: F, fontWeight: 500 }}>{b.date}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Clock size={13} color={C.muted} />
          <span style={{ fontSize: 12, color: C.slate, fontFamily: F, fontWeight: 500 }}>{b.time}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Users size={13} color={C.muted} />
          <span style={{ fontSize: 12, color: C.slate, fontFamily: F, fontWeight: 500 }}>{b.guests} guests</span>
        </div>
      </div>

      {/* Deal hours + directions row */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "0 14px 12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <Zap size={12} color={C.emerald} fill={C.emerald} />
          <span style={{ fontSize: 11, fontWeight: 600, color: C.muted, fontFamily: F }}>{b.dealHours}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <MapPin size={12} color={C.muted} />
          <span style={{ fontSize: 11, fontWeight: 600, color: C.muted, fontFamily: F }}>{b.location}</span>
        </div>
      </div>

      {/* Bottom CTA row */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "0 14px 14px" }}>
        <span style={{ background: C.emerald, color: C.forest, borderRadius: 99, padding: "5px 13px", fontSize: 11, fontWeight: 700, fontFamily: F, flexShrink: 0 }}>
          {b.deal}
        </span>
        <div style={{ flex: 1 }} />
        <div style={{
          background: isPast ? C.bone : C.forest,
          borderRadius: 12,
          padding: "9px 16px",
          display: "flex",
          alignItems: "center",
          gap: 6,
        }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: isPast ? C.slate : "#fff", fontFamily: F }}>
            {isPast ? "View booking" : "Redeem deal"}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function BookingsScreen() {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [selected, setSelected] = useState<Booking | null>(null);

  const items = tab === "upcoming" ? upcomingBookings : pastBookings;
  const isPast = tab === "past";

  if (selected) {
    return (
      <BookingDetail
        b={selected}
        isPast={pastBookings.some(p => p.id === selected.id)}
        onBack={() => setSelected(null)}
      />
    );
  }

  return (
    <div style={{ height: "100%", overflowY: "auto", background: C.paper, scrollbarWidth: "none" } as any}>
      {/* Header */}
      <div style={{ padding: "52px 16px 16px", background: C.paper, position: "sticky", top: 0, zIndex: 10, borderBottom: `1px solid ${C.line}` }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: C.ink, letterSpacing: "-0.03em", fontFamily: F, marginBottom: 14 }}>Bookings</div>
        <div style={{ display: "flex", background: C.bone, borderRadius: 12, padding: 3 }}>
          {(["upcoming", "past"] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1,
                padding: "8px 0",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                background: tab === t ? "#fff" : "transparent",
                color: tab === t ? C.ink : C.muted,
                fontSize: 13,
                fontWeight: tab === t ? 700 : 500,
                fontFamily: F,
                boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                transition: "all 0.2s",
                textTransform: "capitalize",
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "16px 16px 100px" }}>
        {items.length === 0 ? (
          <div style={{ textAlign: "center", paddingTop: 60 }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>📅</div>
            <div style={{ fontSize: 17, fontWeight: 700, color: C.ink, fontFamily: F }}>No bookings yet</div>
            <div style={{ fontSize: 14, color: C.muted, fontFamily: F, marginTop: 6 }}>Discover amazing restaurants and book your next meal</div>
          </div>
        ) : (
          items.map(b => (
            <BookingCard
              key={b.id}
              b={b as any}
              isPast={isPast}
              onOpen={() => setSelected(b as any)}
            />
          ))
        )}
      </div>
    </div>
  );
}
