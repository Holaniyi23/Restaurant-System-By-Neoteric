import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Shield, Plus, Edit2, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input } from "@/components/ui/Input";
import { useState } from "react";

const ROLES = [
  { name: "Owner", description: "Full access to all system features and settings", permissions: ["*"], color: "text-red-600" },
  { name: "Administrator", description: "Can manage all operations except ownership settings", permissions: ["view_sales", "process_orders", "apply_discounts", "void_orders", "issue_refunds", "manage_menu", "manage_inventory", "manage_staff", "view_reports", "change_settings"], color: "text-orange-600" },
  { name: "Manager", description: "Can process orders, manage menu, and view reports", permissions: ["view_sales", "process_orders", "apply_discounts", "manage_menu", "view_reports"], color: "text-blue-600" },
  { name: "Cashier", description: "Can process orders and apply discounts at the POS", permissions: ["view_sales", "process_orders", "apply_discounts"], color: "text-purple-600" },
  { name: "Waiter", description: "Can take orders and manage tables", permissions: ["view_sales", "process_orders"], color: "text-indigo-600" },
  { name: "Kitchen Staff", description: "Can view and update kitchen orders", permissions: ["process_orders"], color: "text-green-600" },
  { name: "Delivery Staff", description: "Can manage delivery orders", permissions: ["process_orders"], color: "text-pink-600" },
];

export default function Roles() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-deep-green">Roles & Permissions</h1>
          <p className="text-gray-600">Define staff roles and control system access</p>
        </div>
        <Button onClick={() => {}} className="bg-deep-green text-white flex items-center gap-2">
          <Plus className="h-4 w-4" /> Add Role
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ROLES.map((role) => (
            <Card key={role.name} className={cn("p-5 hover:shadow-md transition-shadow border-l-4", role.color === "text-red-600" ? "border-red-500" : role.color === "text-orange-600" ? "border-orange-500" : role.color === "text-blue-600" ? "border-blue-500" : role.color === "text-purple-600" ? "border-purple-500" : role.color === "text-indigo-600" ? "border-indigo-500" : role.color === "text-green-600" ? "border-green-500" : "border-pink-500")}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-white font-bold ${role.color}`}>
                  {role.name.charAt(0)}
                </div>
                <div>
                  <div className="text-lg font-bold text-deep-green">{role.name}</div>
                  <div className="text-xs text-gray-500">{role.permissions.length} permissions</div>
                </div>
              </div>
              <Badge variant="outline" size="sm">{role.permissions.includes("*") ? "System" : "Custom"}</Badge>
            </div>
            <p className="text-sm text-gray-600 mb-4">{role.description}</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Permissions:</span>
                <span className="text-xs font-medium text-gray-500">{role.permissions.join(", ")}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100 flex gap-2">
              <Button size="sm" variant="outline" onClick={() => {}}>
                <Edit2 className="h-4 w-4 mr-1" /> Edit
              </Button>
              <Button size="sm" variant="outline" onClick={() => {}}>
                <X className="h-4 w-4 mr-1" /> Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-lg font-bold text-deep-green mb-4">Permission Groups</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PERMISSION_GROUPS.map((group) => (
            <Card key={group.name} className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center text-sm font-medium text-deep-green">
                    {group.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-deep-green">{group.name}</div>
                    <div className="text-xs text-gray-500">{group.description}</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.permissions.map((perm) => (
                  <Badge key={perm} variant="outline" size="sm">{perm}</Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

const PERMISSION_GROUPS = [
  { name: "Sales", description: "View and process sales orders", permissions: ["view_sales", "process_orders", "apply_discounts"] },
  { name: "Orders", description: "Manage order lifecycle", permissions: ["void_orders", "issue_refunds", "hold_orders", "recall_orders"] },
  { name: "Menu", description: "Manage menu items and availability", permissions: ["manage_menu", "toggle_availability", "edit_pricing"] },
  { name: "Inventory", description: "Manage stock and suppliers", permissions: ["manage_inventory", "adjust_stock", "manage_suppliers"] },
  { name: "Staff", description: "Manage team members", permissions: ["manage_staff", "view_staff_activity", "approve_shifts"] },
  { name: "Reports", description: "View business reports", permissions: ["view_reports", "export_reports", "view_analytics"] },
  { name: "Settings", description: "Change restaurant settings", permissions: ["change_settings", "manage_integrations", "configure_tax"] },
];
