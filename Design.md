# Design.md — TameerRadar

Design guide for the Antigravity agent. Follow it for every page. If something is not covered, choose the simplest option that matches this guide.

## 1. Inspiration (layout patterns only — do NOT copy logos, text, images or exact colours)

- **Machinery Trader** (machinerytrader.com): search-first home page, big category list, filter sidebar, dense listing cards with price + location.
- **Mascus** (mascus.com): international, multi-language marketplace feel; clear category -> listing -> contact flow.
- **Herc Rentals / rental sites**: rent-by-day pricing, date picker, "request a quote" call to action.
- Original parts of TameerRadar: AI Job Planner, Best Place score breakdown, Best Time advice, Urdu/English toggle.

## 2. Personality

Practical, trustworthy, no-nonsense, like a good site foreman. Clear and fast, not fancy. Users are contractors on phones, often outdoors, some with low literacy: big tap targets, plain words, icons with labels.

## 3. Colour tokens (put in `app/globals.css` as CSS variables and map them in the shadcn theme)

| Token                    | Hex       | Use                                           |
| ------------------------ | --------- | --------------------------------------------- |
| `--primary`              | `#F59E0B` | main buttons, highlights (construction amber) |
| `--primary-foreground`   | `#111827` | text on primary (dark, for contrast)          |
| `--secondary`            | `#1F2937` | navbar, footer, headings (charcoal)           |
| `--secondary-foreground` | `#F9FAFB` | text on charcoal                              |
| `--background`           | `#F8F7F4` | page background (warm off-white)              |
| `--card`                 | `#FFFFFF` | cards, forms                                  |
| `--muted`                | `#E5E7EB` | borders, disabled, skeletons                  |
| `--muted-foreground`     | `#6B7280` | helper text                                   |
| `--success`              | `#16A34A` | accepted, good price, high confidence         |
| `--warning`              | `#D97706` | medium confidence, wait advice                |
| `--danger`               | `#DC2626` | errors, rejected, suspicious price            |
| `--info`                 | `#2563EB` | links, informational badges                   |

Rules: body text contrast at least 4.5:1. Never put white text on amber. Never use colour alone to show status; add an icon or word. (Colours and fonts may be refined later with Google Stitch; keep the tokens so changes happen in one place.)

## 4. Typography

- Latin: **Geist** (already installed with Next.js). Fallback `system-ui, sans-serif`.
- Urdu: **Noto Nastaliq Urdu** via `next/font/google`, applied when `dir="rtl"`; line-height at least 2.0 for Urdu.
- Sizes: body 16px minimum (never below 14px), h1 32/40px, h2 24px, h3 20px, buttons 16px semibold.
- Numbers (prices, quantities) use tabular figures. Prices format as `Rs 1,250,000` with thousands separators.

## 5. Spacing, shape, elevation

- 4px spacing scale (4, 8, 12, 16, 24, 32, 48). Page padding 16px on mobile, 24px tablet, max content width 1200px centred.
- Radius: cards 12px, buttons and inputs 8px, badges full.
- Shadow: one soft shadow for cards (`0 1px 3px rgba(0,0,0,0.08)`) and a slightly stronger one on hover. No heavy gradients.
- Tap targets at least 44x44px.

## 6. Components (use shadcn/ui as the base)

