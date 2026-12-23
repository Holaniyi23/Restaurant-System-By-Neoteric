import { useState } from "react";
import { useDemoState } from "@/app/DemoStateContext";
import type { KitchenItemStatus } from "@/types";
import { Utensils, Truck, MapPin, Timer, ChefHat, AlertTriangle, Clock } from "lucide-react";
import { formatDateTime } from "@/utils/helpers";

export default function KitchenHome() {
  const { orders, updateOrderStatus, updateKitchenItemStatus } = useDemoState();
  const [station, setStation] = useState<string>("all");

  const activeOrders = orders.filter((o) => o.status !== "completed" && o.status !== "cancelled");

  const stations = [
    { id: "all", name: "All Stations" },
    { id: "grill", name: "Grill" },
    { id: "fry", name: "Fry" },
    { id: "salad", name: "Salad" },
    { id: "drinks", name: "Drinks" },
    { id: "desserts", name: "Desserts" },
  ];

  const getStationOrders = () => {
    if (station === "all") return activeOrders;
    return activeOrders.filter((o) =>
      o.items.some((i) => (i.station as string | null) === station)
    );
  };

  const getStationName = (o: any) => {
    const stationsMap: Record<string, string> = { grill: "Grill", fry: "Fry", salad: "Salad", drinks: "Drinks", desserts: "Desserts" };
    const stationIds = o.items.map((i: any) => i.station);
    return stationIds.map((s: any) => stationsMap[s]).filter(Boolean).join(", ") || "No Station";
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Active Orders</h1>
          <p className="text-sm text-gray-400">
            {activeOrders.length} active order{activeOrders.length !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex gap-2">
          {stations.map((s) => (
            <button
              key={s.id}
              onClick={() => setStation(s.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                station === s.id
                  ? "bg-brand-blue text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {getStationOrders().length === 0 ? (
          <div className="col-span-3 text-center py-20 text-gray-400">
            <ChefHat className="h-12 w-12 mx-auto mb-4" />
            <p>No orders for this station right now.</p>
          </div>
        ) : (
          getStationOrders().map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              onStatusChange={(itemId, status) => updateKitchenItemStatus(order.id, itemId, status as KitchenItemStatus)}
              onReady={() => updateOrderStatus(order.id, "ready")}
            />
          ))
        )}
      </div>
    </div>
  );
}

function OrderCard({
  order,
  onStatusChange,
  onReady,
}: {
  order: any;
  onStatusChange: (itemId: string, status: string) => void;
  onReady: () => void;
}) {
  const elapsed = Math.floor(
    (Date.now() - new Date(order.createdAt).getTime()) / 60000
  );
  const isDelayed = elapsed > (order.estimatedReadyMinutes || 15);

  const getTypeIcon = () => {
    if (order.type === "delivery") return <Truck className="h-5 w-5" />;
    if (order.type === "dine_in") return <MapPin className="h-5 w-5" />;
    return <Utensils className="h-5 w-5" />;
  };

  return (
    <div
      className={`bg-gray-800 rounded-xl border p-4 ${
        isDelayed ? "border-red-500" : "border-gray-700"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-white">#{order.orderNumber}</span>
          <span className="text-sm text-gray-400">{getTypeIcon()}</span>
        </div>
        <div className="text-right">
          <div className={`text-sm font-bold ${isDelayed ? "text-red-400" : "text-gray-400"}`}>
            {elapsed}m
          </div>
          {isDelayed && (
            <span className="text-xs text-red-400 flex items-center gap-1">
              <AlertTriangle className="h-3 w-3" /> Delayed
            </span>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-400 mb-3">
        {order.type === "dine_in" && <span>Table: {order.tableNumber}</span>}
        {order.type === "delivery" && <span>Delivery</span>}
        {order.type === "takeaway" && <span>Takeaway</span>}
      </div>

      <div className="space-y-3">
        {order.items.map((item: any) => (
          <div key={item.id} className="p-3 bg-gray-900 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-white">
                {item.quantity}× {item.name}
              </span>
              <span className="text-xs text-gray-400">{item.station || "No Station"}</span>
            </div>
            {item.modifiers.length > 0 && (
              <div className="text-xs text-gray-400 mb-1">
                {item.modifiers.map((m: any) => m.name).join(", ")}
              </div>
            )}
            {item.specialInstructions && (
              <div className="text-xs text-yellow-300 mb-1">
                Note: {item.specialInstructions}
              </div>
            )}
            <div className="flex items-center gap-2">
              <button
                onClick={() => onStatusChange(item.id, "preparing")}
                className={`px-2 py-1 text-xs rounded-lg font-medium transition-colors ${
                  item.kitchenStatus === "preparing" || item.kitchenStatus === "ready" || item.kitchenStatus === "completed"
                    ? "bg-gray-700 text-gray-300"
                    : "bg-brand-blue text-white hover:bg-blue-700"
                }`}
              >
                {item.kitchenStatus === "preparing" ? "Preparing" : item.kitchenStatus === "ready" ? "Ready" : item.kitchenStatus === "completed" ? "Done" : "Start"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-700 flex items-center justify-between">
        <span className="text-xs text-gray-400">
          {new Date(order.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
        </span>
        <button
          onClick={onReady}
          className="px-4 py-2 bg-green-600 text-white rounded-xl text-sm font-medium hover:bg-green-700 transition-colors"
        >
          Mark Ready
        </button>
      </div>
    </div>
  );
}
