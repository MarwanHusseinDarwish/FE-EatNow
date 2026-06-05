import { X, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import bgImage from "../../imports/hf_20260531_222942_eb352d59-0c7b-4949-9bee-c9ab0eb90f78-2.png";

const F = "'Plus Jakarta Sans', sans-serif";

interface Props {
  onClose: () => void;
}

export default function SubscriptionScreen({ onClose }: Props) {
  return (
    <>
      <style>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(200%);
            opacity: 0;
          }
        }
      `}</style>

    <div style={{
      height: "100%",
      background: "#FAF8F3",
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
      position: "relative"
    }}>

      {/* Background image - blended */}
      <div style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        zIndex: 0
      }}>
        <img
          src={bgImage}
          alt=""
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            opacity: 0.12
          }}
        />
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(250,248,243,0.5) 0%, rgba(250,248,243,0.75) 50%, rgba(250,248,243,0.9) 100%)"
        }} />
      </div>

      {/* Header */}
      <div style={{
        flexShrink: 0,
        padding: "52px 20px 20px",
        position: "relative",
        zIndex: 1
      }}>
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 52,
            left: 20,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            padding: 0,
            zIndex: 10
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M15 18L9 12L15 6" stroke="#0B0F0D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div style={{ textAlign: "center", marginTop: 8 }}>
          <div style={{
            fontSize: 28,
            fontWeight: 900,
            color: "#0B0F0D",
            letterSpacing: "-0.03em",
            fontFamily: F,
            lineHeight: 1.3,
            marginBottom: 12
          }}>
            Join the <span style={{ color: "#12C391" }}>EatNow Community</span>
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        scrollbarWidth: "none",
        padding: "0 16px 24px",
        position: "relative",
        zIndex: 1
      } as any}>

        {/* Select a plan title */}
        <div style={{
          fontSize: 16,
          fontWeight: 800,
          color: "#0B0F0D",
          fontFamily: F,
          textAlign: "center",
          marginBottom: 12
        }}>
          Select a plan
        </div>

        {/* One redemption text */}
        <div style={{
          fontSize: 12,
          color: "#6B6B65",
          fontFamily: F,
          textAlign: "center",
          lineHeight: 1.5,
          marginBottom: 16,
          fontStyle: "italic"
        }}>
          One deal redemption covers your monthly plan 😊🍔
        </div>

        {/* Plan cards - shiny and glowing */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 12,
          marginBottom: 20
        }}>

          {/* Monthly Card - White background with shimmer */}
          <div style={{
            background: "#fff",
            border: "2px solid rgba(18,195,145,0.25)",
            borderRadius: 20,
            padding: "24px 14px",
            textAlign: "center",
            position: "relative",
            boxShadow: "0 8px 24px rgba(15,61,48,0.1), 0 4px 12px rgba(18,195,145,0.08), inset 0 1px 0 rgba(255,255,255,0.8)"
          }}>
            {/* Overflow wrapper for animations */}
            <div style={{
              position: "absolute",
              inset: 0,
              borderRadius: 18,
              overflow: "hidden",
              pointerEvents: "none"
            }}>
              {/* Shimmer overlay */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "linear-gradient(135deg, rgba(18,195,145,0.04) 0%, transparent 50%, rgba(18,195,145,0.06) 100%)",
                pointerEvents: "none"
              }} />

              {/* Animated shine */}
              <div style={{
                position: "absolute",
                top: 0,
                left: -100,
                width: 80,
                height: "100%",
                background: "linear-gradient(90deg, transparent, rgba(18,195,145,0.15), transparent)",
                animation: "shimmer 4s infinite ease-in-out",
                pointerEvents: "none"
              }} />
            </div>

            <div style={{
              fontSize: 13,
              fontWeight: 800,
              color: "#0F3D30",
              fontFamily: F,
              marginBottom: 16,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              position: "relative"
            }}>
              Monthly
            </div>

            <div style={{
              fontSize: 36,
              fontWeight: 900,
              color: "#0F3D30",
              fontFamily: F,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              marginBottom: 6,
              position: "relative"
            }}>
              99
            </div>
            <div style={{
              fontSize: 13,
              color: "#0F3D30",
              fontFamily: F,
              fontWeight: 700,
              position: "relative"
            }}>
              EGP/month
            </div>
          </div>

          {/* Yearly Card - Forest green with intense glow */}
          <div style={{
            background: "#0F3D30",
            border: "none",
            borderRadius: 20,
            padding: "24px 14px",
            textAlign: "center",
            position: "relative",
            boxShadow: "0 16px 48px rgba(15,61,48,0.5), 0 8px 24px rgba(18,195,145,0.25), 0 0 0 3px rgba(18,195,145,0.2), inset 0 1px 0 rgba(255,255,255,0.15)"
          }}>
            {/* Overflow wrapper for animations */}
            <div style={{
              position: "absolute",
              inset: 0,
              borderRadius: 18,
              overflow: "hidden",
              pointerEvents: "none"
            }}>
              {/* Inner shimmer */}
              <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 40%, rgba(18,195,145,0.1) 100%)",
                pointerEvents: "none"
              }} />

              {/* Animated shine */}
              <div style={{
                position: "absolute",
                top: 0,
                left: -100,
                width: 80,
                height: "100%",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                animation: "shimmer 4s infinite ease-in-out",
                pointerEvents: "none"
              }} />
            </div>

            {/* Outer glow ring */}
            <div style={{
              position: "absolute",
              inset: -4,
              borderRadius: 22,
              background: "radial-gradient(circle at 50% 0%, rgba(18,195,145,0.4), transparent 70%)",
              filter: "blur(12px)",
              opacity: 0.7,
              zIndex: -1
            }} />

            {/* Popular badge */}
            <div style={{
              position: "absolute",
              top: -10,
              left: "50%",
              transform: "translateX(-50%)",
              background: "#12C391",
              color: "#fff",
              padding: "5px 12px",
              borderRadius: 999,
              fontSize: 10,
              fontWeight: 900,
              fontFamily: F,
              letterSpacing: "0.03em",
              display: "flex",
              alignItems: "center",
              gap: 4,
              boxShadow: "0 6px 20px rgba(18,195,145,0.6), 0 2px 8px rgba(0,0,0,0.2)",
              zIndex: 10
            }}>
              <Heart size={10} fill="#fff" />
              POPULAR
            </div>

            <div style={{
              fontSize: 13,
              fontWeight: 800,
              color: "#fff",
              fontFamily: F,
              marginBottom: 8,
              textTransform: "uppercase",
              letterSpacing: "0.05em",
              position: "relative"
            }}>
              Yearly
            </div>
            <div style={{
              fontSize: 36,
              fontWeight: 900,
              color: "#fff",
              fontFamily: F,
              letterSpacing: "-0.04em",
              lineHeight: 1,
              marginBottom: 6,
              position: "relative"
            }}>
              999
            </div>
            <div style={{
              fontSize: 13,
              color: "#fff",
              fontFamily: F,
              fontWeight: 700,
              marginBottom: 10,
              position: "relative"
            }}>
              EGP/year
            </div>
            <div style={{
              background: "#12C391",
              color: "#fff",
              padding: "6px 12px",
              borderRadius: 999,
              fontSize: 11,
              fontWeight: 900,
              fontFamily: F,
              letterSpacing: "0.02em",
              display: "inline-block",
              position: "relative",
              boxShadow: "0 4px 16px rgba(18,195,145,0.5), 0 2px 8px rgba(0,0,0,0.15)"
            }}>
              🎉 2 MONTHS FREE
            </div>
          </div>

        </div>

        {/* What's included - Checklist */}
        <div style={{
          background: "linear-gradient(135deg, #F2F0EC 0%, #E8E5E0 100%)",
          borderRadius: 18,
          padding: "20px 18px",
          marginBottom: 20,
          border: "1px solid #E8E5E0"
        }}>
          <div style={{
            fontSize: 16,
            fontWeight: 800,
            color: "#0B0F0D",
            fontFamily: F,
            marginBottom: 14
          }}>
            What you get ✨
          </div>

          {/* Checklist items */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            marginBottom: 16
          }}>
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10
            }}>
              <div style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                background: "#12C391",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 1
              }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{
                fontSize: 13,
                color: "#2E3330",
                fontFamily: F,
                lineHeight: 1.5
              }}>
                Full access to 500+ restaurants across Cairo & Giza
              </div>
            </div>

            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10
            }}>
              <div style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                background: "#12C391",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 1
              }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{
                fontSize: 13,
                color: "#2E3330",
                fontFamily: F,
                lineHeight: 1.5
              }}>
                Exclusive 2for1s, discounts & flash deals
              </div>
            </div>

            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10
            }}>
              <div style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                background: "#12C391",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 1
              }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{
                fontSize: 13,
                color: "#2E3330",
                fontFamily: F,
                lineHeight: 1.5
              }}>
                Join our foodie community of 12,500+ members
              </div>
            </div>

            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: 10
            }}>
              <div style={{
                width: 20,
                height: 20,
                borderRadius: 999,
                background: "#12C391",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginTop: 1
              }}>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M2 6L5 9L10 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{
                fontSize: 13,
                color: "#2E3330",
                fontFamily: F,
                lineHeight: 1.5
              }}>
                Discover hidden gems & attend exclusive events
              </div>
            </div>
          </div>

          <div style={{
            fontSize: 12,
            color: "#8A8A80",
            fontFamily: F,
            lineHeight: 1.5
          }}>
            💙 Cancel anytime from your profile settings
          </div>
        </div>

        {/* Trust section with avatars and stars */}
        <div style={{
          textAlign: "center",
          marginBottom: 20
        }}>
          {/* Avatar circles with real user photos */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: 12
          }}>
            <div style={{ display: "flex", marginLeft: -8 }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 999,
                border: `3px solid #FAF8F3`,
                marginLeft: -8,
                overflow: "hidden"
              }}>
                <ImageWithFallback src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 999,
                border: `3px solid #FAF8F3`,
                marginLeft: -8,
                overflow: "hidden"
              }}>
                <ImageWithFallback src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&auto=format" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 999,
                border: `3px solid #FAF8F3`,
                marginLeft: -8,
                overflow: "hidden"
              }}>
                <ImageWithFallback src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&auto=format" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            </div>
          </div>

          {/* Stars */}
          <div style={{
            display: "flex",
            justifyContent: "center",
            gap: 4,
            marginBottom: 8
          }}>
            {[1,2,3,4,5].map(i => (
              <svg key={i} width="14" height="14" viewBox="0 0 16 16" fill="#0B0F0D">
                <path d="M8 0L9.79611 5.52786H15.6085L10.9062 8.94427L12.7023 14.4721L8 11.0557L3.29772 14.4721L5.09383 8.94427L0.391548 5.52786H6.20389L8 0Z"/>
              </svg>
            ))}
          </div>

          {/* Trust text */}
          <div style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#0B0F0D",
            fontFamily: F,
            marginBottom: 2
          }}>
            Trusted by 12,500+ foodies
          </div>
          <div style={{
            fontSize: 12,
            color: "#8A8A80",
            fontFamily: F
          }}>
            Egypt's first social dining app
          </div>
        </div>

        {/* CTA button */}
        <button style={{
          width: "100%",
          height: 52,
          background: "linear-gradient(135deg, #12C391 0%, #0F9B72 100%)",
          color: "#fff",
          border: "none",
          borderRadius: 16,
          fontSize: 16,
          fontWeight: 900,
          fontFamily: F,
          cursor: "pointer",
          boxShadow: "0 6px 20px rgba(18,195,145,0.35)",
          letterSpacing: "-0.01em"
        }}>
          Start 7-Day Free Trial
        </button>

        <div style={{
          fontSize: 11,
          color: "#8A8A80",
          fontFamily: F,
          textAlign: "center",
          marginTop: 12,
          lineHeight: 1.5
        }}>
          No credit card required • Cancel anytime
        </div>

      </div>

    </div>
    </>
  );
}
