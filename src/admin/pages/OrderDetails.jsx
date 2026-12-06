import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  User,
  XCircle,
} from "lucide-react";
import { useAdmin } from "../context/AdminContext";
import { ORDER_STATUSES } from "../data/mockOrders";
import PageHeader from "../components/PageHeader";
import StatusBadge from "../components/StatusBadge";
import ConfirmDialog from "../components/ConfirmDialog";

function OrderDetails() {
  const { id } = useParams();
  const { orders, updateOrderStatus } = useAdmin();
  const [confirmCancel, setConfirmCancel] = useState(false);

  const order = orders.find((o) => String(o.id) === String(id));

  if (!order) {
    return (
      <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-10 text-center">
        <h2 className="text-lg font-semibold text-[var(--admin-text)]">
          Order not found
        </h2>
        <p className="mt-1 text-sm text-[var(--admin-text-muted)]">
          No order exists with ID &ldquo;{id}&rdquo;.
        </p>
        <Link
          to="/admin/orders"
          className="admin-primary-btn mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold"
        >
          <ArrowLeft size={14} />
          Back to Orders
        </Link>
      </div>
    );
  }

  const canCancel = !["Delivered", "Cancelled"].includes(order.orderStatus);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Order ${order.id}`}
        subtitle={`Placed on ${new Date(order.orderDate).toLocaleString("en-IN")}`}
        actions={
          <div className="flex items-center gap-2.5">
            <Link
              to="/admin/orders"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card)] px-3.5 py-2 text-xs font-semibold text-[var(--admin-text)] hover:bg-[var(--admin-card-subtle)]"
            >
              <ArrowLeft size={14} />
              Back to Orders
            </Link>

            {canCancel && (
              <button
                type="button"
                onClick={() => setConfirmCancel(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-rose-700"
              >
                <XCircle size={14} />
                Cancel Order
              </button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Items & Pricing + Timeline */}
        <div className="space-y-6 lg:col-span-8">
          <div className="overflow-hidden rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] shadow-xs">
            <div className="flex items-center justify-between border-b border-[var(--admin-border)] px-6 py-4">
              <h2 className="text-base font-semibold text-[var(--admin-text)]">
                Ordered Food Items
              </h2>
              <StatusBadge status={order.orderStatus} />
            </div>

            <div className="admin-scroll overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[var(--admin-card-subtle)] text-xs uppercase text-[var(--admin-text-muted)]">
                  <tr>
                    <th className="px-6 py-3">Dish Name</th>
                    <th className="px-6 py-3 text-center">Quantity</th>
                    <th className="px-6 py-3 text-right">Unit Price</th>
                    <th className="px-6 py-3 text-right">Line Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--admin-border)]">
                  {order.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-6 py-3.5 font-medium">{item.name}</td>
                      <td className="px-6 py-3.5 text-center">{item.quantity}</td>
                      <td className="px-6 py-3.5 text-right">₹{item.price}</td>
                      <td className="px-6 py-3.5 text-right font-semibold">
                        ₹{item.price * item.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="space-y-2 border-t border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-6 py-4 text-sm">
              <div className="flex justify-between text-[var(--admin-text-muted)]">
                <span>Subtotal</span>
                <span>₹{order.subtotal}</span>
              </div>
              <div className="flex justify-between text-[var(--admin-text-muted)]">
                <span>Discount</span>
                <span>- ₹{order.discount}</span>
              </div>
              <div className="flex justify-between text-[var(--admin-text-muted)]">
                <span>Delivery Charge</span>
                <span>
                  {order.deliveryCharge === 0 ? "Free" : `₹${order.deliveryCharge}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--admin-border)] pt-2.5 text-base font-bold text-[var(--admin-text)]">
                <span>Final Amount</span>
                <span>₹{order.totalAmount}</span>
              </div>
            </div>
          </div>

          {/* Order Timeline */}
          <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-6 shadow-xs">
            <h2 className="mb-4 text-base font-semibold text-[var(--admin-text)]">
              Order Timeline
            </h2>

            <div className="space-y-4">
              {order.timeline?.map((step, idx) => (
                <div key={`${step.label}-${idx}`} className="flex items-start gap-3.5">
                  <div
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                      step.done
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                        : "bg-[var(--admin-card-subtle)] text-[var(--admin-text-muted)]"
                    }`}
                  >
                    {step.done ? <CheckCircle2 size={15} /> : <Clock size={14} />}
                  </div>
                  <div className="flex flex-1 items-center justify-between border-b border-[var(--admin-border)] pb-3 last:border-b-0">
                    <span className="text-sm font-medium text-[var(--admin-text)]">
                      {step.label}
                    </span>
                    <span className="text-xs text-[var(--admin-text-muted)]">
                      {step.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Customer, Delivery, Payment & Status Controls */}
        <div className="space-y-6 lg:col-span-4">
          <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 shadow-xs">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]">
              Update Status
            </h3>
            <select
              value={order.orderStatus}
              onChange={(e) => updateOrderStatus(order.id, e.target.value)}
              aria-label="Order status"
              className="mt-3 w-full rounded-xl border border-[var(--admin-border)] bg-[var(--admin-card-subtle)] px-3.5 py-2.5 text-sm font-medium text-[var(--admin-text)]"
            >
              {ORDER_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 shadow-xs space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]">
              Customer Information
            </h3>
            <div className="flex items-center gap-2.5 text-sm">
              <User size={15} className="text-[var(--admin-text-muted)]" />
              <span className="font-semibold">{order.customerName}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[var(--admin-text-muted)]">
              <Phone size={14} />
              <span>{order.customerPhone}</span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-[var(--admin-text-muted)]">
              <Mail size={14} />
              <span>{order.customerEmail}</span>
            </div>
            <div className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-[var(--admin-text)]">
              <MapPin size={15} className="mt-0.5 shrink-0 text-[#d4af63]" />
              <span>{order.deliveryAddress}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--admin-border)] bg-[var(--admin-card)] p-5 shadow-xs space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--admin-text-muted)]">
              Payment Details
            </h3>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-[var(--admin-text-muted)]">
                <CreditCard size={15} />
                Method
              </span>
              <span className="font-semibold">{order.paymentMethod}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--admin-text-muted)]">Status</span>
              <StatusBadge status={order.paymentStatus} />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--admin-text-muted)]">
                Delivery Partner
              </span>
              <span className="font-medium">{order.deliveryPerson}</span>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmCancel}
        onClose={() => setConfirmCancel(false)}
        onConfirm={() => updateOrderStatus(order.id, "Cancelled")}
        title="Cancel Order"
        message={`Cancel order ${order.id}? Paid online transactions will automatically switch to Refunded.`}
        confirmLabel="Cancel Order"
      />
    </div>
  );
}

export default OrderDetails;
