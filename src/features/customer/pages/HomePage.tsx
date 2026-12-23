import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Utensils, Clock, MapPin, Phone, Star, MapPin as MapPinIcon,
  PlayCircle, ArrowRight, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency } from "@/utils/helpers";
import { RESTAURANT, MENU_CATEGORIES, MENU_ITEMS } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";

const featuredItems = MENU_ITEMS.slice(0, 4);

export default function HomePage() {
  const { addToCart } = useDemoState();
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    setScrolled(window.scrollY > 20);
  };

  return (
    <div className="min-h-screen bg-white text-shadow">
      <div className="relative h-[60vh]">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/90 to-navy-900" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center opacity-60" />
        <div className="relative z-10 flex items-center justify-center h-full px-6 text-center">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/20 text-brand-blue text-sm font-medium mb-6">
              Modern American Restaurant · Boston Seaport
            </span>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Harbor &amp; Hearth
            </h1>
            <p className="text-lg text-gray-200 mb-8 max-w-lg mx-auto">
              Fresh, seasonal ingredients crafted with care in the heart of Boston's Seaport district.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/menu" className="px-8 py-4 bg-brand-blue text-white rounded-xl text-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                <Utensils className="h-5 w-5" /> View Menu
              </Link>
              <Link to="/account" className="px-8 py-4 bg-white text-navy-900 rounded-xl text-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                <ArrowRight className="h-5 w-5" /> Make Reservation
              </Link>
            </div>
          </div>
        </div>
      </div>

      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-navy-900 mb-2">Featured Dishes</h2>
              <p className="text-gray-600">Our most popular selections this week</p>
            </div>
            <Link to="/menu" className="text-sm font-medium text-brand-blue hover:underline">
              View All Menu <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredItems.map((item) => (
              <Card key={item.id} className="hover:shadow-xl transition-shadow cursor-pointer group">
                <div className="relative h-48 overflow-hidden rounded-lg bg-gray-100">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80')] bg-cover bg-center scale-105 group-hover:scale-100 transition-transform duration-500" />
                  {item.isSoldOut && (
                    <div className="absolute top-2 left-2 bg-red-900/90 text-white text-xs font-bold px-2 py-1 rounded">
                      SOLD OUT
                    </div>
                  )}
                </div>
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    <Badge variant="success">{formatCurrency(item.basePrice)}</Badge>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Star className="h-3 w-3 fill-yellow-400" />
                      <span>4.8</span>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); addToCart({ id: item.id, name: item.name, unitPrice: item.basePrice, size: null, modifiers: [], specialInstructions: null }); }}
                      className="p-2 bg-navy-900 text-white rounded-lg hover:bg-navy-800 transition-colors"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-navy-900 mb-12 text-center">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureItem icon={Clock} title="Fresh Daily" text="Ingredients sourced from local farms and fishermen every morning." />
            <FeatureItem icon={MapPinIcon} title="Seaport Location" text="Conveniently located in Boston's historic Seaport district." />
            <FeatureItem icon={Star} title="Award-Winning" text="Recognized for excellence in modern American cuisine." />
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-navy-900 mb-6">Visit Us</h2>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="space-y-4 text-left">
              <ContactItem icon={MapPin} label="Address" value="1247 Seaport Boulevard, Boston, MA 02210" />
              <ContactItem icon={Phone} label="Phone" value="+1 (617) 555-0142" />
              <ContactItem icon={Clock} label="Hours" value="Mon–Thu 11am–10pm · Fri–Sat until 11:30pm · Sun until 9pm" />
            </div>
            <div className="bg-navy-900 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Private Events</h3>
              <p className="text-gray-300 mb-6">Host your next celebration with us. Custom menus and dedicated service.</p>
              <Button className="w-full">Book an Event</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureItem({ icon: Icon, title, text }: { icon: any; title: string; text: string }) {
  return (
    <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl border border-gray-200 shadow-sm">
      <div className="w-12 h-12 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-4">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="text-lg font-bold text-navy-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{text}</p>
    </div>
  );
}

function ContactItem({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-5 w-5 text-brand-blue flex-shrink-0 mt-0.5" />
      <div>
        <div className="text-xs font-medium text-gray-500 uppercase">{label}</div>
        <div className="text-sm text-gray-900">{value}</div>
      </div>
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
