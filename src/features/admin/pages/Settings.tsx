import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, Mail, Phone, MapPin, Clock, CreditCard, Settings as SettingsIcon, Shield, Database, ArrowRight, FileText, Truck, Calendar, Bell, Users, Box, Star, Plug, Receipt } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input, Label } from "@/components/ui/Input";
import { RESTAURANT } from "@/data/mockData";
import { useState } from "react";

const SETTINGS_SECTIONS = [
  { name: "Business Profile", description: "Restaurant name, logo, cover image, and contact info", icon: Mail },
  { name: "Opening Hours", description: "Configure daily operating hours", icon: Clock },
  { name: "Tax Configuration", description: "Set tax rates and rules", icon: FileText },
  { name: "Service Charges", description: "Configure service charges and tips", icon: CreditCard },
  { name: "Delivery Settings", description: "Delivery zones, fees, and radius", icon: Truck },
  { name: "Pickup Settings", description: "Pickup instructions and timing", icon: MapPin },
  { name: "Reservation Settings", description: "Booking rules and table assignments", icon: Calendar },
  { name: "Receipt Settings", description: "Receipt branding and footer", icon: Receipt },
  { name: "Payment Configuration", description: "Payment provider setup (placeholder)", icon: CreditCard },
  { name: "Notification Preferences", description: "Email and SMS notifications", icon: Bell },
  { name: "Staff Settings", description: "Staff roles and permissions", icon: Users },
  { name: "Security Settings", description: "Password, 2FA, and access control", icon: Shield },
  { name: "Backup Information", description: "Database backup status and schedule", icon: Database },
  { name: "Integrations", description: "Third-party service integrations", icon: Plug },
];

export default function Settings() {
  const { restaurant } = useDemoState();
  const [activeSection, setActiveSection] = useState<string>("business");

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <aside className="lg:w-72 flex-shrink-0">
        <div className="space-y-1">
          {SETTINGS_SECTIONS.map((section) => {
            const id = section.name.toLowerCase().replace(/\s+/g, "-");
            return (
              <button
                key={section.name}
                onClick={() => setActiveSection(id)}
                className={cn(
                  "flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm transition-colors",
                  activeSection === id
                    ? "bg-navy-900 text-white"
                    : "text-gray-600 hover:bg-gray-100 hover:text-navy-900"
                )}
              >
                <section.icon className="h-4 w-4" />
                {section.name}
              </button>
            );
          })}
        </div>
      </aside>

      <main className="flex-1">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-navy-900">{getSectionTitle(activeSection)}</h1>
            <p className="text-gray-600">{getSectionDescription(activeSection)}</p>
          </div>
        </div>

        {activeSection === "business" && <BusinessProfile restaurant={restaurant} />}
        {activeSection === "opening-hours" && <OpeningHours />}
        {activeSection === "tax-configuration" && <TaxConfiguration />}
        {activeSection === "service-charges" && <ServiceCharges />}
        {activeSection === "delivery-settings" && <DeliverySettings />}
        {activeSection === "pickup-settings" && <PickupSettings />}
        {activeSection === "reservation-settings" && <ReservationSettings />}
        {activeSection === "receipt-settings" && <ReceiptSettings />}
        {activeSection === "payment-configuration" && <PaymentConfiguration />}
        {activeSection === "notification-preferences" && <NotificationPreferences />}
        {activeSection === "staff-settings" && <StaffSettings />}
        {activeSection === "security-settings" && <SecuritySettings />}
        {activeSection === "backup-information" && <BackupInformation />}
        {activeSection === "integrations" && <Integrations />}
      </main>
    </div>
  );
}

function getSectionTitle(id: string) {
  const titles: Record<string, string> = {
    business: "Business Profile",
    "opening-hours": "Opening Hours",
    "tax-configuration": "Tax Configuration",
    "service-charges": "Service Charges",
    "delivery-settings": "Delivery Settings",
    "pickup-settings": "Pickup Settings",
    "reservation-settings": "Reservation Settings",
    "receipt-settings": "Receipt Settings",
    "payment-configuration": "Payment Configuration",
    "notification-preferences": "Notification Preferences",
    "staff-settings": "Staff Settings",
    "security-settings": "Security Settings",
    "backup-information": "Backup Information",
    integrations: "Integrations",
  };
  return titles[id] || "Settings";
}

