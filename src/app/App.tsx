import { useState, useEffect, useRef, type ElementType } from "react";
import { Home, Play, MapPin, CalendarCheck, User } from "lucide-react";
import HomeScreen from "./components/HomeScreen";
import FeedScreen from "./components/FeedScreen";
import DiscoverScreen from "./components/DiscoverScreen";
import BookingsScreen from "./components/BookingsScreen";
import ProfileScreen from "./components/ProfileScreen";
import AuthScreen from "./components/AuthScreen";
import RestaurantDetail, { type RestaurantData } from "./components/RestaurantDetail";
import SubscriptionScreen from "./components/SubscriptionScreen";

type Tab = "home" | "feed" | "discover" | "bookings" | "profile";

const TABS: { id: Tab; label: string; Icon: ElementType }[] = [
  { id: "home", label: "Home", Icon: Home },
  { id: "feed", label: "Feed", Icon: Play },
  { id: "discover", label: "Discover", Icon: MapPin },
  { id: "bookings", label: "Bookings", Icon: CalendarCheck },
  { id: "profile", label: "Profile", Icon: User },
];

const F = "'Plus Jakarta Sans', sans-serif";
const FOREST = "#0F3D30";
const MUTED = "#8A8A80";
const LINE = "#E5E0D4";

export default function App() {
  const [authed, setAuthed] = useState(false);
  const [selectedRestaurant, setSelectedRestaurant] = useState<RestaurantData | null>(null);
  const [showSubscription, setShowSubscription] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [prevTab, setPrevTab] = useState<Tab>("home");
  const [animating, setAnimating] = useState(false);
  const [savedRestaurants, setSavedRestaurants] = useState<Set<number>>(new Set());
  const isFeed = activeTab === "feed";

  const toggleSaveRestaurant = (id: number) => {
    setSavedRestaurants(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleTabChange = (tab: Tab) => {
    if (tab === activeTab) return;
    setPrevTab(activeTab);
    setActiveTab(tab);
    setAnimating(true);
    setTimeout(() => setAnimating(false), 320);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1A1A1A 0%, #0A0A0A 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: F,
      padding: 16,
    }}>
      <div style={{
        width: 390,
        height: 844,
        borderRadius: 52,
        overflow: "hidden",
        position: "relative",
        background: "#FAF8F3",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.06), 0 0 0 8px #2A2A2A, 0 50px 100px rgba(0,0,0,0.7)",
        flexShrink: 0,
      }}>
        {/* Status Bar */}
        <div style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          height: 44,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingLeft: 26,
          paddingRight: 20,
          paddingTop: 8,
          pointerEvents: "none",
        }}>
          <span style={{ fontSize: 15, fontWeight: 600, color: isFeed ? "#fff" : "#0B0F0D", fontFamily: F }}>8:45</span>
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            {/* Signal */}
            <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
              <rect x="0" y="8" width="3" height="4" rx="0.5" fill={isFeed ? "#fff" : "#0B0F0D"} />
              <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" fill={isFeed ? "#fff" : "#0B0F0D"} />
              <rect x="9" y="3" width="3" height="9" rx="0.5" fill={isFeed ? "#fff" : "#0B0F0D"} />
              <rect x="13.5" y="0" width="3" height="12" rx="0.5" fill={isFeed ? "#fff" : "#0B0F0D"} />
            </svg>
            <span style={{ fontSize: 12, fontWeight: 600, color: isFeed ? "#fff" : "#0B0F0D", fontFamily: F }}>5G</span>
            {/* Battery */}
            <svg width="28" height="14" viewBox="0 0 28 14" fill="none">
              <rect x="0.5" y="0.5" width="24" height="13" rx="4" stroke={isFeed ? "#fff" : "#0B0F0D"} strokeOpacity="0.35" />
              <rect x="2" y="2" width="17" height="10" rx="2.5" fill={isFeed ? "#fff" : "#0B0F0D"} />
              <path d="M25.5 4.5V9.5C26.4 9.1 27 8.1 27 7C27 5.9 26.4 4.9 25.5 4.5Z" fill={isFeed ? "#fff" : "#0B0F0D"} fillOpacity="0.4" />
            </svg>
          </div>
        </div>

        {/* Restaurant detail overlay */}
        {selectedRestaurant && (
          <div style={{ position: "absolute", inset: 0, zIndex: 150 }}>
            <RestaurantDetail
              restaurant={selectedRestaurant}
              onClose={() => setSelectedRestaurant(null)}
              isSaved={savedRestaurants.has(selectedRestaurant.id)}
              onToggleSave={() => toggleSaveRestaurant(selectedRestaurant.id)}
            />
          </div>
        )}

        {/* Subscription overlay */}
        {showSubscription && (
          <div style={{ position: "absolute", inset: 0, zIndex: 160 }}>
            <SubscriptionScreen onClose={() => setShowSubscription(false)} />
          </div>
        )}

        {/* Auth gate */}
        {!authed && (
          <div style={{ position: "absolute", inset: 0, zIndex: 200 }}>
            <AuthScreen onAuth={() => setAuthed(true)} />
          </div>
        )}

        {/* Screen content */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const wasActive = prevTab === tab.id && animating;
            return (
              <div
                key={tab.id}
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateY(0px)" : wasActive ? "translateY(-8px)" : "translateY(12px)",
                  transition: "opacity 0.28s ease, transform 0.28s ease",
                  pointerEvents: isActive ? "auto" : "none",
                  zIndex: isActive ? 1 : 0,
                }}
              >
                {tab.id === "home" && <HomeScreen onSelectRestaurant={setSelectedRestaurant} savedRestaurants={savedRestaurants} onToggleSave={toggleSaveRestaurant} onNavigateToDiscover={() => setActiveTab("discover")} onShowSubscription={() => setShowSubscription(true)} />}
                {tab.id === "feed" && <FeedScreen />}
                {tab.id === "discover" && <DiscoverScreen onSelectRestaurant={setSelectedRestaurant} />}
                {tab.id === "bookings" && <BookingsScreen />}
                {tab.id === "profile" && <ProfileScreen onLogout={() => { setAuthed(false); setActiveTab("home"); }} onShowSubscription={() => setShowSubscription(true)} />}
              </div>
            );
          })}
        </div>

        {/* Bottom Tab Bar */}
        {authed && <div style={{
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
          height: 64,
          background: "rgba(255,255,255,0.96)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderRadius: 32,
          border: `1px solid ${LINE}`,
          boxShadow: "0 8px 32px rgba(11,15,13,0.14), 0 2px 8px rgba(11,15,13,0.08)",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          paddingTop: 0,
          zIndex: 50,
        }}>
          {TABS.map(tab => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 3,
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "6px 10px",
                  minWidth: 56,
                  WebkitTapHighlightColor: "transparent",
                }}
              >
                <tab.Icon
                  size={22}
                  color={active ? FOREST : MUTED}
                  strokeWidth={active ? 2.5 : 1.8}
                  fill={active && tab.id === "feed" ? FOREST : "none"}
                />
                <span style={{
                  fontSize: 10,
                  fontWeight: active ? 700 : 500,
                  color: active ? FOREST : MUTED,
                  letterSpacing: "0.01em",
                  fontFamily: F,
                }}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>}
      </div>
    </div>
  );
}
