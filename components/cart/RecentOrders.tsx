"use client";

import { useState, useEffect } from "react";
import { ChevronRight, Receipt } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { formatOrderDateShort } from "@/lib/date";

const STORAGE_KEY = "dentalkart-recent-orders";
const MAX_ORDERS = 5;

export interface RecentOrder {
  orderId: number;
  itemCount: number;
  total: number;
  items: { name: string; quantity: number; price: number }[];
  createdAt: string;
}

function loadOrders(): RecentOrder[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_ORDERS);
  } catch {
    return [];
  }
}

export function saveOrder(order: RecentOrder) {
  const orders = [order, ...loadOrders()].slice(0, MAX_ORDERS);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // ignore
  }
}

interface RecentOrdersProps {
  onView: (order: RecentOrder) => void;
}

export function RecentOrders({ onView }: RecentOrdersProps) {
  const [orders, setOrders] = useState<RecentOrder[]>([]);

  useEffect(() => {
    setOrders(loadOrders());
  }, []);

  if (orders.length === 0) {
    return (
      <div className="mt-4 rounded-xl border border-neutral-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-2 text-center">
          <Receipt
            className="text-neutral-300"
            size={28}
            strokeWidth={1.5}
          />
          <p className="text-xs text-neutral-400">No recent purchases.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-xl border border-neutral-200 bg-white shadow-sm">
      <div className="border-b border-neutral-100 px-5 py-3">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-neutral-500">
          Recent Orders
        </h3>
      </div>
      <div className="divide-y divide-neutral-100">
        {orders.map((order) => (
          <button
            key={order.orderId}
            onClick={() => onView(order)}
            className="flex w-full items-center justify-between px-5 py-3 text-left transition-colors hover:bg-neutral-50"
          >
            <div>
              <p className="text-sm font-medium text-neutral-900">
                Order #{order.orderId}
              </p>
              <p className="text-xs text-neutral-400">
                {formatOrderDateShort(order.createdAt)}{" "}
                <span className="mx-1 text-neutral-300">·</span>
                {formatPrice(order.total)}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-neutral-400">
              View
              <ChevronRight size={14} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