function getSectionDescription(id: string) {
  const descs: Record<string, string> = {
    business: "Configure your restaurant's public profile and branding.",
    "opening-hours": "Set your daily operating hours for each day of the week.",
    "tax-configuration": "Configure tax rates and rules for your location.",
    "service-charges": "Set up service charges, automatic gratuity, and tip options.",
    "delivery-settings": "Configure delivery zones, fees, and delivery radius.",
    "pickup-settings": "Set up pickup instructions, timing, and curbside options.",
    "reservation-settings": "Configure reservation rules, party sizes, and table assignments.",
    "receipt-settings": "Customize receipt branding, footer, and item details.",
    "payment-configuration": "Connect payment providers (placeholder - not functional in prototype).",
    "notification-preferences": "Configure email and SMS notification settings.",
    "staff-settings": "Manage staff roles, permissions, and access levels.",
    "security-settings": "Configure password policies, 2FA, and access control.",
    "backup-information": "View backup status and schedule database backups.",
    integrations: "Connect third-party services and integrations.",
  };
  return descs[id] || "";
}

function BusinessProfile({ restaurant }: { restaurant: any }) {
  const [name, setName] = useState(restaurant.name);
  const [email, setEmail] = useState(restaurant.email);
  const [phone, setPhone] = useState(restaurant.phone);
  const [address, setAddress] = useState(restaurant.address.street);

  return (
    <Card>
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <Label>Restaurant Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-4">
            <Label>Restaurant Type</Label>
            <Input value={restaurant.type} disabled />
          </div>
          <div className="space-y-4">
            <Label>Email</Label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="space-y-4">
            <Label>Phone</Label>
            <Input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="space-y-4">
            <Label>Address</Label>
            <Input value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div className="space-y-4">
            <Label>Currency</Label>
            <select className="w-full py-2 px-3 rounded-lg border border-gray-300 bg-white text-sm">
              <option>USD - US Dollar</option>
              <option>CAD - Canadian Dollar</option>
              <option>EUR - Euro</option>
            </select>
          </div>
          <div className="space-y-4">
            <Label>Timezone</Label>
            <select className="w-full py-2 px-3 rounded-lg border border-gray-300 bg-white text-sm">
              <option>America/New_York (Eastern)</option>
              <option>America/Chicago (Central)</option>
              <option>America/Denver (Mountain)</option>
              <option>America/Los_Angeles (Pacific)</option>
            </select>
          </div>
        </div>
        <div className="mt-8 flex gap-3">
          <Button onClick={() => {}}>Save Changes</Button>
          <Button variant="outline" onClick={() => {}}>Cancel</Button>
        </div>
      </div>
    </Card>
  );
}

function OpeningHours() {
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const hours = ["11:00", "11:00", "11:00", "11:00", "11:00", "10:00", "10:00"];
  const closes = ["22:00", "22:00", "22:00", "23:00", "23:30", "23:30", "21:00"];

  return (
    <Card>
      <div className="p-6">
        <div className="space-y-4">
          {days.map((day, i) => (
            <div key={day} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <div className="text-sm font-medium text-navy-900">{day}</div>
              </div>
              <div className="flex items-center gap-2">
                <select className="py-1.5 px-2 rounded-lg border border-gray-300 bg-white text-sm">
                  <option>{hours[i]}</option>
                  <option>Closed</option>
                </select>
                <span className="text-xs text-gray-400">to</span>
                <select className="py-1.5 px-2 rounded-lg border border-gray-300 bg-white text-sm">
                  <option>{closes[i]}</option>
                  <option>Closed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Button onClick={() => {}}>Save Hours</Button>
        </div>
      </div>
    </Card>
  );
}

function TaxConfiguration() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Tax Rate</Label>
            <p className="text-sm text-gray-600">The default tax rate applied to all orders.</p>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="6.25" className="w-24" />
              <span className="text-sm text-gray-500">%</span>
            </div>
          </div>
          <div>
            <Label>Tax Included in Prices</Label>
            <p className="text-sm text-gray-600">Whether menu prices already include tax.</p>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" />
              <span className="text-sm text-gray-600">Include tax in displayed prices</span>
            </div>
          </div>
          <div>
            <Label>Tax Exempt Items</Label>
            <p className="text-sm text-gray-600">Items that are not subject to tax.</p>
            <div className="mt-2">
              <Button variant="outline" size="sm" onClick={() => {}}>Add Tax-Exempt Item</Button>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Tax Settings</Button>
        </div>
      </div>
    </Card>
  );
}

function ServiceCharges() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Automatic Service Charge</Label>
            <p className="text-sm text-gray-600">Automatically added to orders above a certain amount.</p>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="0" className="w-24" />
              <span className="text-sm text-gray-500">%</span>
            </div>
          </div>
          <div>
            <Label>Minimum Order for Service Charge</Label>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="50" className="w-24" />
              <span className="text-sm text-gray-500">minimum order</span>
            </div>
          </div>
          <div>
            <Label>Allow Custom Tips</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" />
              <span className="text-sm text-gray-600">Allow customers to add custom tips</span>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Service Charges</Button>
        </div>
      </div>
    </Card>
  );
}

