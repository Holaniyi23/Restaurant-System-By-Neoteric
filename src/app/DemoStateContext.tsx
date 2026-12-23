import { createContext, useContext, useEffect, useState, useCallback } from "react";
import type {
  Order,
  OrderStatus,
  KitchenItemStatus,
  Table,
  MenuItem,
  InventoryItem,
  Customer,
  Staff,
  Reservation,
  Supplier,
  PurchaseOrder,
} from "@/types";
import { ORDERS, CUSTOMERS, STAFF, TABLES, RESERVATIONS, MENU_ITEMS, INVENTORY, RESTAURANT, SUPPLIERS, PURCHASE_ORDERS } from "@/data/mockData";
import { getLineKey, normalizeCartItem } from "@/utils/cartLine";
import type { CartItem } from "@/types";

export interface CartState {
  items: CartItem[];
  orderType: string | null;
  tableId: string | null;
  serviceChargeEnabled: boolean;
  serviceChargeType: string;
  serviceChargeValue: string;
  discount: string;
  discountType: string;
}

const CART_STORAGE_KEY = "restaurant_demo_cart";
const HELD_ORDERS_STORAGE_KEY = "restaurant_demo_held_orders";

function loadHeldOrders(): any[] {
  try {
    const raw = localStorage.getItem(HELD_ORDERS_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return [];
}

function saveHeldOrders(state: any[]) {
  try {
    localStorage.setItem(HELD_ORDERS_STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function loadCart(): CartState {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.items)) {
        parsed.items = parsed.items
          .map((item: CartItem) => normalizeCartItem(item))
          .filter((item: CartItem) => item.quantity > 0 && item.name);
      }
      return parsed;
    }
  } catch {}
  return { items: [], orderType: null, tableId: null, serviceChargeEnabled: false, serviceChargeType: "percent", serviceChargeValue: "0", discount: "0", discountType: "percent" };
}

function saveCart(state: CartState) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

interface DemoStateContextType {
  restaurant: typeof RESTAURANT;
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  updateKitchenItemStatus: (orderId: string, itemId: string, status: KitchenItemStatus) => void;
  tables: Table[];
  updateTableStatus: (id: string, status: Table["status"]) => void;
  cart: CartState;
  addToCart: (item: any) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  setCartSpecialInstructions: (itemId: string, instructions: string | null) => void;
  clearCart: () => void;
  setCartOrderType: (orderType: string) => void;
  setCartTable: (tableId: string | null) => void;
  restoreCart: (cartState: CartState) => void;
  updateCartDiscount: (discount: string, discountType: string) => void;
  updateCartServiceCharge: (enabled: boolean, type: string, value: string) => void;
  heldOrders: any[];
  holdOrder: (order: any) => void;
  recallHeldOrder: (id: string) => void;
  removeHeldOrder: (id: string) => void;
  menuItems: MenuItem[];
  toggleMenuItemAvailability: (id: string) => void;
  inventory: InventoryItem[];
  adjustInventory: (id: string, newStock: number) => void;
  customers: Customer[];
  staff: Staff[];
  reservations: Reservation[];
  createReservation: (reservation: Reservation) => void;
  suppliers: Supplier[];
  purchaseOrders: PurchaseOrder[];
}

const DemoStateContext = createContext<DemoStateContextType | undefined>(undefined);

export function DemoStateProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(ORDERS);
  const [tables, setTables] = useState<Table[]>(TABLES);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [inventory, setInventory] = useState<InventoryItem[]>(INVENTORY);
  const [customers, setCustomers] = useState<Customer[]>(CUSTOMERS);
  const [staff, setStaff] = useState<Staff[]>(STAFF);
  const [reservations, setReservations] = useState<Reservation[]>(RESERVATIONS);
  const [suppliers, setSuppliers] = useState<Supplier[]>(SUPPLIERS);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(PURCHASE_ORDERS);
  const [cart, setCart] = useState<CartState>(loadCart);
  const [heldOrders, setHeldOrders] = useState<any[]>(loadHeldOrders);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveHeldOrders(heldOrders);
  }, [heldOrders]);

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const updateOrderStatus = useCallback((id: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o)));
  }, []);

  const updateKitchenItemStatus = useCallback((orderId: string, itemId: string, status: KitchenItemStatus) => {
    setOrders((prev) =>
      prev.map((o) => {
        if (o.id !== orderId) return o;
        return {
          ...o,
          items: o.items.map((i) => (i.id === itemId ? { ...i, kitchenStatus: status } : i)),
          updatedAt: new Date().toISOString(),
        };
      })
    );
  }, []);

  const updateTableStatus = useCallback((id: string, status: Table["status"]) => {
    setTables((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
  }, []);

  const addToCart = useCallback((item: any) => {
    const normalizedItem = normalizeCartItem({
      ...item,
      id: item.id,
      menuItemId: item.menuItemId ?? item.id,
      unitPrice: item.unitPrice ?? item.basePrice ?? item.subtotal ?? 0,
      subtotal: item.unitPrice ?? item.basePrice ?? item.subtotal ?? 0,
      quantity: item.quantity && item.quantity > 0 ? item.quantity : 1,
    });
    const lineKey = getLineKey(normalizedItem);

    setCart((prev) => {
      const existingIndex = prev.items.findIndex((i) => getLineKey(i) === lineKey);
      if (existingIndex >= 0) {
        const existing = prev.items[existingIndex];
        const quantity = Math.max(1, existing.quantity) + Math.max(1, normalizedItem.quantity);
        return {
          ...prev,
          items: prev.items.map((item, index) =>
            index === existingIndex
              ? {
                  ...item,
                  name: normalizedItem.name,
                  unitPrice: normalizedItem.unitPrice,
                  subtotal: normalizedItem.unitPrice,
                  lineTotal: normalizedItem.unitPrice * quantity,
                  quantity,
                }
              : item
          ),
        };
      }

      return {
        ...prev,
        items: [...prev.items, { ...normalizedItem, id: lineKey }],
      };
    });
  }, []);

  const updateCartQuantity = useCallback((itemId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return { ...prev, items: prev.items.filter((i) => i.id !== itemId) };
      }
      return {
        ...prev,
        items: prev.items.map((i) =>
          i.id === itemId
            ? {
                ...i,
                quantity,
                lineTotal: i.unitPrice * quantity,
              }
            : i
        ),
      };
    });
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setCart((prev) => ({ ...prev, items: prev.items.filter((i) => i.id !== itemId) }));
  }, []);

  const setCartSpecialInstructions = useCallback((itemId: string, instructions: string | null) => {
    setCart((prev) => ({
      ...prev,
      items: prev.items.map((i) => (i.id === itemId ? { ...i, specialInstructions: instructions } : i)),
    }));
  }, []);

  const clearCart = useCallback(() => {
    setCart({ items: [], orderType: null, tableId: null, serviceChargeEnabled: false, serviceChargeType: "percent", serviceChargeValue: "0", discount: "0", discountType: "percent" });
  }, []);

  const setCartOrderType = useCallback((orderType: string) => {
    setCart((prev) => ({ ...prev, orderType }));
  }, []);

  const setCartTable = useCallback((tableId: string | null) => {
    setCart((prev) => ({ ...prev, tableId }));
  }, []);

  const restoreCart = useCallback((cartState: CartState) => {
    setCart(cartState);
  }, []);

  const updateCartDiscount = useCallback((discount: string, discountType: string) => {
    setCart((prev) => ({ ...prev, discount, discountType }));
  }, []);

  const updateCartServiceCharge = useCallback((enabled: boolean, type: string, value: string) => {
    setCart((prev) => ({ ...prev, serviceChargeEnabled: enabled, serviceChargeType: type, serviceChargeValue: value }));
  }, []);

  const holdOrder = useCallback((order: any) => {
    setHeldOrders((prev) => [order, ...prev]);
  }, []);

  const recallHeldOrder = useCallback((id: string) => {
    setHeldOrders((prev) => prev.filter((o) => o.id !== id));
  }, []);

  const removeHeldOrder = useCallback((id: string) => {
    setHeldOrders((prev) => prev.filter((o) => o.id !== id));
  }, []);

  const toggleMenuItemAvailability = useCallback((id: string) => {
    setMenuItems((prev) => prev.map((m) => (m.id === id ? { ...m, isAvailable: !m.isAvailable } : m)));
  }, []);

  const adjustInventory = useCallback((id: string, newStock: number) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, currentStock: newStock, isLowStock: newStock <= item.threshold } : item))
    );
  }, []);

  const createReservation = useCallback((reservation: Reservation) => {
    setReservations((prev) => [...prev, reservation]);
  }, []);

  return (
    <DemoStateContext.Provider value={{
      restaurant: RESTAURANT,
      orders,
      addOrder,
      updateOrderStatus,
      updateKitchenItemStatus,
      tables,
      updateTableStatus,
      cart,
      addToCart,
      updateCartQuantity,
      removeFromCart,
      setCartSpecialInstructions,
      clearCart,
      setCartOrderType,
      setCartTable,
      restoreCart,
      updateCartDiscount,
      updateCartServiceCharge,
      heldOrders,
      holdOrder,
      recallHeldOrder,
      removeHeldOrder,
      menuItems,
      toggleMenuItemAvailability,
      inventory,
      adjustInventory,
      customers,
      staff,
      reservations,
      createReservation,
      suppliers,
      purchaseOrders,
    }}>
      {children}
    </DemoStateContext.Provider>
  );
}

export function useDemoState() {
  const ctx = useContext(DemoStateContext);
  if (!ctx) throw new Error("useDemoState must be used within a DemoStateProvider");
  return ctx;
}
