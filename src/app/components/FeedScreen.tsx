import { useState } from "react";
import { Heart, Share2, MoreHorizontal, Star, MapPin, MessageCircle } from "lucide-react";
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

const feedItems = [
  {
    id: 1,
    restaurantName: "Sequoia",
    cuisine: "Seafood · Mediterranean",
    rating: 4.9,
    reviews: 2890,
    distance: "5.3",
    deals: ["2for1 Brunch", "FREE Drink"],
    img: "https://images.unsplash.com/photo-1651440204296-a79fa9988007?w=390&h=844&fit=crop&auto=format",
    imgBg: "#0D2818",
  },
  {
    id: 2,
    restaurantName: "Ovio Garden Terrace",
    cuisine: "Café · Brunch",
    rating: 4.9,
    reviews: 652,
    distance: "1.2",
    deals: ["2for1 Coffee", "FREE Croissant"],
    img: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=390&h=844&fit=crop&auto=format",
    imgBg: "#2E3A28",
  },
  {
    id: 3,
    restaurantName: "Crave Maadi",
    cuisine: "Steakhouse · Grill",
    rating: 4.8,
    reviews: 312,
    distance: "3.5",
    deals: ["2for1 Main Course"],
    img: "https://images.unsplash.com/photo-1622115837997-90c89ae689f9?w=390&h=844&fit=crop&auto=format",
    imgBg: "#3A2010",
  },
  {
    id: 4,
    restaurantName: "Zooba",
    cuisine: "Egyptian · Street Food",
    rating: 4.7,
    reviews: 1240,
    distance: "2.1",
    deals: ["FREE Fiteer", "2for1 Snack"],
    img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=390&h=844&fit=crop&auto=format",
    imgBg: "#283818",
  },
];

const friendActivity = [
  {
    id: 1,
    name: "Nour M.",
    initials: "NM",
    avatarColor: "#6C63FF",
    time: "2h ago",
    restaurant: "Sequoia",
    cuisine: "Seafood · Mediterranean",
    ordered: ["Grilled Sea Bass", "Lemon Tart"],
    rating: 5,
    review: "The Nile view at sunset is unmatched. Honestly one of the best brunches in Cairo — get the sea bass, it's incredible.",
    img: "https://images.unsplash.com/photo-1651440204296-a79fa9988007?w=200&h=200&fit=crop&auto=format",
    deal: "2for1 Brunch",
  },
  {
    id: 2,
    name: "Kareem A.",
    initials: "KA",
    avatarColor: "#F59E0B",
    time: "5h ago",
    restaurant: "Crave Maadi",
    cuisine: "Steakhouse · Grill",
    ordered: ["Ribeye Steak", "Truffle Fries"],
    rating: 4.8,
    review: "Perfectly cooked medium rare, no notes. Service was attentive without being intrusive. Will definitely be back.",
    img: "https://images.unsplash.com/photo-1622115837997-90c89ae689f9?w=200&h=200&fit=crop&auto=format",
    deal: "2for1 Main Course",
  },
  {
    id: 3,
    name: "Layla S.",
    initials: "LS",
    avatarColor: "#EC4899",
    time: "Yesterday",
    restaurant: "Ovio Garden Terrace",
    cuisine: "Café · Brunch",
    ordered: ["Eggs Benedict", "Flat White"],
    rating: 4.9,
    review: "The garden seating is so peaceful in the morning. Best Eggs Benedict in Zamalek by far. Love this place.",
    img: "https://images.unsplash.com/photo-1543352634-a1c51d9f1fa7?w=200&h=200&fit=crop&auto=format",
    deal: "2for1 Coffee",
  },
  {
    id: 4,
    name: "Omar T.",
    initials: "OT",
    avatarColor: "#10B981",
    time: "2 days ago",
    restaurant: "Zooba",
    cuisine: "Egyptian · Street Food",
    ordered: ["Koshary", "Fiteer Meshaltet"],
    rating: 4.7,
    review: "Zooba never disappoints. Such good energy, great Egyptian comfort food done right. The fiteer is a must.",
    img: "https://images.unsplash.com/photo-1547592180-85f173990554?w=200&h=200&fit=crop&auto=format",
    deal: "FREE Fiteer",
  },
  {
    id: 5,
    name: "Dina K.",
    initials: "DK",
    avatarColor: "#8B5CF6",
    time: "3 days ago",
    restaurant: "La Bodega",
    cuisine: "Mediterranean · Tapas",
    ordered: ["Mezze Platter", "Burrata", "Sangria"],
    rating: 5,
    review: "The burrata is absurdly good. Get the full mezze spread and share it — perfect for groups. Top tier vibes.",
    img: "https://images.unsplash.com/photo-1564759224907-65b945ff0e84?w=200&h=200&fit=crop&auto=format",
    deal: "2for1 Mezze",
  },
];

