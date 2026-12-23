import { Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import { Menu, Utensils, ShoppingCart, Clock, Phone, MapPin } from "lucide-react";

export function CustomerLayout() {
  return (
    <div className="min-h-screen bg-white text-shadow">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-40">
        <div className="flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-navy-900 flex items-center justify-center text-white font-bold text-sm">
              H
            </div>
            <span className="text-xl font-bold text-navy-900 tracking-tight">Harbor &amp; Hearth</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Home</Link>
            <Link to="/menu" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Menu</Link>
            <Link to="/account" className="text-sm font-medium text-gray-600 hover:text-navy-900 transition-colors">Account</Link>
          </nav>

          <div className="flex items-center gap-3">
            <button className="p-2 text-gray-400 hover:text-navy-900 transition-colors">
              <Phone className="h-5 w-5" />
            </button>
            <Link to="/cart" className="relative p-2 text-gray-400 hover:text-navy-900 transition-colors">
              <ShoppingCart className="h-5 w-5" />
            </Link>
          </div>

          <button className="md:hidden p-2 text-gray-600 hover:text-navy-900">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      <main>{<Outlet />}</main>

      <footer className="border-t border-gray-200 bg-navy-900 text-white mt-auto">
        <div className="px-6 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-white flex items-center justify-center text-navy-900 font-bold text-sm">
                H
              </div>
              <span className="text-xl font-bold tracking-tight">Harbor &amp; Hearth</span>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Modern American restaurant in Boston's Seaport district. Fresh, seasonal, and crafted with care.
            </p>
          </div>
          <div className="mt-8 md:mt-0 flex flex-col md:flex-row gap-6 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> 1247 Seaport Boulevard, Boston, MA 02210
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" /> +1 (617) 555-0142
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" /> Mon–Thu 11am–10pm · Fri–Sat 10am–11:30pm · Sun 10am–9pm
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 py-6 px-6 text-center text-xs text-gray-500">
          Harbor &amp; Hearth &bull; Restaurant System By Neoteric &bull; Demo Prototype
        </div>
      </footer>
    </div>
  );
}
