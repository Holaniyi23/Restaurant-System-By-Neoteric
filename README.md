# Restaurant System by Neoteric

A full-featured restaurant management system built with React 19, TypeScript, Tailwind CSS v4, and Vite. Includes customer-facing website, admin dashboard, POS interface, and Kitchen Display System (KDS).

## Features

### Customer Website
- **Home** — Hero section, featured categories, popular items
- **Menu** — Browse by category with search and filters
- **Product Details** — Size selection, modifiers, special instructions, add to cart
- **Cart** — Review and edit items, quantity adjustments
- **Checkout** — Delivery/pickup selection, payment method, order placement
- **Account** — Profile, loyalty points, order history
- **Order Tracking** — Real-time order status with step progress

### Admin Dashboard
- **Dashboard** — Sales stats, trends, popular items, low stock alerts
- **Orders** — View and manage all orders
- **Menu** — Manage menu items, categories, modifiers
- **Tables** — Table map and status management
- **Reservations** — Reservation tracking and seating
- **Delivery** — Delivery order management
- **Customers** — Customer directory and loyalty
- **Inventory** — Stock levels and adjustments
- **Recipes** — Recipe and ingredient management
- **Suppliers** — Supplier directory
- **Purchases** — Purchase orders
- **Staff** — Staff directory and roles
- **Roles** — Role-based permissions
- **Shifts** — Shift tracking and clock-in/out
- **Cash Management** — Cash drawer and transactions
- **Expenses** — Expense tracking
- **Reports** — Sales and performance reports
- **Audit Logs** — Activity audit trail
- **AI Assistant** — AI-powered help assistant
- **Settings** — Restaurant configuration

### POS Interface
- **Home** — New order entry and table selection
- **Cart** — POS cart with modifiers and discounts
- **Payment** — Cash, card, mobile wallet processing
- **Receipt** — Order receipt printing

### Kitchen Display System (KDS)
- **Kitchen Home** — Active orders by station, status updates, ready marking

## Tech Stack

- **React 19** with TypeScript
- **Vite** build tool
- **Tailwind CSS v4** for styling
- **React Router DOM v7** for routing
- **Lucide React** for icons
- **clsx + tailwind-merge** for class name utilities
- **Oxlint** for linting

## Project Structure

```
src/
├── app/
│   └── DemoStateContext.tsx    # Shared demo state with LocalStorage
├── components/
│   ├── common/                 # Shared components
│   └── ui/                     # Base UI components (Button, Card, Dialog, Input, Badge, Separator)
├── data/
│   └── mockData.ts             # Mock data (restaurant, menu, orders, staff, etc.)
├── features/
│   ├── admin/                  # Admin dashboard pages
│   ├── customer/               # Customer-facing pages
│   ├── kitchen/                # KDS pages
│   ├── onboarding/             # Onboarding flow
│   └── pos/                    # POS pages
├── hooks/                      # Custom React hooks
├── layouts/
│   ├── AdminLayout.tsx
│   ├── CustomerLayout.tsx
│   ├── PosLayout.tsx
│   └── KitchenLayout.tsx
├── pages/
├── services/
├── types/
│   └── index.ts                # TypeScript type definitions
├── utils/
│   └── helpers.ts              # Utility functions (currency, date formatting, etc.)
├── App.tsx                     # Routing configuration
├── index.css                   # Tailwind CSS v4 imports and theme
└── main.tsx                    # Entry point
```

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the development server at `http://localhost:5173`.

### Production Build

```bash
npm run build
```

Builds to the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Routes

### Customer
| Path | Component |
|------|-----------|
| `/` | HomePage |
| `/menu` | MenuPage |
| `/menu/:category` | MenuPage |
| `/product/:id` | ProductDetailsPage |
| `/cart` | CartPage |
| `/checkout` | CheckoutPage |
| `/account` | AccountPage |
| `/track-order/:id` | OrderTrackingPage |

### Admin
| Path | Component |
|------|-----------|
| `/admin` | Dashboard |
| `/admin/orders` | Orders |
| `/admin/menu` | Menu |
| `/admin/tables` | Tables |
| `/admin/reservations` | Reservations |
| `/admin/delivery` | Delivery |
| `/admin/customers` | Customers |
| `/admin/inventory` | Inventory |
| `/admin/recipes` | Recipes |
| `/admin/suppliers` | Suppliers |
| `/admin/purchases` | Purchases |
| `/admin/staff` | Staff |
| `/admin/roles` | Roles |
| `/admin/shifts` | Shifts |
| `/admin/cash-management` | CashManagement |
| `/admin/expenses` | Expenses |
| `/admin/reports` | Reports |
| `/admin/audit-logs` | AuditLogs |
| `/admin/ai-assistant` | AIAssistant |
| `/admin/settings` | Settings |
| `/admin/onboarding` | Onboarding |

### POS
| Path | Component |
|------|-----------|
| `/pos` | PosHome |
| `/pos/cart` | PosCart |
| `/pos/payment` | PosPayment |
| `/pos/receipt` | PosReceipt |

### Kitchen
| Path | Component |
|------|-----------|
| `/kitchen` | KitchenHome |

## State Management

The app uses a `DemoStateProvider` (React Context) at `src/app/DemoStateContext.tsx` that provides shared demo state across the entire application:

- Cart state (persisted to LocalStorage)
- Orders, tables, menu items, inventory
- Customers, staff, reservations
- Suppliers, purchase orders

Cart data persists across page reloads via `localStorage` under the key `restaurant_demo_cart`.

## Mock Data

Sample data is defined in `src/data/mockData.ts` including:

- Restaurant: Harbor & Hearth (Boston, MA)
- 13 menu items across 6 categories with modifiers, sizes, and allergens
- 5 sample orders with varying statuses
- 4 customers with loyalty tiers
- 6 staff members with roles and permissions
- 10 tables across 3 areas
- 4 reservations
- 8 inventory items with low-stock alerts
- 5 suppliers and 3 purchase orders
- 5 expenses and 5 shifts
- 6 audit logs and 3 loyalty transactions

## Design System

Colors are defined in `tailwind.config.js` and `src/index.css`:

- **navy-900**: `#172554` (primary brand)
- **navy-800**: `#334155`
- **brand-blue**: `#2563EB`
- **success**: `#16A34A`
- **warning**: `#D97706`
- **error**: `#DC2626`

Base UI components are in `src/components/ui/`:
- `Button` — multiple variants (default, destructive, outline, secondary, ghost, link)
- `Card` — with header, content, title, footer sub-components
- `Dialog` — modal dialog with trigger and content parts
- `Input` — text input with label and textarea variants
- `Badge` — status badges (default, secondary, destructive, outline, success, warning)
- `Separator` — horizontal/vertical dividers

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build for production |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview production build locally |

## License

MIT