function DeliverySettings() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Delivery Fee</Label>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="3.99" className="w-32" />
              <span className="text-sm text-gray-500">per order</span>
            </div>
          </div>
          <div>
            <Label>Minimum Order for Delivery</Label>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="15" className="w-32" />
              <span className="text-sm text-gray-500">minimum order</span>
            </div>
          </div>
          <div>
            <Label>Delivery Radius</Label>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="5" className="w-24" />
              <span className="text-sm text-gray-500">miles</span>
            </div>
          </div>
          <div>
            <Label>Estimated Delivery Time</Label>
            <Input value="30-45 minutes" disabled className="bg-gray-50" />
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Delivery Settings</Button>
        </div>
      </div>
    </Card>
  );
}

function PickupSettings() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Pickup Instructions</Label>
            <textarea className="w-full h-32 mt-2 rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:ring-2 focus:ring-brand-blue focus:outline-none">
              Please call when you arrive and we'll bring your order to the curbside.
            </textarea>
          </div>
          <div>
            <Label>Estimated Pickup Time</Label>
            <Input value="15-20 minutes" disabled className="bg-gray-50" />
          </div>
          <div>
            <Label>Curbside Pickup Available</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" />
              <span className="text-sm text-gray-600">Offer curbside pickup option</span>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Pickup Settings</Button>
        </div>
      </div>
    </Card>
  );
}

function ReservationSettings() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Reservations Enabled</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
              <span className="text-sm text-gray-600">Allow customers to make reservations</span>
            </div>
          </div>
          <div>
            <Label>Advance Booking Window</Label>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="30" className="w-24" />
              <span className="text-sm text-gray-500">days in advance</span>
            </div>
          </div>
          <div>
            <Label>Max Party Size</Label>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="10" className="w-24" />
              <span className="text-sm text-gray-500">guests</span>
            </div>
          </div>
          <div>
            <Label>Reservation Hold Time</Label>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="15" className="w-24" />
              <span className="text-sm text-gray-500">minutes before releasing table</span>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Reservation Settings</Button>
        </div>
      </div>
    </Card>
  );
}

function ReceiptSettings() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Receipt Footer Message</Label>
            <Input value="Thank you for dining with us!" />
          </div>
          <div>
            <Label>Show Item Modifiers</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
              <span className="text-sm text-gray-600">Display selected modifiers on receipts</span>
            </div>
          </div>
          <div>
            <Label>Show Tax Breakdown</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
              <span className="text-sm text-gray-600">Display tax as a separate line item</span>
            </div>
          </div>
          <div>
            <Label>Print Customer Copy</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
              <span className="text-sm text-gray-600">Print a copy for the customer</span>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Receipt Settings</Button>
        </div>
      </div>
    </Card>
  );
}

function PaymentConfiguration() {
  return (
    <Card>
      <div className="p-6">
        <div className="bg-navy-900/50 rounded-lg p-6 border border-navy-700">
          <h3 className="text-sm font-bold text-white mb-3">Payment Provider Setup</h3>
          <p className="text-sm text-gray-300 mb-4">
            Payment provider integration will be implemented in a future milestone. Raw card details are never collected or stored by this application.
          </p>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
              <span className="text-sm text-gray-300">Stripe</span>
              <Badge variant="outline" size="sm">Coming Soon</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
              <span className="text-sm text-gray-300">Square</span>
              <Badge variant="outline" size="sm">Coming Soon</Badge>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-white/10 border border-white/10">
              <span className="text-sm text-gray-300">Clover</span>
              <Badge variant="outline" size="sm">Coming Soon</Badge>
            </div>
          </div>
        </div>
        <div className="mt-6">
          <Button variant="outline" onClick={() => {}}>Configure Payment Provider</Button>
        </div>
      </div>
    </Card>
  );
}