- **Navbar:** charcoal background, logo left, links (Browse, Planner, Dashboard), language toggle (EN | اردو), login/avatar right. Collapses to a hamburger menu on mobile. Sticky.
- **Buttons:** primary (amber), secondary (charcoal outline), destructive (red). One primary button per section.
- **Search bar:** big input with category select and city select, used in the home hero and at the top of Browse.
- **Category tiles:** icon + label in a grid: Excavators, Bulldozers, Loaders, Cranes, Rollers, Mixers/Dumpers, Cement, Steel, Bricks, Sand & Crush, Tiles & Paint, Contractors/Labour.
- **Listing card:** photo (4:3), title, type badge (Equipment / Material / Contractor), price + unit (e.g. `Rs 45,000 / day`), city and province, availability chip, rating stars, "View" button. Skeleton while loading.
- **Filter panel:** sidebar on desktop; a bottom sheet opened by a "Filters" button on mobile. Filters: category, province, city, price range, dates, rating.
- **Forms:** label above input, helper text below, inline error in red with an icon, Zod messages shown next to the field. Submit button shows a spinner while loading.
- **Badges:** status (pending = amber, accepted = green, rejected = red, completed = grey).
- **Toasts** for success/error; **dialogs** for destructive confirmation.

## 7. AI result UI (most important screen: `/plans/[id]`)

- Top: summary card (project type, city, area, budget, start date) and a **confidence badge** (green >= 0.8, amber 0.6-0.8, red < 0.6).
- Always show a clear label: **"AI estimate - verify with the provider"**.
- Three tabs or sections: **Machines**, **Materials**, **Contractors**. Each needed item is a card with quantity, unit, and the reason.
- Under each item: **Best Place** list of top 3 listings with a score ring (0-100) and an expandable breakdown (price, distance, availability, rating bars) plus the AI's 2-3 line reason.
- **Best Time** panel: price-history chart (Recharts line chart), a verdict chip (**Buy now / Wait / Split order**), and a short reason. If data is insufficient, show "Not enough price data yet" instead of a forecast.
- If the AI needs more info, show `questionsToAsk` as a friendly form instead of results.
- Footer of the result: "Was this advice useful?" with Yes / No buttons.

## 8. Page layouts (mobile first, 360px up)

- **Landing `/`:** hero with headline "Find the right machine, material and contractor at the right place and time", search bar, primary button "Plan my project" (goes to Planner), category tiles, 3-step "How it works", "For providers" call to action, footer.
- **Planner `/planner`:** one large textarea (placeholder in Roman Urdu and English), optional budget, start date, city, "Analyse" button, short examples users can tap to fill.
- **Browse `/browse`:** search + filters + grid of cards (1 column mobile, 2 tablet, 3 desktop), pagination at the bottom.
- **Listing `/listings/[id]`:** image gallery, price box, details, provider info, reviews, "Send request" form (dates + message).
- **Dashboards:** stat cards at the top (4 max), one or two charts, a table or list of recent items. Providers see listings and incoming requests; buyers see plans and requests.
- **Auth pages:** centred card, short form, link to the other page.

## 9. States (required on every data page)

- Loading: skeleton placeholders (not blank screens).
- Empty: icon + one sentence + a button (e.g. "No plans yet - Plan your first project").
- Error: friendly message + "Try again" button. Never show stack traces.
- Success: toast.

## 10. Language and RTL

- Language toggle stores the choice and sets `<html lang dir>`. For Urdu use `dir="rtl"`.
- Use logical Tailwind classes (`ms-`, `me-`, `ps-`, `pe-`, `text-start`) instead of left/right so layouts mirror automatically.
- Icons that show direction (arrows, chevrons) must flip in RTL. Charts and numbers stay left-to-right.
- Keep all UI text in a translations file (`lib/i18n/en.js`, `lib/i18n/ur.js`), never hard-coded in components.

## 11. Accessibility and performance

- Visible focus ring on all interactive elements; every image has alt text; form fields have labels.
- Test at 360px width and on desktop; no horizontal scrolling.
- Compress and resize images before upload (max 1280px wide); use `next/image`.
- Target Lighthouse performance and accessibility of 80+.

## 12. Do not

- Do not copy another website's logo, images, text or exact colours.
- Do not use more than 2 fonts or more than the tokens above.
- Do not show AI output as a wall of text; always use cards, chips and charts.
- Do not hide the "estimate" label or the demo-data label on seeded listings (show a small "Demo data" badge).
