You are designing two mobile app screens for EatNow — Egypt's premium restaurant membership app. EatNow is NOT a deals or coupon app. It is a curated dining membership. Every design decision must feel premium, warm, and confident — not discount-energy.

---

## DESIGN SYSTEM — APPLY EVERYWHERE

**Colors:**
- Emerald (primary): #00C896
- Emerald Dark (pressed/hover): #009E78
- Mint Tint (badge fills): #E6FBF5
- Warm Surface (app background): #FAFAF9
- Cream (secondary surfaces): #F2F0EC
- Ink (primary text): #1A1A1A
- Slate (secondary text): #3D3D3D
- Muted (captions, placeholders): #8A8A8A
- Border (dividers, card strokes): #E8E5E0
- White: #FFFFFF
- Dark Emerald (referral/invitation cards background): #003D2E

**Typography:** Plus Jakarta Sans
- Page titles: 22px / 700 Bold / Ink
- Section labels: 15px / 600 / Ink
- Body text: 14px / 400 / Slate
- Captions: 12px / 400 / Muted
- CTA button text: 15px / 600 / White

**Border radius:**
- Cards: 16px
- Buttons: 12px
- Avatars: 50% (circular)
- Stat tiles: 12px
- Menu rows: 12px

**Spacing system:** 8px grid. Content padding: 16px horizontal.

**Shadows (cards only):** 0 2px 8px rgba(0,0,0,0.06)

**Bottom tab bar:** 104pt padding below last content element for tab bar clearance.

---

## SCREEN 1: PROFILE TAB

**Canvas:** 390 × 844px (iPhone 14 standard). Background: #FAFAF9.

**Top bar:**
- Left: "You" — 22px / 700 / Ink
- Right: "Edit profile" button — pill shape, border 1px #E8E5E0, background white, text 13px / 500 / Slate, pencil icon (16px, Ink) to the left of text. 44×44px tap target.
- Top padding: 56px from top (status bar safe area).

