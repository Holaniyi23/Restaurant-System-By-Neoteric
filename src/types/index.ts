export type Money = number;

export interface MoneyValue {
  amount: number;
  currency: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface Restaurant {
  id: string;
  name: string;
  type: string;
  currency: string;
  country: string;
  timezone: string;
  address: Address;
  phone: string;
  email: string;
  website: string;
  logoUrl: string | null;
  coverUrl: string | null;
  brandColors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
  };
  openingHours: Record<string, { open: string; close: string; closed: boolean }>;
  taxRate: number;
  serviceChargeRate: number;
  currencySymbol: string;
  deliveryFee: Money;
  minimumOrder: Money;
  pickupEnabled: boolean;
  deliveryEnabled: boolean;
  dineInEnabled: boolean;
  receiptFooter: string | null;
  integrationSettings: Record<string, unknown>;
}

export interface MenuCategory {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  sortOrder: number;
  isActive: boolean;
}

export interface ModifierOption {
  id: string;
  name: string;
  priceAdjustment: Money;
  isDefault: boolean;
}

export interface ModifierGroup {
  id: string;
  name: string;
  minSelections: number;
  maxSelections: number;
  isRequired: boolean;
  options: ModifierOption[];
}

export interface MenuItemSize {
  id: string;
  name: string;
  priceAdjustment: Money;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  description: string;
  basePrice: Money;
  imageUrl: string | null;
  sizes: MenuItemSize[];
  modifierGroups: ModifierGroup[];
  isAvailable: boolean;
  isSoldOut: boolean;
  sortOrder: number;
  prepTimeMinutes: number;
  tags: string[];
  allergens: string[];
  ingredients: string[];
  channelAvailability: {
    dineIn: boolean;
    takeaway: boolean;
    delivery: boolean;
  };
}

export interface ComboDeal {
  id: string;
  name: string;
  description: string | null;
  price: Money;
  items: string[];
  isAvailable: boolean;
}

export interface CartItem {
  id: string;
  menuItemId?: string;
  name: string;
  quantity: number;
  unitPrice: Money;
  size: MenuItemSize | null;
  modifiers: ModifierOption[];
  specialInstructions: string | null;
  subtotal: Money;
  lineTotal?: Money;
}

export interface Cart {
  items: CartItem[];
  subtotal: Money;
  tax: Money;
  deliveryFee: Money;
  discount: Money;
  serviceCharge: Money;
  total: Money;
  itemCount: number;
}

export interface OrderItem {
  id: string;
  menuItemId: string;
  name: string;
  quantity: number;
  unitPrice: Money;
  size: string | null;
  modifiers: ModifierOption[];
  specialInstructions: string | null;
  subtotal: Money;
  kitchenStatus: KitchenItemStatus;
  station: KitchenStation | null;
  printCount: number;
}

export type KitchenItemStatus = "new" | "preparing" | "ready" | "completed";

export type OrderStatus = "received" | "confirmed" | "preparing" | "ready" | "completed" | "cancelled";

export type OrderType = "dine_in" | "takeaway" | "delivery" | "quick_sale";

export type PaymentMethod = "cash" | "card" | "mobile_wallet" | "other";

export type PaymentStatus = "pending" | "paid" | "partially_paid" | "refunded" | "voided";

export interface KitchenStation {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  type: OrderType;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod | null;
  tableId: string | null;
  tableNumber: string | null;
  customerId: string | null;
  customerName: string;
  customerPhone: string | null;
  staffId: string | null;
  staffName: string | null;
  items: OrderItem[];
  subtotal: Money;
  tax: Money;
  discount: Money;
  serviceCharge: Money;
  serviceChargeType?: "percent" | "fixed";
  serviceChargeRate?: Money;
  deliveryFee: Money;
  total: Money;
  tip: Money;
  specialInstructions: string | null;
  orderSource: "website" | "pos" | "waiter" | "phone";
  payments?: { method: string; amount: number }[];
  createdAt: string;
  updatedAt: string;
  confirmedAt: string | null;
  readyAt: string | null;
  completedAt: string | null;
  estimatedReadyMinutes: number | null;
  channel: OrderType;
}

export interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: Address | null;
  loyaltyPoints: number;
  loyaltyTier: string;
  totalSpent: Money;
  orderCount: number;
  lastOrderAt: string | null;
  notes: string | null;
  createdAt: string;
}

export interface Staff {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: StaffRole;
  permissions: string[];
  isActive: boolean;
  clockedIn: boolean;
  clockInTime: string | null;
  shiftId: string | null;
  hourlyRate: Money;
  hireDate: string;
  avatarUrl: string | null;
}

export type StaffRole = "owner" | "administrator" | "manager" | "cashier" | "waiter" | "kitchen" | "delivery";

export interface Table {
  id: string;
  number: string;
  area: string;
  capacity: number;
  status: "available" | "occupied" | "reserved" | "cleaning" | "maintenance";
  currentOrderId: string | null;
  guestCount: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Reservation {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  date: string;
  time: string;
  partySize: number;
  tableId: string | null;
  tableNumber: string | null;
  status: "pending" | "confirmed" | "seated" | "completed" | "cancelled";
  notes: string | null;
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  threshold: number;
  unitCost: Money;
  supplierId: string | null;
  supplierName: string | null;
  isLowStock: boolean;
  lastAdjustedAt: string | null;
}

export interface Supplier {
  id: string;
  name: string;
  contactName: string;
  email: string;
  phone: string;
  address: Address | null;
  category: string;
  totalPurchases: Money;
  lastOrderAt: string | null;
  isActive: boolean;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  supplierName: string;
  status: "draft" | "sent" | "received" | "cancelled";
  total: Money;
  items: { name: string; quantity: number; unitCost: Money }[];
  orderDate: string;
  receivedDate: string | null;
}

export interface Expense {
  id: string;
  category: string;
  amount: Money;
  date: string;
  description: string;
  paymentMethod: string;
  receiptUrl: string | null;
  staffId: string | null;
  staffName: string | null;
}

export interface Shift {
  id: string;
  staffId: string;
  staffName: string;
  date: string;
  openTime: string;
  closeTime: string | null;
  openingFloat: Money;
  expectedCash: Money;
  actualCash: Money;
  variance: Money;
  status: "open" | "closed";
  cashIn: Money;
  cashOut: Money;
  transactions: number;
}

export interface AuditLog {
  id: string;
  action: string;
  entity: string;
  entityId: string;
  userId: string;
  userName: string;
  timestamp: string;
  details: string | null;
}

export interface LoyaltyTransaction {
  id: string;
  customerId: string;
  customerName: string;
  type: "earned" | "redeemed";
  points: number;
  orderId: string | null;
  orderNumber: string | null;
  date: string;
}

export interface AIAssistantConfig {
  enabled: boolean;
  name: string;
  welcomeMessage: string;
  personality: string;
  faqCount: number;
  conversationCount: number;
  unansweredCount: number;
  escalationEnabled: boolean;
}

export interface DashboardStats {
  todaySales: Money;
  totalOrders: number;
  averageOrderValue: Money;
  activeOrders: number;
  completedOrders: number;
  lowStockCount: number;
}

export interface SalesTrendPoint {
  date: string;
  sales: Money;
  orders: number;
}
