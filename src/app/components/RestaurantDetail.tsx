import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, MapPin, Clock, Bookmark, Share2, Menu, Lock, Heart, Grid3x3, MessageSquare, Info, ExternalLink, Phone, Copy, ChevronDown, Gift, RefreshCw } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const C = {
  emerald: "#12C391", forest: "#0F3D30", mint: "#DFF7EC",
  paper: "#FAF8F3", bone: "#EFEAE0", ink: "#0B0F0D",
  slate: "#2E3330", muted: "#8A8A80", line: "#E5E0D4", amber: "#F59E0B",
  teal: "#0D9488",
};
const F = "'Plus Jakarta Sans', sans-serif";

type MenuItem = { name: string; price: string; desc: string };
type MenuCat = { category: string; items: MenuItem[] };
type Review = { name: string; initial: string; avatar: string; rating: number; text: string; date: string; likes: number };
type DealState = "available" | "userBooked" | "onCooldown" | "soldOut" | "notYetOpen";
type Deal = {
  name: string;
  timeWindow: string;
  cooldown: string;
  quota: number;
  state: DealState;
  availableAt?: string;
  cooldownDays?: number;
  isFlash?: boolean;
};

const extra: Record<number, {
  address: string; hours: string; openFrom: string; openUntil: string;
  about: string; neighborhood: string; foodImages: string[]; menu: MenuCat[]; reviews: Review[]; deals: Deal[];
}> = {
  1: {
    address: "26 hassan sabri st, zamalek, cairo",
    neighborhood: "zamalek",
    hours: "daily", openFrom: "8:00", openUntil: "23:00",
    about: "ovio garden terrace is zamalek's favourite al-fresco brunch spot. tucked behind lush greenery, it offers an airy escape from the city with a menu celebrating seasonal produce and specialty coffee.",
    foodImages: [
      "https://images.unsplash.com/photo-1608835291093-394b0c943a75?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop&auto=format",
    ],
    menu: [
      { category: "brunch", items: [
        { name: "eggs benedict", price: "185 egp", desc: "poached eggs, hollandaise, sourdough" },
        { name: "avocado toast", price: "145 egp", desc: "multigrain bread, cherry tomatoes, feta" },
        { name: "shakshuka", price: "120 egp", desc: "spiced tomato, poached eggs, pita" },
      ]},
      { category: "coffee & drinks", items: [
        { name: "flat white", price: "75 egp", desc: "double ristretto, steamed milk" },
        { name: "matcha latte", price: "85 egp", desc: "ceremonial grade matcha, oat milk" },
        { name: "cold brew", price: "80 egp", desc: "12-hour steeped, served over ice" },
      ]},
      { category: "pastries", items: [
        { name: "butter croissant", price: "65 egp", desc: "freshly baked, served warm" },
        { name: "pain au chocolat", price: "75 egp", desc: "dark chocolate, laminated dough" },
      ]},
    ],
    reviews: [
      { name: "nour m.", initial: "N", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&auto=format", rating: 5, text: "best brunch in zamalek, hands down. the eggs benedict are perfect and the vibe is unmatched.", date: "2 days ago", likes: 12 },
      { name: "karim a.", initial: "K", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&h=60&fit=crop&auto=format", rating: 5, text: "used the 2-for-1 coffee deal and isSaved so much. will be back every weekend!", date: "1 week ago", likes: 8 },
      { name: "sara h.", initial: "S", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&auto=format", rating: 4, text: "gorgeous garden setting. the croissants are incredible but it gets busy on weekends.", date: "2 weeks ago", likes: 5 },
    ],
    deals: [
      { name: "10 EGP espresso", timeWindow: "flash · 14:00–16:00", cooldown: "redeemable every 3 days", quota: 15, state: "available", isFlash: true },
      { name: "2-for-1 coffee", timeWindow: "breakfast · 8:00–12:00", cooldown: "redeemable every 7 days", quota: 8, state: "available" },
      { name: "free pastry with brunch", timeWindow: "brunch · 9:00–15:00", cooldown: "redeemable every 14 days", quota: 0, state: "soldOut" },
    ],
  },
  2: {
    address: "road 216, digla, maadi, cairo",
    neighborhood: "maadi",
    hours: "mon–sat", openFrom: "12:00", openUntil: "23:30",
    about: "crave maadi is maadi's premier steakhouse, known for its perfectly aged cuts, wood-fired grill, and intimate dining room. a must-visit for serious meat lovers.",
    foodImages: [
      "https://images.unsplash.com/photo-1558030006-450675393462?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1544025162-d76594e8bb9c?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1432139509613-5c4255815697?w=300&h=300&fit=crop&auto=format",
    ],
    menu: [
      { category: "steaks", items: [
        { name: "ribeye 300g", price: "580 egp", desc: "28-day aged, served with chimichurri" },
        { name: "tenderloin 250g", price: "650 egp", desc: "prime cut, truffle butter" },
        { name: "striploin 350g", price: "520 egp", desc: "marbled, char-grilled" },
      ]},
      { category: "sides", items: [
        { name: "truffle fries", price: "95 egp", desc: "shoestring, parmesan, truffle oil" },
        { name: "creamed spinach", price: "75 egp", desc: "garlic, cream, nutmeg" },
        { name: "mac & cheese", price: "85 egp", desc: "four cheese sauce, breadcrumb crust" },
      ]},
    ],
    reviews: [
      { name: "ahmed k.", initial: "A", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&auto=format", rating: 5, text: "the ribeye was cooked to absolute perfection. best steak in cairo, no contest.", date: "3 days ago", likes: 24 },
      { name: "mona s.", initial: "M", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&auto=format", rating: 5, text: "used the 2-for-1 main deal. isSaved 650 egp and had an amazing night out!", date: "1 week ago", likes: 15 },
      { name: "omar t.", initial: "O", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&auto=format", rating: 4, text: "excellent quality. the truffle fries alone are worth the trip.", date: "3 weeks ago", likes: 9 },
    ],
    deals: [
      { name: "50% OFF ribeye", timeWindow: "flash · 15:00–17:00", cooldown: "redeemable every 5 days", quota: 8, state: "available", isFlash: true },
      { name: "2-for-1 mains", timeWindow: "lunch · 12:00–16:00", cooldown: "redeemable every 30 days", quota: 4, state: "userBooked" },
      { name: "complimentary side", timeWindow: "dinner · 18:00–22:00", cooldown: "redeemable every 21 days", quota: 12, state: "notYetOpen", availableAt: "18:00" },
    ],
  },
  3: {
    address: "4 omar ibn el khattab, heliopolis, cairo",
    neighborhood: "heliopolis",
    hours: "daily", openFrom: "9:00", openUntil: "24:00",
    about: "zooba reimagines egyptian street food in a vibrant, modern setting. from fool to fiteer, every dish celebrates the bold flavours of egypt's culinary heritage.",
    foodImages: [
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=300&h=300&fit=crop&auto=format",
    ],
    menu: [
      { category: "street classics", items: [
        { name: "fool medames", price: "45 egp", desc: "slow-cooked fava beans, cumin, lemon" },
        { name: "fiteer meshaltet", price: "85 egp", desc: "flaky layered pastry, honey or cheese" },
        { name: "koshary bowl", price: "55 egp", desc: "lentils, pasta, rice, crispy onions" },
      ]},
      { category: "snacks", items: [
        { name: "taameya wrap", price: "40 egp", desc: "egyptian falafel, tahini, vegetables" },
        { name: "hawawshi", price: "95 egp", desc: "spiced minced meat in bread" },
      ]},
    ],
    reviews: [
      { name: "layla r.", initial: "L", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&h=60&fit=crop&auto=format", rating: 5, text: "finally, proper egyptian street food done right. the fiteer is exactly like grandma used to make!", date: "1 day ago", likes: 31 },
      { name: "hassan m.", initial: "H", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&fit=crop&auto=format", rating: 5, text: "zooba gets it. authentic flavours, great atmosphere. the free fiteer deal is unbeatable.", date: "5 days ago", likes: 18 },
      { name: "dina w.", initial: "D", avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=60&h=60&fit=crop&auto=format", rating: 4, text: "so nostalgic. koshary is spot on, lines can be long but totally worth it.", date: "2 weeks ago", likes: 7 },
    ],
    deals: [
      { name: "10 EGP fiteer", timeWindow: "flash · 16:00–18:00", cooldown: "redeemable every 3 days", quota: 20, state: "available", isFlash: true },
      { name: "free fiteer with any meal", timeWindow: "all day · 9:00–24:00", cooldown: "redeemable every 15 days", quota: 22, state: "available" },
      { name: "2-for-1 koshary bowls", timeWindow: "lunch · 11:00–15:00", cooldown: "redeemable every 10 days", quota: 3, state: "onCooldown", cooldownDays: 5 },
    ],
  },
  4: {
    address: "corniche el nile, agouza, giza",
    neighborhood: "agouza",
    hours: "daily", openFrom: "13:00", openUntil: "01:00",
    about: "perched on the nile at agouza, sequoia is one of cairo's most iconic dining destinations. fresh seafood, mediterranean flavours, and breathtaking river views make every visit unforgettable.",
    foodImages: [
      "https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300&h=300&fit=crop&auto=format",
    ],
    menu: [
      { category: "seafood", items: [
        { name: "grilled sea bass", price: "420 egp", desc: "whole fish, herbs, lemon butter" },
        { name: "shrimp saganaki", price: "380 egp", desc: "tiger prawns, tomato, feta, ouzo" },
        { name: "calamari fritti", price: "220 egp", desc: "crispy squid rings, aioli" },
      ]},
      { category: "mediterranean", items: [
        { name: "mezze board", price: "195 egp", desc: "hummus, baba ghanoug, tabbouleh, pita" },
        { name: "lamb chops", price: "480 egp", desc: "herb-marinated, mint yoghurt" },
      ]},
    ],
    reviews: [
      { name: "rania f.", initial: "R", avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=60&h=60&fit=crop&auto=format", rating: 5, text: "the nile view alone is worth it. sea bass was perfectly cooked, 2-for-1 brunch is a steal.", date: "4 days ago", likes: 19 },
      { name: "tarek n.", initial: "T", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=60&h=60&fit=crop&auto=format", rating: 5, text: "best seafood restaurant in cairo. the shrimp saganaki is mind-blowing.", date: "1 week ago", likes: 14 },
      { name: "yasmine a.", initial: "Y", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop&auto=format", rating: 5, text: "magical atmosphere, incredible food. we came for the deal and stayed for 3 hours!", date: "2 weeks ago", likes: 11 },
    ],
    deals: [
      { name: "50% OFF sea bass", timeWindow: "flash · 18:00–20:00", cooldown: "redeemable every 7 days", quota: 10, state: "available", isFlash: true },
      { name: "2-for-1 brunch", timeWindow: "brunch · 13:00–17:00", cooldown: "redeemable every 21 days", quota: 6, state: "available" },
    ],
  },
  5: {
    address: "citystars mall, omar ibn el khattab, heliopolis",
    neighborhood: "heliopolis",
    hours: "daily", openFrom: "12:00", openUntil: "23:00",
    about: "kiri sushi & ramen brings the soul of tokyo to cairo. handcrafted maki rolls, steaming ramen bowls, and an omakase experience unlike anything else in egypt.",
    foodImages: [
      "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=300&h=300&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1623341214825-9f4f963727da?w=300&h=300&fit=crop&auto=format",
    ],
    menu: [
      { category: "sushi rolls", items: [
        { name: "spicy tuna roll", price: "165 egp", desc: "tuna, spicy mayo, cucumber, sesame" },
        { name: "dragon roll", price: "195 egp", desc: "shrimp tempura, avocado, eel sauce" },
        { name: "rainbow roll", price: "210 egp", desc: "assorted sashimi over california roll" },
      ]},
      { category: "ramen", items: [
        { name: "tonkotsu ramen", price: "185 egp", desc: "rich pork broth, chashu, soft egg" },
        { name: "miso ramen", price: "175 egp", desc: "white miso, corn, butter, nori" },
      ]},
    ],
    reviews: [
      { name: "hana k.", initial: "H", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&auto=format", rating: 5, text: "finally authentic sushi in cairo! the dragon roll is absolutely incredible.", date: "2 days ago", likes: 22 },
      { name: "yousef b.", initial: "Y", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&fit=crop&auto=format", rating: 4, text: "tonkotsu ramen is the real deal. rich, creamy broth. the 2-for-1 roll deal is amazing value.", date: "1 week ago", likes: 16 },
      { name: "nadia r.", initial: "N", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&h=60&fit=crop&auto=format", rating: 5, text: "best japanese restaurant in egypt. the omakase experience is next level.", date: "3 weeks ago", likes: 10 },
    ],
    deals: [
      { name: "50% OFF dragon roll", timeWindow: "flash · 14:00–16:00", cooldown: "redeemable every 4 days", quota: 12, state: "available", isFlash: true },
      { name: "2-for-1 sushi rolls", timeWindow: "all day · 12:00–23:00", cooldown: "redeemable every 14 days", quota: 15, state: "available" },
      { name: "free edamame", timeWindow: "dinner · 18:00–23:00", cooldown: "redeemable every 7 days", quota: 28, state: "available" },
    ],
  },
};

// Fallback extra data for any restaurant not in the lookup
const fallbackExtra = extra[1];
const getExtra = (id: number) => extra[id] ?? { ...fallbackExtra };

export type RestaurantData = {
  id: number; name: string; cuisine: string; rating: number;
  reviews: number; distance: string; deals: string[];
  redemptions?: string; img: string; imgBg: string; hasFlash?: boolean;
};

interface Props {
  restaurant: RestaurantData;
  onClose: () => void;
  isSaved?: boolean;
  onToggleSave?: () => void;
}

export default function RestaurantDetail({ restaurant: r, onClose, isSaved = false, onToggleSave }: Props) {
  const [tab, setTab] = useState<"overview" | "reviews" | "about">("overview");
  const [likedReviews, setLikedReviews] = useState<Set<number>>(new Set());
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
  const ex = getExtra(r.id);

  // Filter out flash deals if restaurant doesn't have hasFlash flag
  const filteredDeals = r.hasFlash ? ex.deals : ex.deals.filter(d => !d.isFlash);

  const now = new Date();
  const currentHour = now.getHours();
  const [openH] = ex.openFrom.split(":").map(Number);
  const [closeH] = ex.openUntil.split(":").map(Number);
  const isOpen = currentHour >= openH && currentHour < closeH;

  const avgRating = ex.reviews.length > 0
    ? (ex.reviews.reduce((acc, rev) => acc + rev.rating, 0) / ex.reviews.length).toFixed(1)
    : r.rating.toString();

  const toggleLike = (index: number) => {
    setLikedReviews(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div style={{ height: "100%", background: C.paper, display: "flex", flexDirection: "column", overflow: "hidden" }}>

      {/* Scrollable container */}
      <div style={{ flex: 1, overflowY: "auto", scrollbarWidth: "none" } as any}>

        {/* ── Hero image ────────────────────────────────────────── */}
        <div style={{ position: "relative", height: 280 }}>
          <ImageWithFallback src={r.img} alt={r.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          {/* Gradient that blends into paper background */}
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0) 20%, rgba(250,248,243,0) 60%, ${C.paper} 100%)` }} />

          {/* Top buttons */}
          <div style={{ position: "absolute", top: 48, left: 16, right: 16, display: "flex", justifyContent: "space-between", zIndex: 10 }}>
            <button onClick={onClose} style={{ width: 36, height: 36, borderRadius: 99, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChevronLeft size={18} color="#fff" strokeWidth={2.5} />
            </button>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => onToggleSave(s => !s)} style={{ width: 36, height: 36, borderRadius: 99, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Bookmark size={16} color="#fff" fill={isSaved ? "#fff" : "none"} strokeWidth={2.5} />
              </button>
              <button style={{ width: 36, height: 36, borderRadius: 99, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Share2 size={16} color="#fff" strokeWidth={2.5} />
              </button>
            </div>
          </div>

        </div>

        {/* ── Info section ──────────────────────────────────────── */}
        <div style={{ background: "transparent", padding: "0 20px 16px", marginTop: -40, position: "relative", zIndex: 10 }}>
          {/* Restaurant name */}
          <div style={{ fontSize: 24, fontWeight: 900, color: C.ink, fontFamily: F, letterSpacing: "-0.03em", lineHeight: 1.2, marginBottom: 4 }}>
            {r.name}
          </div>
          <div style={{ fontSize: 13, color: C.muted, fontFamily: F, marginBottom: 14 }}>{r.cuisine} · {ex.neighborhood.charAt(0).toUpperCase() + ex.neighborhood.slice(1)}</div>

          {/* Rating + reviews + distance + hours */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <Star size={13} fill={C.emerald} color={C.emerald} strokeWidth={0} />
              <span style={{ fontSize: 13, fontWeight: 700, color: C.ink, fontFamily: F }}>{r.rating}</span>
              <span style={{ fontSize: 12, color: C.muted, fontFamily: F }}>({r.reviews})</span>
            </div>
            <div style={{ width: 1, height: 12, background: C.line }} />
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <MapPin size={12} color={C.muted} />
              <span style={{ fontSize: 13, color: C.slate, fontFamily: F }}>{r.distance} km</span>
            </div>
            <div style={{ width: 1, height: 12, background: C.line }} />
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              <div style={{ width: 6, height: 6, borderRadius: 99, background: isOpen ? C.emerald : "#EF4444" }} />
              <span style={{ fontSize: 13, fontWeight: 600, color: C.slate, fontFamily: F }}>
                {isOpen ? "Open now" : "Closed"}
              </span>
            </div>
          </div>

          {/* Action button row */}
          <div style={{ display: "flex", gap: 8, marginBottom: 4 }}>
            <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "10px 12px", fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: F, cursor: "pointer" }}>
              <Menu size={15} strokeWidth={2} />
              <span>Menu</span>
            </button>
            <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "10px 12px", fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: F, cursor: "pointer" }}>
              <MapPin size={15} strokeWidth={2} />
              <span>Location</span>
            </button>
            <button onClick={() => onToggleSave(s => !s)} style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "10px 12px", fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: F, cursor: "pointer" }}>
              <Heart size={15} strokeWidth={2} fill={isSaved ? "#EF4444" : "none"} color={isSaved ? "#EF4444" : C.ink} style={{ transition: "all 0.2s", transform: isSaved ? "scale(1.1)" : "scale(1)" }} />
              <span>Save</span>
            </button>
            <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "10px 12px", fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: F, cursor: "pointer" }}>
              <Share2 size={15} strokeWidth={2} />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* ── Tab bar with icons ──────────────────────────────── */}
        <div style={{ background: C.paper, display: "flex", borderBottom: `2px solid ${C.line}`, paddingLeft: 20, position: "sticky", top: 0, zIndex: 20 }}>
          {[
            { id: "overview" as const, label: "Overview", Icon: Grid3x3 },
            { id: "reviews" as const, label: "Reviews", Icon: MessageSquare },
            { id: "about" as const, label: "About", Icon: Info },
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                padding: "14px 20px 12px 0",
                marginRight: 16,
                background: "none",
                border: "none",
                borderBottom: `3px solid ${tab === t.id ? C.emerald : "transparent"}`,
                cursor: "pointer",
                fontSize: 14,
                fontWeight: tab === t.id ? 700 : 500,
                color: tab === t.id ? C.ink : C.muted,
                fontFamily: F,
                transition: "all 0.18s",
                marginBottom: -2,
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <t.Icon size={16} strokeWidth={tab === t.id ? 2.5 : 2} />
              {t.label}
            </button>
          ))}
        </div>

        {/* ── Tab content ──────────────────────────────────────── */}

        {/* OVERVIEW TAB - Deals & Images */}
        {tab === "overview" && (
          <div style={{ padding: "20px", paddingBottom: 40 }}>
            {/* Deals Section */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: C.ink, fontFamily: F }}>Deals</span>
                <button style={{ background: "none", border: "none", padding: 4, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                  <Info size={16} color={C.ink} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: C.ink, fontFamily: F }}>Info</span>
                </button>
              </div>

              {/* Deal cards */}
              {filteredDeals.map((deal, i) => {
                const isFlash = deal.isFlash === true;
                const bgGradient = isFlash
                  ? "linear-gradient(135deg, #F59E0B15 0%, #FCD34D40 100%)"
                  : `linear-gradient(135deg, ${C.emerald}15 0%, ${C.mint}40 100%)`;
                const borderColor = isFlash ? "#F59E0B30" : `${C.emerald}30`;
                const buttonBg = isFlash ? "#F59E0B" : C.emerald;
                const buttonText = isFlash ? "#7A3B00" : "#fff";

                return (
                  <div key={i} style={{
                    background: bgGradient,
                    border: `2px solid ${borderColor}`,
                    borderRadius: 16,
                    padding: "16px",
                    marginBottom: 12,
                    position: "relative",
                    overflow: "hidden",
                  }}>
                    {/* Shimmer effect */}
                    <div style={{
                      position: "absolute",
                      top: 0,
                      left: "-100%",
                      width: "100%",
                      height: "100%",
                      background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
                      animation: "shimmer 3s infinite",
                    }} />
                    <style>{`@keyframes shimmer { 0%, 100% { left: -100%; } 50% { left: 100%; } }`}</style>

                    {/* Flash badge */}
                    {isFlash && (
                      <div style={{
                        position: "absolute",
                        top: 12,
                        right: 12,
                        background: "#F59E0B",
                        color: "#fff",
                        borderRadius: 99,
                        padding: "4px 10px",
                        fontSize: 11,
                        fontWeight: 800,
                        fontFamily: F,
                      }}>
                        ⚡ FLASH
                      </div>
                    )}

                    {/* Title row */}
                    <div style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 12, position: "relative" }}>
                      <div style={{ flex: 1, fontSize: 16, fontWeight: 800, color: C.ink, fontFamily: F, lineHeight: 1.3 }}>
                        {isFlash && "⚡ "}{deal.name.charAt(0).toUpperCase() + deal.name.slice(1)}
                      </div>
                    </div>

                    {/* Social proof */}
                    <div style={{ fontSize: 12, color: C.slate, fontFamily: F, marginBottom: 10 }}>
                      🎉 You save <span style={{ fontWeight: 700 }}>~{isFlash ? "250" : "120"} EGP</span>
                    </div>

                    {/* Icons row - time window */}
                    <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <Clock size={14} color={isFlash ? "#F59E0B" : C.slate} strokeWidth={2} />
                        <span style={{ fontSize: 12, fontWeight: 600, color: C.slate, fontFamily: F }}>
                          {deal.timeWindow}
                        </span>
                      </div>
                      {isFlash ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                          <Clock size={14} color="#F59E0B" strokeWidth={2} />
                          <span style={{ fontSize: 12, fontWeight: 700, color: "#F59E0B", fontFamily: F }}>
                            ⏰ 2h 15m left
                          </span>
                        </div>
                      ) : (
                        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                          <RefreshCw size={14} color={C.slate} strokeWidth={2} />
                          <span style={{ fontSize: 12, fontWeight: 600, color: C.slate, fontFamily: F }}>
                            {deal.cooldown.replace("redeemable every ", "Every ")}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Book deal button */}
                    <button style={{
                      width: "100%",
                      background: buttonBg,
                      color: buttonText,
                      border: "none",
                      borderRadius: 12,
                      padding: "16px",
                      fontSize: 15,
                      fontWeight: 800,
                      fontFamily: F,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 6,
                      boxShadow: isFlash ? "0 4px 12px #F59E0B40" : `0 4px 12px ${C.emerald}40`,
                      transition: "all 0.2s",
                    }}>
                      <span>Book Deal Now</span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Food Images Slideshow */}
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, color: C.ink, fontFamily: F, marginBottom: 14 }}>Photos</div>

              {/* Main slideshow image */}
              <div style={{ position: "relative", height: 240, borderRadius: 16, overflow: "hidden", background: C.bone, marginBottom: 12 }}>
                <ImageWithFallback
                  src={ex.foodImages[currentPhotoIndex]}
                  alt="food"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />

                {/* Navigation arrows */}
                {ex.foodImages.length > 1 && (
                  <>
                    <button
                      onClick={() => setCurrentPhotoIndex((currentPhotoIndex - 1 + ex.foodImages.length) % ex.foodImages.length)}
                      style={{
                        position: "absolute",
                        left: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: 32,
                        height: 32,
                        borderRadius: 99,
                        background: "rgba(255,255,255,0.9)",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                      }}
                    >
                      <ChevronLeft size={18} color={C.ink} strokeWidth={2.5} />
                    </button>
                    <button
                      onClick={() => setCurrentPhotoIndex((currentPhotoIndex + 1) % ex.foodImages.length)}
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        transform: "translateY(-50%)",
                        width: 32,
                        height: 32,
                        borderRadius: 99,
                        background: "rgba(255,255,255,0.9)",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                      }}
                    >
                      <ChevronRight size={18} color={C.ink} strokeWidth={2.5} />
                    </button>
                  </>
                )}

                {/* Slide indicators */}
                {ex.foodImages.length > 1 && (
                  <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 6 }}>
                    {ex.foodImages.map((_, i) => (
                      <div
                        key={i}
                        onClick={() => setCurrentPhotoIndex(i)}
                        style={{
                          width: currentPhotoIndex === i ? 20 : 6,
                          height: 6,
                          borderRadius: 3,
                          background: currentPhotoIndex === i ? "#fff" : "rgba(255,255,255,0.5)",
                          cursor: "pointer",
                          transition: "all 0.3s",
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Thumbnail strip */}
              <div style={{ display: "flex", gap: 8, overflowX: "auto", scrollbarWidth: "none" } as any}>
                {ex.foodImages.map((img, i) => (
                  <div
                    key={i}
                    onClick={() => setCurrentPhotoIndex(i)}
                    style={{
                      height: 60,
                      width: 80,
                      flexShrink: 0,
                      borderRadius: 8,
                      overflow: "hidden",
                      background: C.bone,
                      cursor: "pointer",
                      border: currentPhotoIndex === i ? `3px solid ${C.emerald}` : "3px solid transparent",
                      opacity: currentPhotoIndex === i ? 1 : 0.6,
                      transition: "all 0.2s",
                    }}
                  >
                    <ImageWithFallback src={img} alt="food" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* REVIEWS TAB */}
        {tab === "reviews" && (
          <div style={{ padding: "24px 20px 40px" }}>

            {/* Large rating header */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, fontFamily: F, marginBottom: 12, textTransform: "lowercase" }}>ratings & reviews</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ fontSize: 48, fontWeight: 900, color: C.ink, fontFamily: F, lineHeight: 1 }}>{avgRating}</span>
                <div style={{ display: "flex", gap: 2 }}>
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={20} fill={s <= parseFloat(avgRating) ? C.ink : C.line} color={s <= parseFloat(avgRating) ? C.ink : C.line} strokeWidth={0} />
                  ))}
                </div>
              </div>
            </div>

            {/* Individual review cards */}
            {ex.reviews.map((rev, i) => (
              <div key={i} style={{ marginBottom: 20, paddingBottom: 20, borderBottom: i < ex.reviews.length - 1 ? `1px solid ${C.line}` : "none" }}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  {/* Initial circle */}
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 99,
                    background: C.emerald,
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                    fontWeight: 700,
                    fontFamily: F,
                    flexShrink: 0,
                    textTransform: "uppercase",
                  }}>
                    {rev.initial}
                  </div>

                  <div style={{ flex: 1 }}>
                    {/* Name */}
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.ink, fontFamily: F, marginBottom: 4, textTransform: "lowercase" }}>{rev.name}</div>

                    {/* Stars + date */}
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <div style={{ display: "flex", gap: 1 }}>
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={13} fill={s <= rev.rating ? C.ink : C.line} color={s <= rev.rating ? C.ink : C.line} strokeWidth={0} />
                        ))}
                      </div>
                      <span style={{ fontSize: 12, color: C.muted, fontFamily: F }}>· {rev.date}</span>
                    </div>

                    {/* Review text */}
                    <div style={{ fontSize: 13, color: C.slate, fontFamily: F, lineHeight: 1.6, marginBottom: 10 }}>
                      {rev.text.charAt(0).toUpperCase() + rev.text.slice(1)}
                    </div>

                    {/* Like button */}
                    <button
                      onClick={() => toggleLike(i)}
                      style={{
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        padding: 0,
                      }}
                    >
                      <Heart size={14} color={likedReviews.has(i) ? "#EF4444" : C.muted} fill={likedReviews.has(i) ? "#EF4444" : "none"} />
                      <span style={{ fontSize: 12, color: C.muted, fontFamily: F }}>Tap to like</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {/* See all reviews button */}
            <button style={{
              width: "100%",
              background: "transparent",
              border: `1.5px solid ${C.line}`,
              borderRadius: 12,
              padding: "14px",
              fontSize: 14,
              fontWeight: 700,
              color: C.ink,
              fontFamily: F,
              cursor: "pointer",
              marginTop: 12,
            }}>
              See all reviews
            </button>
          </div>
        )}

        {/* ABOUT TAB */}
        {tab === "about" && (
          <div style={{ padding: "20px 20px 100px" }}>
            {/* About text */}
            <div style={{ fontSize: 13, color: C.slate, fontFamily: F, lineHeight: 1.7, marginBottom: 20 }}>
              {ex.about.charAt(0).toUpperCase() + ex.about.slice(1)}
            </div>

            {/* Map */}
            <div style={{ marginBottom: 16 }}>
              <div style={{ height: 180, background: "#E8E3DA", position: "relative", overflow: "hidden", borderRadius: 14 }}>
                {/* Simplified map grid */}
                <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(200,195,185,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(200,195,185,0.4) 1px,transparent 1px)", backgroundSize: "24px 24px" }} />
                <div style={{ position: "absolute", top: "44%", left: 0, right: 0, height: 7, background: "#D8D3CA" }} />
                <div style={{ position: "absolute", top: 0, bottom: 0, left: "42%", width: 6, background: "#D8D3CA" }} />
                {/* Pin marker */}
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -100%)", fontSize: 28 }}>📍</div>
                {/* Google logo */}
                <div style={{ position: "absolute", bottom: 8, left: 8, background: "#fff", borderRadius: 4, padding: "2px 6px", fontSize: 10, fontWeight: 700, color: "#777", fontFamily: "Arial, sans-serif" }}>
                  Google
                </div>
              </div>
            </div>

            {/* Map actions */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
              <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "12px", fontSize: 14, fontWeight: 600, color: C.ink, fontFamily: F, cursor: "pointer" }}>
                <ExternalLink size={16} strokeWidth={2} />
                <span>Open on maps</span>
              </button>
              <button style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "#fff", border: `1px solid ${C.line}`, borderRadius: 12, padding: "12px", fontSize: 14, fontWeight: 600, color: C.ink, fontFamily: F, cursor: "pointer" }}>
                <Phone size={16} strokeWidth={2} />
                <span>Call</span>
              </button>
            </div>

            {/* Address */}
            <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.line}`, padding: "14px 16px", marginBottom: 16, display: "flex", alignItems: "flex-start", gap: 10 }}>
              <MapPin size={16} color={C.ink} style={{ marginTop: 2, flexShrink: 0 }} strokeWidth={2} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.ink, fontFamily: F, lineHeight: 1.5, marginBottom: 2 }}>
                  {ex.address.charAt(0).toUpperCase() + ex.address.slice(1)}
                </div>
                <div style={{ fontSize: 12, color: C.muted, fontFamily: F }}>
                  {ex.neighborhood.charAt(0).toUpperCase() + ex.neighborhood.slice(1)} ({r.distance} km)
                </div>
              </div>
              <button style={{ background: "none", border: "none", cursor: "pointer", padding: 4 }}>
                <Copy size={16} color={C.muted} strokeWidth={2} />
              </button>
            </div>

            {/* Opening hours */}
            <div style={{ background: "#fff", borderRadius: 12, border: `1px solid ${C.line}`, padding: "14px 16px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Clock size={16} color={C.ink} strokeWidth={2} />
                <div>
                  <span style={{ fontSize: 14, fontWeight: 600, color: isOpen ? C.emerald : "#EF4444", fontFamily: F }}>
                    {isOpen ? "Open" : "Closed"}
                  </span>
                  <span style={{ fontSize: 14, color: C.slate, fontFamily: F }}> · Closes at {ex.openUntil}</span>
                </div>
              </div>
              <ChevronDown size={18} color={C.muted} strokeWidth={2} />
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
