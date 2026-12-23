import { cn } from "@/utils/helpers";
import { useDemoState } from "@/app/DemoStateContext";
import { Search, Plus, Bot, Sparkles, CheckCircle2, X, Eye, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Input, Label } from "@/components/ui/Input";
import { AI_ASSISTANT } from "@/data/mockData";
import { useState } from "react";

export default function AIAssistant() {
  const config = AI_ASSISTANT;
  const [enabled, setEnabled] = useState(config.enabled);
  const [name, setName] = useState(config.name);
  const [welcomeMessage, setWelcomeMessage] = useState(config.welcomeMessage);
  const [personality, setPersonality] = useState(config.personality);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-900">AI Assistant</h1>
          <p className="text-gray-600">Configure your restaurant's AI-powered assistant (Premium feature)</p>
        </div>
        <Badge variant={config.enabled ? "success" : "default"} size="sm">
          {config.enabled ? "Enabled" : "Coming Soon"}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-navy-900">Assistant Configuration</h2>
                  <p className="text-sm text-gray-500">Customize how your AI assistant interacts with customers</p>
                </div>
                <button
                  onClick={() => setEnabled(!enabled)}
                  className={cn(
                    "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 transition-colors focus:outline-none focus:ring-2",
                    enabled
                      ? "bg-brand-blue border-brand-blue focus:ring-brand-blue"
                      : "bg-gray-200 border-gray-300 focus:ring-brand-blue"
                  )}
                  aria-checked={enabled}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                      enabled ? "translate-x-6" : "translate-x-1"
                    )}
                  />
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <Label>Assistant Name</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Harbor Helper"
                    disabled={!enabled}
                  />
                </div>
                <div>
                  <Label>Welcome Message</Label>
                  <Input
                    value={welcomeMessage}
                    onChange={(e) => setWelcomeMessage(e.target.value)}
                    placeholder="Hello! How can I help you today?"
                    disabled={!enabled}
                    className="h-32"
                  />
                </div>
                <div>
                  <Label>Personality & Tone</Label>
                  <Input
                    value={personality}
                    onChange={(e) => setPersonality(e.target.value)}
                    placeholder="e.g., Friendly, warm, and helpful"
                    disabled={!enabled}
                  />
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <Label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={config.escalationEnabled}
                      disabled={!enabled}
                      className="rounded text-brand-blue focus:ring-brand-blue"
                    />
                    Enable human escalation for complex conversations
                  </Label>
                </div>
              </div>

              <div className="mt-8 flex gap-3">
                <Button disabled={!enabled} onClick={() => {}}>
                  Save Configuration
                </Button>
                <Button variant="outline" disabled={!enabled} onClick={() => {}}>
                  Test Assistant
                </Button>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="p-6">
            <h3 className="text-lg font-bold text-navy-900 mb-4">Assistant Status</h3>
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <Badge variant={enabled ? "success" : "default"}>{enabled ? "Active" : "Inactive"}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">FAQs Configured</span>
                <span className="text-sm font-medium text-navy-900">{config.faqCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Conversations</span>
                <span className="text-sm font-medium text-navy-900">{config.conversationCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Unanswered Questions</span>
                <span className="text-sm font-medium text-navy-900">{config.unansweredCount}</span>
              </div>
            </div>

            <div className="bg-navy-900/50 rounded-lg p-4 border border-navy-700">
              <h4 className="text-sm font-bold text-white mb-3">Premium Feature</h4>
              <p className="text-sm text-gray-300 mb-3">
                The AI Assistant is a premium add-on available on Growth and Pro plans. Enable it to provide 24/7 customer support, answer menu questions, and assist with orders.
              </p>
              <Button className="w-full" onClick={() => {}}>
                Upgrade Plan
              </Button>
            </div>
          </Card>

          <Card className="p-6 mt-6">
            <h3 className="text-lg font-bold text-navy-900 mb-4">Capabilities</h3>
            <div className="space-y-3">
              {[
                "Answer menu questions",
                "Explain ingredients & allergens",
                "Recommend dishes",
                "Answer hours & location",
                "Assist with reservations",
                "Help place orders",
                "Provide order status",
                "Answer FAQs",
                "Escalate to staff"
              ].map((cap) => (
                <div key={cap} className="flex items-center gap-2 text-sm text-gray-600">
                  <Sparkles className="h-4 w-4 text-brand-blue" />
                  {cap}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