function NotificationPreferences() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Email Notifications</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
              <span className="text-sm text-gray-600">Send email notifications for new orders</span>
            </div>
          </div>
          <div>
            <Label>SMS Notifications</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" />
              <span className="text-sm text-gray-600">Send SMS notifications for new orders</span>
            </div>
          </div>
          <div>
            <Label>Order Alerts</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
              <span className="text-sm text-gray-600">Notify staff when new orders arrive</span>
            </div>
          </div>
          <div>
            <Label>Low Stock Alerts</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
              <span className="text-sm text-gray-600">Alert when inventory items run low</span>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Notification Preferences</Button>
        </div>
      </div>
    </Card>
  );
}

function StaffSettings() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Default Staff Role</Label>
            <select className="mt-2 w-full py-2 px-3 rounded-lg border border-gray-300 bg-white text-sm">
              <option>Cashier</option>
              <option>Waiter</option>
              <option>Kitchen Staff</option>
            </select>
          </div>
          <div>
            <Label>Require Manager Approval</Label>
            <div className="mt-2 space-y-2">
              <div className="flex items-center gap-2">
                <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
                <span className="text-sm text-gray-600">For void orders</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" checked />
                <span className="text-sm text-gray-600">For refunds</span>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" />
                <span className="text-sm text-gray-600">For discounts above 10%</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Staff Settings</Button>
        </div>
      </div>
    </Card>
  );
}

function SecuritySettings() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div>
            <Label>Two-Factor Authentication</Label>
            <div className="mt-2 flex items-center gap-2">
              <input type="checkbox" className="rounded text-brand-blue focus:ring-brand-blue" />
              <span className="text-sm text-gray-600">Require 2FA for all staff logins</span>
            </div>
          </div>
          <div>
            <Label>Session Timeout</Label>
            <div className="flex items-center gap-2 mt-2">
              <Input type="number" value="30" className="w-24" />
              <span className="text-sm text-gray-500">minutes of inactivity</span>
            </div>
          </div>
          <div>
            <Label>Password Policy</Label>
            <div className="mt-2 space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="w-2 h-2 rounded-full bg-green-500" /> Minimum 8 characters
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="w-2 h-2 rounded-full bg-green-500" /> Require uppercase and lowercase
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="w-2 h-2 rounded-full bg-green-500" /> Require numbers and symbols
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <Button onClick={() => {}}>Save Security Settings</Button>
        </div>
      </div>
    </Card>
  );
}

function BackupInformation() {
  return (
    <Card>
      <div className="p-6">
        <div className="space-y-6">
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <h3 className="text-sm font-bold text-navy-900 mb-3">Backup Status</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Last Backup</span>
                <span className="font-medium text-navy-900">Dec 20, 2026 at 2:00 AM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Backup Frequency</span>
                <span className="font-medium text-navy-900">Daily</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Backup Location</span>
                <span className="font-medium text-navy-900">Secure Cloud Storage</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Next Scheduled Backup</span>
                <span className="font-medium text-navy-900">Dec 22, 2026 at 2:00 AM</span>
              </div>
            </div>
          </div>
          <div className="text-sm text-gray-600">
            <p>Automated backups will be implemented in a future milestone. Backups are currently simulated for demonstration purposes.</p>
          </div>
        </div>
        <div className="mt-6">
          <Button variant="outline" onClick={() => {}}>Run Backup Now</Button>
        </div>
      </div>
    </Card>
  );
}

function Integrations() {
  return (
    <Card>
      <div className="p-6">
        <h3 className="text-lg font-bold text-navy-900 mb-6">Available Integrations</h3>
        <div className="space-y-4">
          {[
            { name: "QuickBooks", description: "Accounting software integration", status: "Coming Soon" },
            { name: "Xero", description: "Cloud accounting platform", status: "Coming Soon" },
            { name: "Shopify", description: "E-commerce platform sync", status: "Coming Soon" },
            { name: "Google Analytics", description: "Website analytics integration", status: "Coming Soon" },
            { name: "Resy", description: "Reservation platform sync", status: "Coming Soon" },
            { name: "Toast", description: "POS hardware integration", status: "Coming Soon" },
          ].map((item) => (
            <div key={item.name} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
              <div>
                <div className="text-sm font-medium text-navy-900">{item.name}</div>
                <div className="text-xs text-gray-500">{item.description}</div>
              </div>
              <Badge variant="outline" size="sm">{item.status}</Badge>
            </div>
          ))}
        </div>
        <div className="mt-6">
          <Button variant="outline" onClick={() => {}}>Browse Integrations</Button>
        </div>
      </div>
    </Card>
  );
}
