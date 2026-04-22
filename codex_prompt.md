# SplitSmart AI — Full Production Build Brief for Codex

## 🎯 Project Overview
You are working on **SplitSmart AI**, a premium **Indian Fintech Expense Splitter** web application built on **Next.js 16 (App Router), TypeScript, and Tailwind CSS v4**.

I am sharing this folder (`SplitSmart_AI`) with you directly. Your job is to **take the existing codebase and transform it into a 100% complete, professional, market-ready production application** — with all UI pages, all backend logic, all features actually working, and zero bugs.

---

## 📁 Existing Code Structure (What's Already There)

```
SplitSmart_AI/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── expenses/
│   │   │   │   ├── route.ts         ← GET + POST expenses
│   │   │   │   └── [id]/route.ts    ← DELETE expense by id
│   │   │   └── settlements/
│   │   │       └── route.ts         ← Settlement algorithm
│   │   ├── globals.css              ← Tailwind v4 design tokens
│   │   ├── layout.tsx               ← Root layout with Manrope font
│   │   └── page.tsx                 ← Main dashboard (needs full rebuild)
│   ├── components/
│   │   ├── Header.tsx               ← Top navigation bar
│   │   └── Sidebar.tsx              ← Side navigation
│   ├── lib/
│   │   └── store.ts                 ← In-memory data store (expenses array)
│   └── types/
│       └── index.ts                 ← Expense & Settlement TypeScript interfaces
├── index.html                       ← Legacy design reference (HTML prototype)
├── package.json
└── next.config.ts
```

The project compiles (`npm run build` succeeds with Zero errors). However, the UI is minimal and incomplete. Your job is to finish everything.

---

## 🎨 Design System (MANDATORY — Do NOT Deviate)

The app uses a carefully crafted **Indian Fintech "Vanya Indigo" design system**. Strictly follow these rules:

### Colors
- **Primary/Indigo**: `#4647d3` (brand color — used on CTAs, active states, badges)
- **Error/Red**: `#b41340` (for "paying" states, negative balances, delete)
- **Surface Light**: `#f9f6f5` body background
- **Surface Dark**: `#09090b` dark mode body background
- **Cards Light**: `#ffffff` / `#f3f0ef` (container-low)
- **Cards Dark**: `#18181b` / `#27272a` (zinc-900 / zinc-800)
- **Text**: `#2f2e2e` light / `#fafafa` dark

### Typography
- **Font**: `Manrope` (Google Fonts) — weights 400, 600, 700, 800
- **Icons**: Google Material Symbols Outlined (loaded via CDN link in `layout.tsx` `<head>`)

### Design Principles
- **No borders** — use tonal background differences instead of lines
- **Rounded corners** — `rounded-2xl` or larger for all cards
- **Glassmorphism** for floating elements: `backdrop-blur-xl` + `bg-white/60`
- **Gradient buttons** — `from-indigo-600 to-indigo-500`
- **Smooth transitions** on all interactive elements (`transition-all duration-200`)
- **Dark mode** via Tailwind `dark:` classes — toggle via `document.documentElement.classList.toggle('dark')`
- **Indian Rupee** symbol ₹ everywhere — never `$`

---

## 📋 ALL PAGES TO BUILD (Complete List)

### 1. `/` — Dashboard (Main Page)
The core "home screen". This is the most important page.

**Sections:**
- **Top KPI Stat Cards** (row of 4):
  - Total Pooled (₹), Your Balance (+/- ₹), Active Groups, Total Unsettled (₹)
  - Data fetched live from `/api/settlements` endpoint
  
- **"Flow of Funds" Section** (most prominent — hero of the page):
  - Show all active settlements dynamically from the API
  - Red card for each person who **owes money** — show "X pays ₹Y to Z" with a red badge
  - Green card for each person who is **owed money** — show who owes them
  - Include directional arrows between cards
  - If fully settled: show a green "All Settled Up 🎉" state
  - This section must be FULLY dynamic — reading from `/api/settlements`

