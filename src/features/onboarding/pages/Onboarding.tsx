import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, ChevronRight, ChevronLeft, User, Info, CreditCard, Building, Menu as MenuIcon, Table, Calendar, Puzzle } from "lucide-react";
import { Button } from "@/components/ui/Button";

const STEPS = [
  { id: "business", name: "Business Info", icon: Building },
  { id: "branding", name: "Branding", icon: Puzzle },
  { id: "menu", name: "Menu Setup", icon: MenuIcon },
  { id: "tables", name: "Tables", icon: Table },
  { id: "staff", name: "Staff", icon: User },
  { id: "settings", name: "Settings", icon: CreditCard },
  { id: "launch", name: "Launch", icon: CheckCircle2 },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([0]);

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      setCompletedSteps([...completedSteps, currentStep + 1]);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const currentStepData = STEPS[currentStep];

  return (
    <div className="min-h-screen bg-gray-50 text-shadow flex flex-col">
      <div className="bg-navy-900 text-white px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-brand-blue flex items-center justify-center text-white font-bold">
            N
          </div>
          <span className="text-xl font-bold tracking-tight">Restaurant System By Neoteric</span>
        </div>
        <div className="text-sm text-gray-300">Let's set up your restaurant</div>
      </div>

      <div className="flex-1 flex items-start justify-center py-12 px-6">
        <div className="w-full max-w-3xl">
          <div className="flex items-center gap-2 mb-8">
            {STEPS.map((step, index) => (
              <div key={step.id} className="flex items-center flex-1">
                <div className={`flex items-center gap-2 ${index <= currentStep ? "text-navy-900" : "text-gray-400"}`}>
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    index < currentStep ? "bg-navy-900 text-white" :
                    index === currentStep ? "bg-brand-blue text-white" :
                    "bg-gray-200 text-gray-400"
                  }`}>
                    {index < currentStep ? <CheckCircle2 className="h-4 w-4" /> : index + 1}
                  </div>
                  <span className="hidden sm:inline text-sm font-medium">{step.name}</span>
                </div>
                {index < STEPS.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 ${index < currentStep ? "bg-navy-900" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-brand-blue/10 flex items-center justify-center text-brand-blue">
                <currentStepData.icon className="h-5 w-5" />
              </div>
              <h2 className="text-2xl font-bold text-navy-900">{currentStepData.name}</h2>
            </div>

            {currentStep === 0 && <BusinessInfoStep />}
            {currentStep === 1 && <BrandingStep />}
            {currentStep === 2 && <MenuStep />}
            {currentStep === 3 && <TablesStep />}
            {currentStep === 4 && <StaffStep />}
            {currentStep === 5 && <SettingsStep />}
            {currentStep === 6 && <LaunchStep />}

            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
              <Button variant="outline" onClick={prevStep} disabled={currentStep === 0}>
                <ChevronLeft className="h-4 w-4 mr-1" /> Back
              </Button>
              {currentStep === STEPS.length - 1 ? (
                <Button className="bg-green-600 text-white" onClick={() => {}}>
                  Launch Restaurant
                </Button>
              ) : (
                <Button onClick={nextStep} className="bg-navy-900 text-white">
                  Continue <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              )}
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 mt-6">
            Already have an account? <Link to="/admin" className="text-brand-blue hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

function BusinessInfoStep() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Restaurant Name</label>
          <input className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="Harbor & Hearth" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Restaurant Type</label>
          <select className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none bg-white">
            <option>Modern American Restaurant</option>
            <option>Café</option>
            <option>Fine Dining</option>
            <option>Fast Casual</option>
            <option>Pizza</option>
            <option>Mexican</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
          <input className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="1247 Seaport Boulevard" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
          <input className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="Boston" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
          <input className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="MA" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
          <input className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="02210" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
          <input className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="+1 (617) 555-0142" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <input className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="hello@restaurant.com" />
        </div>
      </div>
    </div>
  );
}

function BrandingStep() {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Upload Logo</label>
        <div className="w-full h-32 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <Puzzle className="h-8 w-8 mx-auto mb-1" />
            <span className="text-sm">Click to upload logo</span>
          </div>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Select Primary Color</label>
        <div className="flex gap-4">
          {["#172554", "#2563EB", "#16A34A", "#D97706", "#DC2626", "#7C3AED"].map((color) => (
            <div key={color} className="w-12 h-12 rounded-full cursor-pointer border-2 border-white shadow-md" style={{ backgroundColor: color }} />
          ))}
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Upload Cover Image</label>
        <div className="w-full h-40 rounded-lg border border-dashed border-gray-300 flex items-center justify-center text-gray-400">
          <div className="text-center">
            <Puzzle className="h-8 w-8 mx-auto mb-1" />
            <span className="text-sm">Click to upload cover image</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuStep() {
  return (
    <div className="space-y-6">
      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <MenuIcon className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Menu Categories</span>
          </div>
          <span className="text-xs text-gray-500">6 categories configured</span>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Add Category Name</label>
        <div className="flex gap-2">
          <input className="flex-1 py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="e.g., Appetizers" />
          <Button className="bg-navy-900 text-white">Add</Button>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Add Menu Item</label>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div className="flex items-center gap-2">
              <MenuIcon className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-700">Harbor Burger</span>
            </div>
            <span className="text-sm text-gray-500">$18.00</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function TablesStep() {
  return (
    <div className="space-y-6">
      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Table className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Tables</span>
          </div>
          <span className="text-xs text-gray-500">10 tables configured</span>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div key={n} className="p-4 rounded-lg border border-gray-200 bg-white text-center">
            <div className="text-2xl font-bold text-navy-900">T{n}</div>
            <div className="text-xs text-gray-500">{n < 5 ? "2 guests" : n < 8 ? "4 guests" : "6 guests"}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StaffStep() {
  return (
    <div className="space-y-6">
      <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Invite Staff</span>
          </div>
          <span className="text-xs text-gray-500">6 staff members</span>
        </div>
      </div>
      <div className="flex gap-2">
        <input className="flex-1 py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" placeholder="email@example.com" />
        <Button className="bg-navy-900 text-white">Invite</Button>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-700">Daniel Reyes</span>
          </div>
          <span className="text-xs text-gray-500">Owner</span>
        </div>
        <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-700">Olivia Thompson</span>
          </div>
          <span className="text-xs text-gray-500">Manager</span>
        </div>
      </div>
    </div>
  );
}

function SettingsStep() {
  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
        <select className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none bg-white">
          <option>America/New_York (Eastern)</option>
          <option>America/Chicago (Central)</option>
          <option>America/Denver (Mountain)</option>
          <option>America/Los_Angeles (Pacific)</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Currency</label>
        <select className="w-full py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none bg-white">
          <option>USD - US Dollar</option>
          <option>CAD - Canadian Dollar</option>
          <option>EUR - Euro</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Tax Rate</label>
        <div className="flex items-center gap-2">
          <input type="number" className="w-24 py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" value="6.25" />
          <span className="text-gray-500">%</span>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Service Charge</label>
        <div className="flex items-center gap-2">
          <input type="number" className="w-24 py-2 px-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-blue focus:outline-none" value="0" />
          <span className="text-gray-500">%</span>
        </div>
      </div>
    </div>
  );
}

function LaunchStep() {
  return (
    <div className="text-center py-6">
      <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-6">
        <CheckCircle2 className="h-8 w-8" />
      </div>
      <h3 className="text-xl font-bold text-navy-900 mb-2">Ready to Launch!</h3>
      <p className="text-gray-600 mb-8">Your restaurant is almost ready. Launch to make it live to customers.</p>
      <div className="bg-gray-50 rounded-lg p-6 text-left mb-8">
        <h4 className="text-sm font-bold text-navy-900 mb-4">Setup Checklist</h4>
        <div className="space-y-2">
          {["Business information", "Branding", "Menu setup", "Tables", "Staff", "Settings"].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
