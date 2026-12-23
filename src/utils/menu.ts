import type { CartItem, MenuItem, MenuItemSize, ModifierOption } from "@/types";

export interface BuildCartLineOptions {
  quantity?: number;
  sizeId?: string | null;
  modifierIds?: string[];
  specialInstructions?: string | null;
}

export function resolveSize(item: MenuItem, sizeId?: string | null): MenuItemSize | null {
  if (!sizeId) return null;
  return item.sizes.find((size) => size.id === sizeId) ?? null;
}

export function resolveModifiers(item: MenuItem, modifierIds: string[]): ModifierOption[] {
  const available = new Set(item.modifierGroups.flatMap((group) => group.options.map((option) => option.id)));
  return item.modifierGroups
    .flatMap((group) => group.options)
    .filter((option) => modifierIds.includes(option.id) && available.has(option.id));
}

export function getUnitPrice(item: MenuItem, size: MenuItemSize | null, modifiers: ModifierOption[]): number {
  const modifierPrice = modifiers.reduce((sum, modifier) => sum + modifier.priceAdjustment, 0);
  return item.basePrice + (size?.priceAdjustment ?? 0) + modifierPrice;
}

export function getDefaultSize(item: MenuItem): MenuItemSize | null {
  return item.sizes[0] ?? null;
}

export function getDefaultModifierIds(item: MenuItem): string[] {
  return item.modifierGroups.flatMap((group) => {
    if (group.minSelections <= 0) return [];
    const defaultOption = group.options.find((option) => option.isDefault) ?? group.options[0];
    return defaultOption ? [defaultOption.id] : [];
  });
}

export function buildCartLine(item: MenuItem, options: BuildCartLineOptions = {}): CartItem {
  const size = resolveSize(item, options.sizeId);
  const modifiers = resolveModifiers(item, options.modifierIds ?? getDefaultModifierIds(item));
  const unitPrice = getUnitPrice(item, size, modifiers);
  const quantity = Math.max(1, Math.floor(options.quantity ?? 1));
  const instructions = options.specialInstructions?.trim() ? options.specialInstructions.trim() : null;

  return {
    id: item.id,
    menuItemId: item.id,
    name: item.name,
    quantity,
    unitPrice,
    size: size ? { id: size.id, name: size.name, priceAdjustment: size.priceAdjustment } : null,
    modifiers,
    specialInstructions: instructions,
    subtotal: unitPrice,
    lineTotal: unitPrice * quantity,
  };
}