- **Recent Expenses List** (dynamic from `/api/expenses`):
  - Each item: icon (based on category), name, paid by, date, amount
  - Hover to reveal a ₹X each label + Delete (trash icon button) 
  - Delete button calls `DELETE /api/expenses/[id]` then refetches
  - Show empty state if no expenses

- **"Add Expense" Floating Form** (right sidebar — desktop):
  - Fields: Bill Name, Amount (₹), Paid By (dropdown: Rahul/Amit/Priya/Sneha), Category (dropdown: Food/Transport/Groceries/Entertainment/Other), Split With (multi-select chips: All / individual names)
  - Submit button calls `POST /api/expenses`
  - On success: clear form + refetch all data

- **Mobile Bottom Sheet** for adding expense (triggered by FAB)

### 2. `/groups` — Groups Page
Manage spending groups.

**Features:**
- List of groups (cards): "Goa Trip", "Flat Mates", "Office Lunch"
  - Each card shows: group name, members (avatars/initials), total spend, unsettled amount
  - Click → opens group detail (can be a modal or new page `/groups/[id]`)
- **Group Detail**: shows expenses only for that group, settlements within the group
- **Create Group** button → modal with name input + member picker (checkboxes for Rahul/Amit/Priya/Sneha)
- Build the API routes: `GET /api/groups`, `POST /api/groups`, `DELETE /api/groups/[id]`

### 3. `/history` — Transaction History
Full audit log of all expenses.

**Features:**
- Table/list of all past expenses — sorted newest first
- Filter bar: by person (dropdown), by category, by date range
- Search by description
- Each row: date, description, paid by, split with, amount, category badge
- Delete button per row

### 4. `/ai-insights` — AI Insights
Smart recommendations panel.

**Features:**
- **Top Payer Card**: "💡 Amit has paid the most (₹4,500). Others should settle with him."
- **Fair Share Summary**: Bar chart or visual showing each person's total contribution vs. their fair share
- **Settlement Suggestion**: "The most efficient way to settle: [list of transactions]"
- **Spending Trends**: Simple stat cards — "You spent ₹X on Food this month", "₹Y on Transport"
- These insights are computed on the server in `/api/insights` based on the current expenses data

### 5. `/settings` — Settings Page
User preferences.

**Features:**
- **Profile Section**: Name, Avatar (initials), Default currency (₹)
- **Members/Friends List**: Add or remove people from the default group
  - Currently hardcoded: Rahul, Amit, Priya, Sneha — make this editable
- **Theme Toggle**: Light / Dark mode switch
- **Clear All Data** button (with confirmation modal) — resets expenses in store

---

## 🔧 BACKEND — All API Routes to Build/Fix

Fix and expand the existing API routes. Here is the complete required API surface:

### `/api/expenses`
- `GET` → returns array of all expenses
- `POST` → validates body (`name`, `amount`, `paidBy`, `splitWith`, `category`), creates expense, returns 201

### `/api/expenses/[id]`
- `DELETE` → removes expense from store, returns 200

### `/api/settlements`
- `GET` → runs the **debt minimization algorithm** (greedy double-pointer), returns:
  ```json
  {
    "settlements": [{ "from": "Rahul", "to": "Amit", "amount": 500 }],
    "totalPooled": 9550,
    "totalUnsettled": 850,
    "activeGroups": 3,
    "balances": { "Amit": 1250, "Rahul": -500, "Priya": -750 }
  }
  ```

### `/api/groups`
- `GET` → returns array of groups
- `POST` → creates group
- `DELETE /api/groups/[id]` → deletes group

### `/api/insights`
- `GET` → computes and returns:
  ```json
  {
    "topPayer": { "name": "Amit", "amount": 4500 },
    "categoryBreakdown": { "Food": 4500, "Transport": 1200 },
    "memberBreakdown": { "Amit": 4500, "Rahul": 1200, "Priya": 3850 },
    "settlementsNeeded": 3
  }
  ```

