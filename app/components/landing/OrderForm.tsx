"use client";

import { useState, type FormEvent, type MouseEvent } from "react";
import { LockIcon } from "../ui/Icons";
import {
  THEME,
  ORDER_FORM_ID,
  ORDER_PRODUCTS,
  SHIPPING_INSIDE_DHAKA_BDT,
  SHIPPING_OUTSIDE_DHAKA_BDT,
} from "../../lib/constants";
import type { OrderProduct } from "../../lib/constants";

type Quantities = Record<string, number>;

const initialQuantities: Quantities = ORDER_PRODUCTS.reduce(
  (acc, p) => ({ ...acc, [p.id]: 0 }),
  {} as Quantities
);

export default function OrderForm() {
  const [quantities, setQuantities] = useState<Quantities>(initialQuantities);
  const [shipping, setShipping] = useState<"inside" | "outside">("outside");

  const lineItems = ORDER_PRODUCTS.filter((p) => (quantities[p.id] ?? 0) > 0).map((p) => ({
    product: p,
    qty: quantities[p.id],
    lineTotal: p.priceBdt * quantities[p.id],
  }));

  const subtotal = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
  const deliveryCharge =
    shipping === "inside" ? SHIPPING_INSIDE_DHAKA_BDT : SHIPPING_OUTSIDE_DHAKA_BDT;
  const total = subtotal + deliveryCharge;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire to backend with lineItems, shipping, total
  }

  function changeQty(productId: string, delta: number) {
    setQuantities((prev) => {
      const current = prev[productId] ?? 0;
      const next = Math.max(0, Math.min(10, current + delta));
      return { ...prev, [productId]: next };
    });
  }

  function handleDecrement(e: MouseEvent<HTMLButtonElement>, productId: string) {
    e.preventDefault();
    e.stopPropagation();
    changeQty(productId, -1);
  }

  function handleIncrement(e: MouseEvent<HTMLButtonElement>, productId: string) {
    e.preventDefault();
    e.stopPropagation();
    changeQty(productId, 1);
  }

  return (
    <section
      id={ORDER_FORM_ID}
      className="px-4 py-8 md:px-8 md:py-12"
      style={{ backgroundColor: THEME.neutral }}
    >
      <div className="mx-auto max-w-5xl">
        <p
          className="font-heading text-center text-sm font-semibold uppercase tracking-widest"
          style={{ color: THEME.primary }}
        >
          অর্ডার ফর্ম
        </p>
        <h2
          className="font-heading mt-1.5 text-center text-lg font-bold md:text-xl"
          style={{ color: THEME.primary }}
        >
          অর্ডার করতে নিচের ফর্মটি পূরণ করুন
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-6 overflow-hidden rounded-xl border-2 bg-white shadow-lg"
          style={{ borderColor: THEME.primary }}
        >
          <div
            className="h-1.5 w-full"
            style={{ backgroundColor: THEME.primary }}
            aria-hidden
          />

          <div className="space-y-0">
            {/* Row 1: Your Products (multiple) | Your order */}
            <div
              className="grid grid-cols-1 gap-4 border-b p-4 md:grid-cols-2 lg:p-5"
              style={{ borderColor: THEME.neutral }}
            >
              {/* Your Products – multiple */}
              <div>
                <h3 className="font-heading text-sm font-bold" style={{ color: THEME.dark }}>
                  পণ্য নির্বাচন করুন
                </h3>
                <div className="mt-2 space-y-2">
                  {ORDER_PRODUCTS.map((product) => (
                    <ProductRow
                      key={product.id}
                      product={product}
                      quantity={quantities[product.id] ?? 0}
                      onDecrement={(e) => handleDecrement(e, product.id)}
                      onIncrement={(e) => handleIncrement(e, product.id)}
                    />
                  ))}
                </div>
              </div>

              {/* Your order */}
              <div className="flex flex-col">
                <h3 className="font-heading text-sm font-bold" style={{ color: THEME.dark }}>
                  আপনার অর্ডার
                </h3>
                <div
                  className="mt-2 flex-1 overflow-hidden rounded-lg border bg-white"
                  style={{ borderColor: THEME.neutral }}
                >
                  <table className="w-full text-xs sm:text-sm">
                    <thead>
                      <tr
                        className="border-b"
                        style={{
                          borderColor: THEME.neutral,
                          backgroundColor: THEME.neutral,
                        }}
                      >
                        <th
                          className="px-3 py-2 text-left font-semibold"
                          style={{ color: THEME.dark }}
                        >
                          পণ্য
                        </th>
                        <th
                          className="px-3 py-2 text-right font-semibold"
                          style={{ color: THEME.dark }}
                        >
                          মোট
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {lineItems.length === 0 ? (
                        <tr>
                          <td
                            colSpan={2}
                            className="px-3 py-4 text-center text-sm"
                            style={{ color: THEME.dark, opacity: 0.7 }}
                          >
                            উপরে থেকে পণ্য ও পরিমাণ নির্বাচন করুন
                          </td>
                        </tr>
                      ) : (
                        lineItems.map(({ product, qty, lineTotal }) => (
                          <tr
                            key={product.id}
                            className="border-b"
                            style={{ borderColor: THEME.neutral }}
                          >
                            <td className="px-3 py-2">
                              <span className="font-medium" style={{ color: THEME.dark }}>
                                {product.name} × {qty}
                              </span>
                            </td>
                            <td className="px-3 py-2 text-right font-medium" style={{ color: THEME.dark }}>
                              {lineTotal}.00৳
                            </td>
                          </tr>
                        ))
                      )}
                      {lineItems.length > 0 && (
                        <>
                          <tr
                            className="border-b"
                            style={{ borderColor: THEME.neutral }}
                          >
                            <td className="px-3 py-1.5 font-medium" style={{ color: THEME.dark }}>
                              উপমোট
                            </td>
                            <td className="px-3 py-1.5 text-right font-medium" style={{ color: THEME.dark }}>
                              {subtotal}.00৳
                            </td>
                          </tr>
                          <tr
                            className="border-b"
                            style={{ borderColor: THEME.neutral }}
                          >
                            <td className="px-3 py-1.5 font-medium" style={{ color: THEME.dark }}>
                              ডেলিভারি চার্জ
                            </td>
                            <td className="px-3 py-1.5 text-right font-medium" style={{ color: THEME.dark }}>
                              {deliveryCharge}.00৳
                            </td>
                          </tr>
                          <tr>
                            <td className="px-3 py-1.5 font-semibold" style={{ color: THEME.dark }}>
                              মোট
                            </td>
                            <td className="px-3 py-1.5 text-right font-bold" style={{ color: THEME.dark }}>
                              {total}.00৳
                            </td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Row 2: Form + Shipping | Cash on delivery + Privacy + Button */}
            <div className="grid grid-cols-1 gap-0 lg:grid-cols-[1fr,340px]">
              <div
                className="border-b p-4 lg:border-b-0 lg:border-r lg:p-5"
                style={{ borderColor: THEME.neutral }}
              >
                <h3 className="font-heading mb-3 text-sm font-bold" style={{ color: THEME.dark }}>
                  অর্ডার করার জন্য নিচের ফর্মটি পূরণ করুন।
                </h3>

                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold"
                      style={{ color: THEME.dark }}
                    >
                      আপনার নাম *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-0"
                      style={{ borderColor: THEME.neutral, color: THEME.dark }}
                      placeholder="এখানে আপনার নাম লিখুন"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold"
                      style={{ color: THEME.dark }}
                    >
                      আপনার ফোন নাম্বার *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      className="mt-1 w-full rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-0"
                      style={{ borderColor: THEME.neutral, color: THEME.dark }}
                      placeholder="এখানে আপনার মোবাইল নাম্বার লিখুন"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="address"
                      className="block text-xs font-semibold"
                      style={{ color: THEME.dark }}
                    >
                      আপনার সম্পূর্ণ ঠিকানা *
                    </label>
                    <textarea
                      id="address"
                      required
                      rows={2}
                      className="mt-1 w-full resize-none rounded-lg border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-offset-0"
                      style={{ borderColor: THEME.neutral, color: THEME.dark }}
                      placeholder="এলাকার নাম, থানা/উপজেলার নাম, জেলার নাম লিখুন.."
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <h3 className="font-heading text-sm font-bold" style={{ color: THEME.dark }}>
                    ডেলিভারি
                  </h3>
                  <div className="mt-2 space-y-1.5">
                    <label
                      className="flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-sm transition-colors hover:opacity-90"
                      style={{ borderColor: THEME.neutral }}
                    >
                      <input
                        type="radio"
                        name="shipping"
                        checked={shipping === "outside"}
                        onChange={() => setShipping("outside")}
                        className="h-4 w-4"
                        style={{ accentColor: THEME.primary }}
                      />
                      <span style={{ color: THEME.dark }}>ঢাকার বাহিরে:</span>
                      <span className="font-semibold" style={{ color: THEME.dark }}>
                        {SHIPPING_OUTSIDE_DHAKA_BDT}.00৳
                      </span>
                    </label>
                    <label
                      className="flex cursor-pointer items-center gap-2 rounded-lg border p-2.5 text-sm transition-colors hover:opacity-90"
                      style={{ borderColor: THEME.neutral }}
                    >
                      <input
                        type="radio"
                        name="shipping"
                        checked={shipping === "inside"}
                        onChange={() => setShipping("inside")}
                        className="h-4 w-4"
                        style={{ accentColor: THEME.primary }}
                      />
                      <span style={{ color: THEME.dark }}>ঢাকার ভিতরে:</span>
                      <span className="font-semibold" style={{ color: THEME.dark }}>
                        {SHIPPING_INSIDE_DHAKA_BDT}.00৳
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              <div
                className="flex flex-col p-4 lg:p-5"
                style={{ backgroundColor: THEME.neutral }}
              >
                <div className="mt-2">
                  <h3 className="font-heading text-sm font-bold" style={{ color: THEME.dark }}>
                    ক্যাশ অন ডেলিভারি
                  </h3>
                  <div
                    className="mt-1.5 rounded-lg border px-3 py-2 text-xs"
                    style={{
                      borderColor: THEME.neutral,
                      color: THEME.dark,
                      opacity: 0.9,
                    }}
                  >
                    ডেলিভারির সময় নগদ পেমেন্ট নেওয়া হবে।
                  </div>
                </div>

                <p
                  className="mt-4 text-[11px] leading-relaxed"
                  style={{ color: THEME.dark, opacity: 0.8 }}
                >
                  আপনার তথ্য শুধুমাত্র অর্ডার প্রসেসিং ও সেবার জন্য ব্যবহার করা হবে।{" "}
                  <a
                    href="#"
                    className="font-medium underline focus:outline-none focus:ring-2 focus:ring-offset-1"
                    style={{ color: THEME.primary }}
                  >
                    গোপনীয়তা নীতি
                  </a>
                  দেখুন।
                </p>

                <button
                  type="submit"
                  disabled={lineItems.length === 0}
                  className="font-heading mt-4 flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white shadow-md transition-all hover:opacity-95 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ backgroundColor: THEME.primary }}
                >
                  <LockIcon className="h-4 w-4 shrink-0" />
                  অর্ডার কনফার্ম করুন {total}.00৳
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

function ProductRow({
  product,
  quantity,
  onDecrement,
  onIncrement,
}: {
  product: OrderProduct;
  quantity: number;
  onDecrement: (e: MouseEvent<HTMLButtonElement>) => void;
  onIncrement: (e: MouseEvent<HTMLButtonElement>) => void;
}) {
  return (
    <div
      className="flex items-center gap-3 rounded-lg border p-3"
      style={{ borderColor: THEME.neutral, backgroundColor: THEME.neutral }}
    >
      <div
        className="h-12 w-12 shrink-0 overflow-hidden rounded-md"
        style={{ backgroundColor: THEME.white }}
      >
        <div
          className="flex h-full w-full items-center justify-center text-xs"
          style={{ color: THEME.dark, opacity: 0.6 }}
        >
          img
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold" style={{ color: THEME.dark }}>
          {product.name}
        </p>
        <div className="mt-1 flex items-center gap-2">
          <div
            className="inline-flex items-center rounded-md border bg-white"
            style={{ borderColor: THEME.neutral }}
          >
            <button
              type="button"
              onClick={onDecrement}
              className="flex h-8 w-8 shrink-0 cursor-pointer select-none items-center justify-center rounded-l border-0 bg-transparent text-base font-medium transition-colors hover:opacity-80 active:opacity-70"
              style={{ color: THEME.dark }}
              aria-label="কম করুন"
            >
              −
            </button>
            <span
              className="flex h-8 min-w-[2rem] items-center justify-center border-x bg-white text-sm font-medium tabular-nums"
              style={{ borderColor: THEME.neutral, color: THEME.dark }}
            >
              {quantity}
            </span>
            <button
              type="button"
              onClick={onIncrement}
              className="flex h-8 w-8 shrink-0 cursor-pointer select-none items-center justify-center rounded-r border-0 bg-transparent text-base font-medium transition-colors hover:opacity-80 active:opacity-70"
              style={{ color: THEME.dark }}
              aria-label="বাড়ান"
            >
              +
            </button>
          </div>
          <span className="text-sm font-semibold" style={{ color: THEME.dark }}>
            {product.priceBdt}.00৳
          </span>
        </div>
      </div>
    </div>
  );
}
