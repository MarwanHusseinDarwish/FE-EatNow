import { useState } from "react";
import { ChevronDown, Search, ChevronRight, Star, Users } from "lucide-react";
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
  sand: "#F4EFE6",
  amber: "#F59E0B",
};

const F = "'Plus Jakarta Sans', sans-serif";

interface Restaurant {
  id: number;
  name: string;
  cuisine: string;
  rating: number;
  reviews: number;
  distance: string;
  deals: string[];
  badge: string;
  isNew?: boolean;
  hasFlash?: boolean;
  img: string;
  imgBg: string;
}

const restaurants: Restaurant[] = [
  { id: 1, name: "Ovio Garden Terrace", cuisine: "Café, Brunch", rating: 4.9, reviews: 652, distance: "1.2", deals: ["2for1 Coffee", "FREE Croissant"], badge: "🔥 1.9k+", hasFlash: true, img: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=400&h=250&fit=crop&auto=format", imgBg: "#2E3A28" },
  { id: 2, name: "Crave Maadi", cuisine: "Steakhouse, Grill", rating: 4.8, reviews: 312, distance: "3.5", deals: ["2for1 Main Course"], badge: "🔥 500+", hasFlash: true, img: "https://images.unsplash.com/photo-1762631383486-1b81d0b80c3e?w=400&h=250&fit=crop&auto=format", imgBg: "#3A2010" },
  { id: 3, name: "Zooba", cuisine: "Egyptian, Street Food", rating: 4.7, reviews: 1240, distance: "2.1", deals: ["FREE Fiteer", "2for1 Snack"], badge: "🔥 1.2k+", hasFlash: true, img: "https://images.unsplash.com/photo-1762631884776-e1a2e5cd6d8d?w=400&h=250&fit=crop&auto=format", imgBg: "#4A2010" },
  { id: 4, name: "Sequoia", cuisine: "Seafood, Mediterranean", rating: 4.9, reviews: 2890, distance: "5.3", deals: ["2for1 Brunch"], badge: "🔥 2.3k+", img: "https://images.unsplash.com/photo-1762631934037-5d19a6d9454a?w=400&h=250&fit=crop&auto=format", imgBg: "#0D2818" },
  { id: 5, name: "Kiri Sushi & Ramen", cuisine: "Japanese, Sushi", rating: 4.8, reviews: 445, distance: "4.1", deals: ["2for1 Sushi Roll"], badge: "NEW", isNew: true, img: "https://images.unsplash.com/photo-1580821082847-c53037ecfe0a?w=400&h=250&fit=crop&auto=format", imgBg: "#1A1828" },
  { id: 6, name: "Cairo Kitchen", cuisine: "Egyptian, Traditional", rating: 4.6, reviews: 893, distance: "0.8", deals: ["2for1 Koshary", "FREE Drink"], badge: "🔥 900+", img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=400&h=250&fit=crop&auto=format", imgBg: "#283818" },
  { id: 7, name: "La Bodega", cuisine: "Mediterranean, Tapas", rating: 4.9, reviews: 1567, distance: "2.8", deals: ["2for1 Mezze", "FREE Hummus"], badge: "🔥 1.2k+", img: "https://images.unsplash.com/photo-1622115837997-90c89ae689f9?w=400&h=250&fit=crop&auto=format", imgBg: "#201828" },
  { id: 8, name: "The Smokehouse", cuisine: "BBQ, American", rating: 4.8, reviews: 678, distance: "3.2", deals: ["2for1 Ribs", "FREE Side"], badge: "NEW", isNew: true, img: "https://images.unsplash.com/photo-1651440204296-a79fa9988007?w=400&h=250&fit=crop&auto=format", imgBg: "#2A1808" },
  { id: 9, name: "Taboula Lebanese", cuisine: "Lebanese, Mezze", rating: 4.7, reviews: 456, distance: "1.9", deals: ["2for1 Mezze Platter"], badge: "🔥 450+", img: "https://images.unsplash.com/photo-1564758564527-b97d79cb27c1?w=400&h=250&fit=crop&auto=format", imgBg: "#3A2808" },
  { id: 10, name: "Bab El Sharq", cuisine: "Levantine, Fine Dining", rating: 4.9, reviews: 789, distance: "6.1", deals: ["FREE Starter", "2for1 Main"], badge: "🔥 2.1k+", img: "https://images.unsplash.com/photo-1564759224907-65b945ff0e84?w=400&h=250&fit=crop&auto=format", imgBg: "#381820" },
];

const cuisines: { label: string; emoji: string }[] = [
  { emoji: "🍔", label: "Burgers" },
  { emoji: "☕", label: "Café" },
  { emoji: "🍕", label: "Pizza" },
  { emoji: "🍣", label: "Sushi" },
  { emoji: "🥐", label: "Breakfast" },
  { emoji: "🥩", label: "Steaks" },
  { emoji: "🌮", label: "Mexican" },
];

const sections = [
  { title: "Recently viewed", ids: [1, 3] },
  { title: "New on EatNow", ids: [4, 7, 8] },
  { title: "Top 10 must-try", ids: [3, 0, 6] },
  { title: "Trending", ids: [1, 9, 2] },
  { title: "Flash deals", ids: [5, 8, 9] },
  { title: "Loyalty rewards", ids: [2, 5, 7] },
  { title: "Top rated", ids: [0, 3, 6] },
];

const flashDealOverrides: Record<number, string[]> = {
  5: ["10 EGP Sushi Roll"],
  8: ["50% OFF Ribs"],
  9: ["Buy 1 Get 2 Mezze"],
};

function SavedCard({ r, onSelect }: { r: Restaurant; onSelect?: (r: Restaurant) => void }) {
  return (
    <div onClick={() => onSelect?.(r)} style={{
      cursor: "pointer",
      width: 140,
      flexShrink: 0,
      borderRadius: 12,
      overflow: "hidden",
      background: "#fff",
      border: `1px solid ${C.line}`,
      boxShadow: "0 2px 8px rgba(11,15,13,0.06)",
    }}>
      <div style={{ height: 90, position: "relative", background: r.imgBg, overflow: "hidden" }}>
        <ImageWithFallback
          src={r.img}
          alt={r.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        {r.hasFlash && (
          <div style={{
            position: "absolute",
            top: 6,
            right: 6,
            background: C.amber,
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
      <div style={{ padding: "8px 10px 10px" }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: C.ink, lineHeight: 1.3, fontFamily: F, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {r.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 2, marginTop: 2 }}>
          <Star size={9} fill={C.emerald} color={C.emerald} />
          <span style={{ fontSize: 10, color: C.muted, fontFamily: F }}>
            {r.rating} · {r.distance} km
          </span>
        </div>
      </div>
    </div>
  );
}

function RestaurantCard({ r, chipBg, chipColor, dealOverride, onSelect }: { r: Restaurant; chipBg?: string; chipColor?: string; dealOverride?: string[]; onSelect?: (r: Restaurant) => void }) {
  return (
    <div onClick={() => onSelect?.(r)} style={{ cursor: "pointer",
      width: 190,
      flexShrink: 0,
      borderRadius: 16,
      overflow: "hidden",
      background: "#fff",
      border: `1px solid ${C.line}`,
      boxShadow: "0 2px 8px rgba(11,15,13,0.06)",
    }}>
      <div style={{ height: 118, position: "relative", background: r.imgBg, overflow: "hidden" }}>
        <ImageWithFallback
          src={r.img}
          alt={r.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div style={{
          position: "absolute",
          top: 8,
          left: 8,
          background: r.isNew ? C.amber : "rgba(11,15,13,0.75)",
          color: "#fff",
          borderRadius: 8,
          padding: "3px 8px",
          fontSize: 10,
          fontWeight: 700,
          fontFamily: F,
          backdropFilter: "blur(4px)",
        }}>
          {r.badge}
        </div>
        {r.hasFlash && (
          <div style={{
            position: "absolute",
            top: 8,
            right: 8,
            background: C.amber,
            color: "#fff",
            borderRadius: 8,
            padding: "3px 8px",
            fontSize: 10,
            fontWeight: 800,
            fontFamily: F,
            display: "flex",
            alignItems: "center",
            gap: 3,
          }}>
            ⚡ FLASH
          </div>
        )}
      </div>
      <div style={{ padding: "10px 12px 14px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, lineHeight: 1.3, fontFamily: F, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {r.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 3 }}>
          <Star size={10} fill={C.emerald} color={C.emerald} />
          <span style={{ fontSize: 11, color: C.muted, fontFamily: F }}>
            {r.rating} ({r.reviews}) · {r.distance} km
          </span>
        </div>
        <div style={{ fontSize: 11, color: C.muted, fontFamily: F, marginTop: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {r.cuisine}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginTop: 8 }}>
          {(dealOverride ?? r.deals).map((d, i) => (
            <span key={i} style={{
              background: chipBg ?? C.emerald,
              color: chipColor ?? C.forest,
              borderRadius: 99,
              padding: "3px 8px",
              fontSize: 9,
              fontWeight: 700,
              fontFamily: F,
              whiteSpace: "nowrap",
            }}>
              {d}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Section({ title, ids, onSelectRestaurant }: { title: string; ids: number[]; onSelectRestaurant?: (r: Restaurant) => void }) {
  const items = ids.map(i => restaurants[i]).filter(Boolean);
  const isLoyalty = title === "Loyalty rewards";
  const isFlash = title === "Flash deals";
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 16px 10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {isFlash && <span style={{ fontSize: 14 }}>⚡</span>}
          <span style={{ fontSize: 17, fontWeight: 800, color: C.ink, letterSpacing: "-0.02em", fontFamily: F }}>
            {title}
          </span>
          {isFlash && (
            <span style={{ background: "#F59E0B", color: "#7A3B00", borderRadius: 99, padding: "2px 8px", fontSize: 10, fontWeight: 800, fontFamily: F }}>
              LIMITED
            </span>
          )}
        </div>
        <ChevronRight size={16} color={C.muted} />
      </div>
      <div style={{ display: "flex", gap: 12, overflowX: "auto", padding: "0 16px 4px", scrollbarWidth: "none" } as any}>
        {items.map(r => (
          <RestaurantCard
            key={r.id}
            r={r}
            chipBg={isFlash ? "#F59E0B" : isLoyalty ? "#FFD95A" : undefined}
            chipColor={isFlash ? "#7A3B00" : isLoyalty ? "#7A5C00" : undefined}
            dealOverride={isFlash ? flashDealOverrides[r.id] : undefined}
            onSelect={onSelectRestaurant}
          />
        ))}
      </div>
    </div>
  );
}

export default function HomeScreen({ onSelectRestaurant, savedRestaurants, onToggleSave, onNavigateToDiscover, onShowSubscription }: { onSelectRestaurant?: (r: any) => void; savedRestaurants?: Set<number>; onToggleSave?: (id: number) => void; onNavigateToDiscover?: () => void; onShowSubscription?: () => void }) {
  const [activeCuisine, setActiveCuisine] = useState<number | null>(null);

  return (
    <div style={{ height: "100%", overflowY: "auto", overflowX: "hidden", background: C.paper, scrollbarWidth: "none" } as any}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "52px 16px 12px", background: C.paper, position: "sticky", top: 0, zIndex: 10, borderBottom: `1px solid ${C.line}` }}>
        <button style={{ display: "flex", alignItems: "center", gap: 6, background: C.bone, border: `1px solid ${C.line}`, borderRadius: 99, cursor: "pointer", padding: "7px 14px" }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: C.ink, fontFamily: F, letterSpacing: "-0.02em" }}>Cairo</span>
          <ChevronDown size={15} color={C.ink} strokeWidth={2.5} />
        </button>
        <button style={{ width: 40, height: 40, borderRadius: 99, background: C.bone, border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Search size={18} color={C.ink} strokeWidth={2} />
        </button>
      </div>

      {/* Auto-scrolling featured strip */}
      <style>{`
        @keyframes scrollFeatured {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
      <div style={{ overflow: "hidden", padding: "14px 0 16px" }}>
        <div style={{ display: "flex", gap: 10, width: "max-content", animation: "scrollFeatured 30s linear infinite", paddingLeft: 16, paddingRight: 16 }}>
          {[...restaurants.slice(0, 8), ...restaurants.slice(0, 8)].map((r, i) => (
            <div key={`${r.id}-${i}`} onClick={() => onSelectRestaurant?.(r)} style={{
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "#fff",
              borderRadius: 16,
              padding: "6px 14px 6px 6px",
              border: `1px solid ${C.line}`,
              boxShadow: "0 2px 12px rgba(11,15,13,0.08), 0 1px 3px rgba(11,15,13,0.06)",
              cursor: "pointer",
              minWidth: 160,
            }}>
              <div style={{ width: 52, height: 52, borderRadius: 12, background: r.imgBg, overflow: "hidden", flexShrink: 0, position: "relative" }}>
                <ImageWithFallback src={r.img} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                {r.hasFlash && (
                  <div style={{ position: "absolute", bottom: 3, right: 3, background: C.amber, borderRadius: 4, padding: "2px 4px", fontSize: 8, fontWeight: 800, lineHeight: 1 }}>
                    ⚡
                  </div>
                )}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: C.ink, fontFamily: F, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", letterSpacing: "-0.01em" }}>{r.name}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 3 }}>
                  <span style={{ fontSize: 10, color: C.emerald, fontWeight: 700 }}>★</span>
                  <span style={{ fontSize: 11, color: C.slate, fontFamily: F, fontWeight: 600 }}>
                    {r.rating}
                  </span>
                  <span style={{ fontSize: 9, color: C.muted }}>·</span>
                  <span style={{ fontSize: 11, color: C.muted, fontFamily: F }}>
                    {r.distance} km
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Banner */}
      <div style={{ margin: "4px 16px 0", borderRadius: 20, overflow: "hidden", position: "relative", background: C.forest }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1651440204296-a79fa9988007?w=600&h=400&fit=crop&auto=format"
            alt="Discover EatNow"
            style={{ position: "absolute", right: 0, top: 0, width: "55%", height: "100%", objectFit: "cover", opacity: 0.6 }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, #0F3D30 55%, transparent 100%)" }} />
        </div>
        <div style={{ position: "relative", zIndex: 1, padding: "16px 18px" }}>
          <div style={{ fontSize: 10, fontWeight: 600, color: C.emerald, letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: F, marginBottom: 5 }}>MEMBERSHIP</div>
          <div style={{ fontSize: 17, fontWeight: 800, color: "#fff", lineHeight: 1.2, letterSpacing: "-0.03em", fontFamily: F, maxWidth: 180 }}>
            Discover EatNow
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", marginTop: 4, fontFamily: F, maxWidth: 170, lineHeight: 1.4 }}>
            14 days free. Explore Egypt's best restaurants from day one.
          </div>
          <button onClick={onShowSubscription} style={{ marginTop: 10, background: C.emerald, color: C.forest, border: "none", borderRadius: 10, padding: "8px 16px", fontSize: 12, fontWeight: 700, fontFamily: F, cursor: "pointer", letterSpacing: "-0.01em" }}>
            Start your free trial
          </button>
        </div>
      </div>

      {/* Cuisine pills */}
      <div style={{ display: "flex", gap: 16, overflowX: "auto", padding: "20px 16px 4px", scrollbarWidth: "none" } as any}>
        {cuisines.map((c, i) => (
          <button
            key={i}
            onClick={() => setActiveCuisine(activeCuisine === i ? null : i)}
            style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", padding: 0 }}
          >
            <div style={{
              width: 68,
              height: 68,
              borderRadius: 99,
              overflow: "hidden",
              border: activeCuisine === i ? `2.5px solid ${C.emerald}` : `1.5px solid ${C.line}`,
              boxShadow: activeCuisine === i ? `0 0 0 2px ${C.mint}` : "0 1px 4px rgba(0,0,0,0.07)",
              transition: "all 0.2s",
              background: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
              <span style={{ fontSize: 32 }}>{c.emoji}</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: activeCuisine === i ? C.forest : C.slate, fontFamily: F }}>{c.label}</span>
          </button>
        ))}
      </div>

      {/* Restaurant sections */}
      {sections.slice(0, 2).map(s => (
        <Section key={s.title} title={s.title} ids={s.ids} onSelectRestaurant={onSelectRestaurant} />
      ))}

      {/* Saved section */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "18px 16px 10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ fontSize: 17, fontWeight: 800, color: C.ink, letterSpacing: "-0.02em", fontFamily: F }}>
              Saved
            </span>
          </div>
          <ChevronRight size={16} color={C.muted} />
        </div>

        {savedRestaurants && savedRestaurants.size > 0 ? (
          <div style={{ display: "flex", gap: 10, overflowX: "auto", padding: "0 16px 4px", scrollbarWidth: "none" } as any}>
            {Array.from(savedRestaurants).map(id => {
              const r = restaurants.find(rest => rest.id === id);
              if (!r) return null;
              return <SavedCard key={r.id} r={r} onSelect={onSelectRestaurant} />;
            })}
          </div>
        ) : (
          <div style={{ margin: "0 16px 20px", background: "#fff", border: `1px solid ${C.line}`, borderRadius: 16, padding: "24px 20px", textAlign: "center" }}>
            <div style={{ fontSize: 40, marginBottom: 10 }}>❤️</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: C.ink, fontFamily: F, marginBottom: 5 }}>
              Start saving your favorites
            </div>
            <div style={{ fontSize: 12, color: C.muted, fontFamily: F, lineHeight: 1.5, marginBottom: 14 }}>
              Tap the heart on any restaurant to save it here for quick access later
            </div>
            <button onClick={onNavigateToDiscover} style={{
              background: `linear-gradient(135deg, ${C.emerald} 0%, ${C.forest} 100%)`,
              color: "#fff",
              border: "none",
              borderRadius: 12,
              padding: "10px 20px",
              fontSize: 13,
              fontWeight: 700,
              fontFamily: F,
              cursor: "pointer",
              boxShadow: `0 4px 12px ${C.emerald}40`,
            }}>
              Explore restaurants
            </button>
          </div>
        )}
      </div>

      {/* Remaining sections */}
      {sections.slice(2).map(s => (
        <Section key={s.title} title={s.title} ids={s.ids} onSelectRestaurant={onSelectRestaurant} />
      ))}

      <div style={{ height: 110 }} />
    </div>
  );
}
