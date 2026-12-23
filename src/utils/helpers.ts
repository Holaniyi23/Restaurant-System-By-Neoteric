import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function toCents(amount: number): number {
  return Math.round(amount * 100);
}

export function fromCents(cents: number): number {
  return cents / 100;
}

export function formatCents(cents: number, currency = "USD"): string {
  return formatCurrency(cents / 100, currency);
}

export function formatCurrency(amount: number, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatTime(dateString: string) {
  return new Date(dateString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatDateTime(dateString: string) {
  return `${formatDate(dateString)} ${formatTime(dateString)}`;
}

export function getOrderStatusColor(status: string) {
  switch (status) {
    case "received": return "bg-blue-100 text-blue-800 border-blue-200";
    case "confirmed": return "bg-blue-100 text-blue-800 border-blue-200";
    case "preparing": return "bg-orange-100 text-orange-800 border-orange-200";
    case "ready": return "bg-green-100 text-green-800 border-green-200";
    case "completed": return "bg-green-100 text-green-800 border-green-200";
    case "cancelled": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export function getKitchenStatusColor(status: KitchenItemStatus) {
  switch (status) {
    case "new": return "bg-blue-100 text-blue-800 border-blue-200";
    case "preparing": return "bg-orange-100 text-orange-800 border-orange-200";
    case "ready": return "bg-green-100 text-green-800 border-green-200";
    case "completed": return "bg-gray-100 text-gray-600 border-gray-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export function getTableStatusColor(status: string) {
  switch (status) {
    case "available": return "bg-green-100 text-green-800 border-green-200";
    case "occupied": return "bg-blue-100 text-blue-800 border-blue-200";
    case "reserved": return "bg-orange-100 text-orange-800 border-orange-200";
    case "cleaning": return "bg-gray-100 text-gray-800 border-gray-200";
    case "maintenance": return "bg-red-100 text-red-800 border-red-200";
    default: return "bg-gray-100 text-gray-800 border-gray-200";
  }
}

export function elapsedTimeString(startTime: string) {
  const start = new Date(startTime).getTime();
  const now = Date.now();
  const diffMs = now - start;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 60) return `${diffMin}m`;
  const hours = Math.floor(diffMin / 60);
  const mins = diffMin % 60;
  return `${hours}h ${mins}m`;
}

type KitchenItemStatus = "new" | "preparing" | "ready" | "completed";