**Profile identity block** (centered, 24px below top bar):
- Circular avatar: 80×80px, background Emerald (#00C896), white initials inside, 2px white border, small green online dot (10px, #00C896, white 2px border) positioned bottom-right of circle.
- Name below: 18px / 700 / Ink — centered.
- Subtitle: "EatNow Member since Jan 2025" — 13px / 400 / Muted — centered. 4px below name.
- Level badge: pill shape, background #F59E0B (amber), white text, "Level 3" — 12px / 600 — placed inline after subtitle line or below it. 8px margin.

**Stats grid** (16px margin top, 16px horizontal padding):
- 2×2 grid of stat tiles.
- Each tile: white background, 12px radius, 1px #E8E5E0 border, 16px padding inside.
- Tile contents: value (20px / 700 / Ink) above label (12px / 400 / Muted).
- Tile 1 (top-left): value "12" / label "Saved Restaurants"
- Tile 2 (top-right): value "3,240 EGP" / label "Value Unlocked"
- Tile 3 (bottom-left): value "28" / label "Dined Out"
- Tile 4 (bottom-right): value "3" / label "Level"
- Gap between tiles: 12px.

**Referral card** (16px margin top, 16px horizontal padding):
- Full-width card: background #003D2E (dark emerald), 16px radius, 20px padding.
- Headline: "Give a month, get a month" — 16px / 700 / White.
- Body: "Invite a friend and you both get one month free." — 13px / 400 / rgba(255,255,255,0.7) — 6px below headline.
- Button: "Invite a friend" — Emerald (#00C896) background, #003D2E text, 12px radius, height 40px, 12px padding horizontal, 14px / 600 — 12px below body text.

**Menu section** (16px margin top, 16px horizontal padding):
- Card 1 (white background, 16px radius, 1px #E8E5E0 border):
  - Row 0 (top): "Dark Mode" label (15px/500/Ink) + iOS-style toggle on the right (active state: Emerald). 16px padding vertical. Divider below: 1px #E8E5E0.
  - Row 1: icon square (32×32, #E6FBF5 background, 8px radius, person-group icon in Emerald) + "Friends" label (15px/500/Ink) + chevron right (Muted). 16px vertical. Divider.
  - Row 2: icon square (#E6FBF5, membership/card icon in Emerald) + "Membership" + chevron. Divider.
  - Row 3: icon square (#E6FBF5, question-circle icon in Emerald) + "Help & Support" + chevron. Divider.
  - Row 4 (last): icon square (#E6FBF5, gear icon in Emerald) + "Settings" + chevron. No divider.
  - Each row: 56px height minimum (44px tap target), 16px horizontal padding.

- Card 2 (white background, 16px radius, 1px #E8E5E0 border, 12px margin top):
  - Single row: "Log out" — 15px / 600 / #EF4444 (error red) — centered. Icon: log-out arrow in red, left of text. 56px height.

**Bottom safe area:** 104pt empty padding below Card 2 for tab bar.

---

## SCREEN 2: FEED TAB

**Canvas:** 390 × 844px. Background: #FAFAF9.

**Top bar:**
- Left: "Friend Activity" — 22px / 700 / Ink
- Right: circular add-friend button — 44×44px, white background, 1px #E8E5E0 border, person-plus icon (20px, Ink) centered inside. Tap target 44×44.
- Top padding: 56px.

**Invitation banner** (16px margin top, 16px horizontal padding):
- Full-width card: background #003D2E, 16px radius, 20px padding.
- Headline: "3 friends on EatNow 👋" — 16px / 700 / White.
- Body: "See where they're eating and invite more." — 13px / 400 / rgba(255,255,255,0.7) — 6px below headline.
- Button: "Invite friends" — Emerald (#00C896) background, #003D2E text, 12px radius, height 40px, 14px / 600 — 12px below body.

**Activity list** (16px margin top, 16px horizontal padding):
Render 4 activity cards as a vertical list, 12px gap between each.

Each activity card:
- White background, 16px radius, 1px #E8E5E0 border, 12px padding, 0 2px 8px rgba(0,0,0,0.06) shadow.
- Left: circular avatar (40×40px, Emerald background, white initials, 2px Emerald border).
- Center (flex-1, 12px left margin):
  - Line 1: "[Name] [action]" — 14px / 600 / Ink — e.g. "Sara redeemed at"
  - Line 2: "[Restaurant] + emoji" — 14px / 500 / Emerald (#00C896) — e.g. "Ovio ☕"
  - Line 3: timestamp — 12px / 400 / Muted — e.g. "2 hours ago"
  - Optional: deal chip — pill, Mint Tint (#E6FBF5) background, Emerald text, 11px / 500 — e.g. "2-for-1 Coffee" — 4px below timestamp.
- Right: restaurant thumbnail — 56×56px, 10px radius, image placeholder (use Cream fill #F2F0EC as placeholder background). Aligned to vertical center.

**Sample activity cards (render all 4):**

Card 1:
- Avatar initials: "SK"
- Text: "Sara redeemed at / Ovio ☕ / 2 hours ago"
- Deal chip: "2-for-1 Coffee"

Card 2:
- Avatar initials: "MA"
- Text: "Mohamed dined at / Crave Maadi 🥩 / Yesterday"
- Deal chip: "2-for-1 Main Course"

Card 3:
- Avatar initials: "LH"
- Text: "Layla discovered / Zooba 🫓 / 3 days ago"
- No deal chip.

Card 4:
- Avatar initials: "KR"
- Text: "Karim redeemed at / Sequoia 🌿 / Last week"
- Deal chip: "2-for-1 Brunch"

**Bottom safe area:** 104pt padding below last card.

---

## FIGMA SETUP INSTRUCTIONS

- Create a frame named "EatNow — Profile Tab" and one named "EatNow — Feed Tab", both at 390×844px.
- Use Auto Layout (vertical, 0 gap at frame level) for each screen.
- All cards and menu items should use nested Auto Layout.
- Apply all color values as local styles named to match the token names above (en-emerald, en-ink, etc.).
- Apply Plus Jakarta Sans from Google Fonts (or system equivalent if unavailable) — set as a local text style.
- Do NOT use any gradients, heavy drop shadows, or decorative flourishes not specified above.
- Keep all assets in a single Figma page named "Mobile Screens".
- Name all layers clearly: "Profile / Stats Grid / Tile - Saved Restaurants", "Feed / Activity Card 1 / Avatar", etc.