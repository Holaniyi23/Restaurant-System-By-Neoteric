import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Star } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { CUSTOMERS } from "@/data/mockData";
import { useDemoState } from "@/app/DemoStateContext";
import { formatCurrency, formatDateTime } from "@/utils/helpers";

export default function AccountPage() {
  const { customers } = useDemoState();
  const customer = customers[0];
  const customerOrders = ORDERS.filter((order) => order.customerId === customer.id);

  return (
    <div className="bg-[#f8f2e8]">
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#5d5549] hover:text-[#1e2923]">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
          <aside className="border border-[#d8c7ae] bg-[#fbf7ee] p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 place-items-center bg-[#1e2923] font-serif text-xl text-[#f7f1e6]">
                {customer.firstName[0]}
                {customer.lastName[0]}
              </span>
              <div>
                <p className="font-serif text-2xl leading-tight text-[#1e2923]">
                  {customer.firstName} {customer.lastName}
                </p>
                <p className="text-sm text-[#7c7163]">{customer.email}</p>
              </div>
            </div>

            <div className="mt-6 border-t border-[#dfd2bf] pt-5">
              <Badge variant="secondary">{customer.loyaltyTier} member</Badge>
              <div className="mt-4 flex items-center gap-2 text-sm">
                <Star className="h-4 w-4 fill-[#d9a777] text-[#d9a777]" />
                <span className="font-semibold text-[#1e2923]">{customer.loyaltyPoints}</span>
                <span className="text-[#7c7163]">loyalty points</span>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#dfd2bf] pt-5 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8a5a36]" />
                <span className="text-[#5d5549]">
                  {customer.orderCount} past orders
                </span>
              </div>
              <p className="text-xs leading-5 text-[#7c7163]">
                Profile and payment settings are not part of this demo. This account is a demo view using
                the first sample customer.
              </p>
            </div>

            <Link
              to="/menu"
              className="mt-6 block rounded-full bg-[#1e2923] px-6 py-3 text-center text-sm font-semibold text-[#f7f1e6]"
            >
              Browse the menu
            </Link>
          </aside>

          <main>
            <div className="flex flex-col gap-2 border-b border-[#dfd2bf] pb-5 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-serif text-3xl text-[#1e2923]">Order history</h2>
              <p className="text-sm text-[#7c7163]">{customerOrders.length} orders</p>
            </div>

            <div className="mt-6 space-y-4">
              {customerOrders.length === 0 ? (
                <div className="border border-[#dfd2bf] bg-[#fbf7ee] px-6 py-14 text-center">
                  <p className="font-serif text-2xl text-[#1e2923]">No orders yet.</p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#5d5549]">
                    This demo customer does not have sample orders attached to their profile.
                  </p>
                  <Link
                    to="/menu"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1e2923] px-6 py-3 text-sm font-semibold text-[#f7f1e6]"
                  >
                    Start with the menu
                  </Link>
                </div>
              ) : (
                customerOrders.map((order) => (
                  <article key={order.id} className="border border-[#dfd2bf] bg-[#fbf7ee] p-5">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-[#1e2923]">#{order.orderNumber}</span>
                          <Badge variant="success">{order.status}</Badge>
                        </div>
                        <p className="mt-2 text-sm text-[#7c7163]">{formatDateTime(order.createdAt)}</p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-serif text-xl text-[#1e2923]">{formatCurrency(order.total)}</p>
                        <p className="text-xs capitalize text-[#7c7163]">{order.type.replace("_", " ")}</p>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#dfd2bf] pt-4 text-sm sm:grid-cols-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a7a66]">Items</p>
                        <p className="mt-1 font-medium text-[#1e2923]">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a7a66]">Status</p>
                        <p className="mt-1 capitalize text-[#1e2923]">{order.status}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a7a66]">Payment</p>
                        <p className="mt-1 capitalize text-[#1e2923]">{order.paymentStatus}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8a7a66]">Total</p>
                        <p className="mt-1 font-medium text-[#1e2923]">{formatCurrency(order.total)}</p>
                      </div>
                    </div>
                    <Link
                      to={`/track-order/${order.id}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1e2923] underline-offset-4 hover:underline"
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