### Data Persistence
The current `store.ts` uses an in-memory array that **resets on server restart**. Keep this approach for now (it's fine for a demo/hackathon). But ensure the module singleton pattern works correctly so data persists across API calls within a session.

---

## 🗂️ FILE STRUCTURE TO CREATE

Create all missing files. Here is the complete target structure:

```
src/
├── app/
│   ├── api/
│   │   ├── expenses/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   ├── settlements/route.ts
│   │   ├── groups/
│   │   │   ├── route.ts
│   │   │   └── [id]/route.ts
│   │   └── insights/route.ts
│   ├── groups/
│   │   └── page.tsx
│   ├── history/
│   │   └── page.tsx
│   ├── ai-insights/
│   │   └── page.tsx
│   ├── settings/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx          ← Update with proper nav links
│   ├── Sidebar.tsx         ← Update with all nav links (active state via usePathname)
│   ├── ExpenseForm.tsx     ← Full form component (extracted from page)
│   ├── SettlementFlow.tsx  ← Visual settlement section
│   ├── StatCards.tsx       ← KPI cards row
│   ├── ExpenseList.tsx     ← Expenses list with delete
│   └── BottomNav.tsx       ← Mobile bottom navigation
├── lib/
│   ├── store.ts            ← Extend to include groups
│   └── utils.ts            ← formatCurrency(n), formatDate(d), getInitials(name)
└── types/
    └── index.ts            ← Extend with Group and Insight types
```

---

## 🚨 CRITICAL REQUIREMENTS

1. **Zero TypeScript errors** — `npm run build` must pass cleanly
2. **Zero runtime errors** — test all flows: add expense, delete, view settlements, navigate all pages
3. **Fully connected UI** — no static/hardcoded data on the dashboard; everything must come from API routes
4. **Proper loading states** — show skeleton loaders or spinners while fetching
5. **Error handling** — if API calls fail, show a friendly error message (not a broken UI)
6. **Accessible** — all interactive elements have `aria-label`, forms have `htmlFor` labels
7. **Responsive** — every page must look perfect on mobile (≤768px) and desktop (≥1024px)
8. **Dark mode works end-to-end** — the theme toggle in the Header must work and persist to `localStorage`
9. **Active navigation states** — the Sidebar and BottomNav must highlight the current route using `usePathname()` from `next/navigation`
10. **Indian UX** — all amounts in ₹ using `toLocaleString('en-IN')` format (e.g. ₹1,25,000 not ₹125,000)

---

## 💡 The Indian Context (Very Important)
This app is designed for Indians splitting everyday expenses. Lean into this:
- **Default members**: Amit, Priya, Rahul, Sneha
- **Default demo expenses**: "Dinner at Taj" (₹4,500), "Uber to Airport" (₹1,200), "Groceries at Reliance Fresh" (₹3,850), "Movie Tickets - PVR" (₹1,800), "Swiggy Order" (₹950)
- **Category icons**: 
  - Food → `restaurant`
  - Transport → `local_taxi`
  - Groceries → `shopping_cart`
  - Entertainment → `theaters`
  - Other → `receipt`
- **Tone**: Friendly, conversational. Not corporate or developer-style.

---

## 🏆 Quality Bar — Hackathon-Winning Standard

The final application should look and feel like it belongs in the **top 3 of a national fintech hackathon**. This means:
- Clean whitespace and visual breathing room
- Micro-animations on hover and state changes
- Gradient accents on key UI elements
- Smooth page transitions
- Data that looks realistic and relatable (Indian names, Indian expenses)
- A clear "wow factor" on first load — the settlement flow section should be immediately impressive

---

## ✅ Deliverables Checklist
- [ ] All 5 pages built and fully functional (`/`, `/groups`, `/history`, `/ai-insights`, `/settings`)
- [ ] All API routes implemented with proper validation and error handling
- [ ] Dynamic Sidebar with active state based on current route
- [ ] Working theme toggle (light/dark) persisted to localStorage
- [ ] Settlements algorithm correctly computing minimum transactions
- [ ] Add Expense form working end-to-end (POST → refetch)
- [ ] Delete Expense working per-item (DELETE → refetch)
- [ ] Responsive mobile layout with BottomNav
- [ ] `npm run build` passes with 0 errors
- [ ] No hardcoded/static data on any page — all from API
