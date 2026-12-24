import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ORDERS } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";
import { formatCurrency, formatDateTime } from "@/utils/helpers";

export default function AccountPage() {
  const { customers } = useDemoState();
  const customer = customers[0];
  const customerOrders = ORDERS.filter((order) => order.customerId === customer.id);

  return (
    <div className="bg-white">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#4a4438] hover:text-lime">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <aside className="border border-deep-green/20 p-6 text-[#1a1814]">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-deep-green font-serif text-xl text-warm-cream">
                {customer.firstName[0]}
                {customer.lastName[0]}
              </span>
              <div>
                <p className="font-serif text-2xl leading-tight text-[#1a1814]">
                  {customer.firstName} {customer.lastName}
                </p>
                <p className="text-sm text-[#4a4438]">{customer.email}</p>
              </div>
            </div>

            <div className="mt-6 border-t border-deep-green/20 pt-5">
              <Badge variant="secondary">{customer.loyaltyTier} member</Badge>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <Star className="h-4 w-4 text-lime" />
                <span className="font-semibold text-[#1a1814]">{customer.loyaltyPoints}</span>
                <span className="text-[#4a4438]">loyalty points</span>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-deep-green/20 pt-5 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span className="text-[#4a4438]">{customer.orderCount} past orders</span>
              </div>
              <p className="text-xs leading-5 text-[#4a4438]">
                Profile and payment settings are not part of this demo. This account is a demo view using
                the first sample customer.
              </p>
            </div>

            <Link
              to="/menu"
              className="mt-6 block rounded-full bg-deep-green px-6 py-3 text-center text-sm font-semibold text-warm-cream hover:bg-deep-green/90"
            >
              Browse the menu
            </Link>
          </aside>

          <main>
            <div className="flex flex-col gap-2 border-b border-deep-green/20 pb-5 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-serif text-3xl text-[#1a1814]">Order history</h2>
              <p className="text-sm text-[#4a4438]">{customerOrders.length} orders</p>
            </div>

            <div className="mt-6 space-y-4">
              {customerOrders.length === 0 ? (
                <div className="border border-deep-green/20 bg-deep-green/5 px-6 py-14 text-center">
                  <p className="font-serif text-2xl text-[#1a1814]">No orders yet.</p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#4a4438]">
                    This demo customer does not have sample orders attached to their profile.
                  </p>
                  <Link
                    to="/menu"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-deep-green px-6 py-3 text-sm font-semibold text-warm-cream hover:bg-deep-green/90"
                  >
                    Start with the menu
                  </Link>
                </div>
              ) : (
                customerOrders.map((order) => (
                  <article key={order.id} className="border border-deep-green/20 bg-deep-green/5 p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-[#1a1814]">#{order.orderNumber}</span>
                          <Badge variant="secondary">{order.status}</Badge>
                        </div>
                        <p className="mt-2 text-sm text-[#4a4438]">{formatDateTime(order.createdAt)}</p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-serif text-xl text-[#1a1814]">{formatCurrency(order.total)}</p>
                        <p className="text-xs capitalize text-[#4a4438]">{order.type.replace("_", " ")}</p>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-deep-green/20 pt-4 text-sm sm:grid-cols-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a99e8c]">Items</p>
                        <p className="mt-1 font-medium text-[#1a1814]">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a99e8c]">Status</p>
                        <p className="mt-1 capitalize text-[#1a1814]">{order.status}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a99e8c]">Payment</p>
                        <p className="mt-1 capitalize text-[#1a1814]">{order.paymentStatus}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a99e8c]">Total</p>
                        <p className="mt-1 font-medium text-[#1a1814]">{formatCurrency(order.total)}</p>
                      </div>
                    </div>
                    <Link
                      to={`/track-order/${order.id}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1a1814] underline-offset-4 hover:underline hover:text-lime"
                    >
                      Track order
                    </Link>
                  </article>
                ))
              )}
            </div>
          </main>
        </div>
      </section>
    </div>
  );
}