function FriendsView() {
  const [likes, setLikes] = useState<Record<number, boolean>>({});

  return (
    <div style={{ height: "100%", overflowY: "auto", background: C.paper, scrollbarWidth: "none", paddingTop: 100 } as any}>
      <div style={{ padding: "0 16px 100px" }}>
        {friendActivity.map(f => (
          <div key={f.id} style={{
            background: "#fff",
            borderRadius: 20,
            border: `1px solid ${C.line}`,
            marginBottom: 14,
            overflow: "hidden",
            boxShadow: "0 1px 6px rgba(11,15,13,0.06)",
          }}>
            {/* Card header */}
            <div style={{ padding: "14px 14px 0", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 99, background: f.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: "#fff", fontFamily: F }}>{f.initials}</span>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: C.ink, fontFamily: F }}>{f.name}</span>
                  <span style={{ fontSize: 12, color: C.muted, fontFamily: F }}>· {f.time}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 1 }}>
                  <MapPin size={11} color={C.emerald} />
                  <span style={{ fontSize: 12, color: C.slate, fontFamily: F, fontWeight: 500 }}>{f.restaurant}</span>
                  <span style={{ fontSize: 12, color: C.muted, fontFamily: F }}>· {f.cuisine}</span>
                </div>
              </div>
            </div>

            {/* Restaurant image + deal */}
            <div style={{ margin: "12px 14px 0", borderRadius: 14, overflow: "hidden", position: "relative", height: 160 }}>
              <ImageWithFallback src={f.img} alt={f.restaurant} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.55) 100%)" }} />
              <div style={{ position: "absolute", bottom: 10, left: 10 }}>
                <span style={{ background: C.emerald, color: C.forest, borderRadius: 99, padding: "4px 11px", fontSize: 11, fontWeight: 700, fontFamily: F }}>{f.deal}</span>
              </div>
            </div>

            {/* Rating row */}
            <div style={{ padding: "12px 14px 0", display: "flex", alignItems: "center", gap: 2 }}>
              {[1,2,3,4,5].map(s => (
                <Star key={s} size={13} fill={s <= Math.round(f.rating) ? C.emerald : C.line} color={s <= Math.round(f.rating) ? C.emerald : C.line} />
              ))}
              <span style={{ fontSize: 12, fontWeight: 700, color: C.ink, fontFamily: F, marginLeft: 4 }}>{f.rating}</span>
            </div>

            {/* Review */}
            <div style={{ padding: "8px 14px 0" }}>
              <p style={{ fontSize: 13, color: C.slate, fontFamily: F, lineHeight: 1.55, margin: 0 }}>"{f.review}"</p>
            </div>

            {/* Ordered chips */}
            <div style={{ padding: "10px 14px 0", display: "flex", flexWrap: "wrap", gap: 6 } as any}>
              <span style={{ fontSize: 11, fontWeight: 600, color: C.muted, fontFamily: F, alignSelf: "center" }}>Ordered:</span>
              {f.ordered.map((item, i) => (
                <span key={i} style={{ background: C.bone, color: C.slate, borderRadius: 99, padding: "4px 10px", fontSize: 11, fontWeight: 600, fontFamily: F }}>{item}</span>
              ))}
            </div>

            {/* Actions */}
            <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 16, borderTop: `1px solid ${C.line}`, marginTop: 12 }}>
              <button
                onClick={() => setLikes(p => ({ ...p, [f.id]: !p[f.id] }))}
                style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 0 }}
              >
                <Heart size={16} color={likes[f.id] ? "#FF4D6D" : C.muted} fill={likes[f.id] ? "#FF4D6D" : "none"} />
                <span style={{ fontSize: 12, fontWeight: 600, color: C.muted, fontFamily: F }}>Love this</span>
              </button>
              <button style={{ display: "flex", alignItems: "center", gap: 5, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <MessageCircle size={16} color={C.muted} />
                <span style={{ fontSize: 12, fontWeight: 600, color: C.muted, fontFamily: F }}>Reply</span>
              </button>
              <div style={{ flex: 1 }} />
              <button style={{ background: C.forest, color: "#fff", border: "none", borderRadius: 99, padding: "7px 16px", fontSize: 12, fontWeight: 700, fontFamily: F, cursor: "pointer" }}>
                Book too
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FeedScreen() {
  const [likes, setLikes] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<"feed" | "friends">("feed");

  const toggleLike = (id: number) => {
    setLikes(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div style={{ height: "100%", position: "relative" }}>
      {/* Floating top tab bar */}
      <div style={{
        position: "absolute",
        top: 52,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 30,
        background: activeTab === "feed" ? "rgba(0,0,0,0.45)" : "rgba(255,255,255,0.95)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: 99,
        border: activeTab === "feed" ? "1px solid rgba(255,255,255,0.18)" : `1px solid ${C.line}`,
        display: "flex",
        padding: 4,
        gap: 2,
        boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
      } as any}>
        {(["feed", "friends"] as const).map(tab => {
          const active = activeTab === tab;
          const isLight = activeTab === "friends";
          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: active ? (isLight ? C.forest : "#fff") : "transparent",
                border: "none",
                borderRadius: 99,
                padding: "7px 20px",
                cursor: "pointer",
                fontSize: 13,
                fontWeight: 700,
                fontFamily: F,
                color: active
                  ? (isLight ? "#fff" : C.ink)
                  : (isLight ? C.muted : "rgba(255,255,255,0.7)"),
                transition: "all 0.2s",
                whiteSpace: "nowrap",
              }}
            >
              {tab === "feed" ? "For You" : "Friends"}
            </button>
          );
        })}
      </div>

      {/* Content */}
      {activeTab === "feed" ? (
        <div style={{ height: "100%", overflowY: "scroll", scrollSnapType: "y mandatory", scrollbarWidth: "none" } as any}>
          {feedItems.map(item => (
            <div
              key={item.id}
              style={{ height: "100%", scrollSnapAlign: "start", position: "relative", background: item.imgBg, flexShrink: 0 }}
            >
              <ImageWithFallback
                src={item.img}
                alt={item.restaurantName}
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)" }} />

              {/* Right action bar */}
              <div style={{ position: "absolute", right: 14, bottom: 230, zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
                <button onClick={() => toggleLike(item.id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 99, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Heart size={22} color="#fff" fill={likes[item.id] ? "#FF4D6D" : "none"} strokeWidth={2} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#fff", fontFamily: F }}>Like</span>
                </button>

                <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 99, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Share2 size={20} color="#fff" strokeWidth={2} />
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#fff", fontFamily: F }}>Share</span>
                </button>

                <button style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 99, background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <MoreHorizontal size={20} color="#fff" strokeWidth={2} />
                  </div>
                </button>
              </div>

              {/* Bottom restaurant card */}
              <div style={{
                position: "absolute",
                bottom: 90,
                left: 12,
                right: 12,
                background: "#fff",
                borderRadius: 20,
                padding: 14,
                zIndex: 10,
                display: "flex",
                gap: 12,
                alignItems: "center",
                boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
              }}>
                <div style={{ width: 64, height: 64, borderRadius: 12, background: item.imgBg, overflow: "hidden", flexShrink: 0 }}>
                  <ImageWithFallback src={item.img} alt={item.restaurantName} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 16, fontWeight: 800, color: C.ink, fontFamily: F, letterSpacing: "-0.02em" }}>{item.restaurantName}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                    <Star size={12} fill={C.emerald} color={C.emerald} />
                    <span style={{ fontSize: 12, color: C.muted, fontFamily: F }}>
                      {item.rating} ({item.reviews}) · {item.distance} km · {item.cuisine}
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 6, marginTop: 8 }}>
                    {item.deals.map((d, i) => (
                      <span key={i} style={{ background: C.emerald, color: C.forest, borderRadius: 99, padding: "4px 11px", fontSize: 11, fontWeight: 700, fontFamily: F }}>
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <FriendsView />
      )}
    </div>
  );
}
