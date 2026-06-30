import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { orderRequestSchema } from "@/lib/validation";
import { Prisma } from "@prisma/client";

interface NormalizedItem {
  productId: number;
  quantity: number;
}

function normalizeItems(
  items: { productId: number; quantity: number }[]
): NormalizedItem[] {
  const merged = new Map<number, number>();
  for (const item of items) {
    const current = merged.get(item.productId) ?? 0;
    merged.set(item.productId, current + item.quantity);
  }
  return Array.from(merged.entries()).map(([productId, quantity]) => ({
    productId,
    quantity,
  }));
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as unknown;

    const parsed = orderRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid order payload." },
        { status: 400 }
      );
    }

    const normalized = normalizeItems(parsed.data.items);

    const result = await prisma.$transaction(async (tx) => {
      const productIds = normalized.map((i) => i.productId);

      const products = await tx.product.findMany({
        where: { id: { in: productIds } },
      });

      const productMap = new Map(products.map((p) => [p.id, p]));

      const invalidItems: { productId: number; requested: number; available: number }[] = [];

      for (const item of normalized) {
        const product = productMap.get(item.productId);
        if (!product) {
          invalidItems.push({
            productId: item.productId,
            requested: item.quantity,
            available: 0,
          });
          continue;
        }
        if (item.quantity > product.stock) {
          invalidItems.push({
            productId: item.productId,
            requested: item.quantity,
            available: product.stock,
          });
        }
      }

      if (invalidItems.length > 0) {
        throw new StockConflictError(invalidItems);
      }

      const total = normalized.reduce((sum, item) => {
        const product = productMap.get(item.productId)!;
        return sum.plus(new Prisma.Decimal(product.price).times(item.quantity));
      }, new Prisma.Decimal(0));

      const order = await tx.order.create({
        data: {
          total,
          items: {
            create: normalized.map((item) => {
              const product = productMap.get(item.productId)!;
              return {
                productId: item.productId,
                quantity: item.quantity,
                priceAtPurchase: product.price,
              };
            }),
          },
        },
      });

      for (const item of normalized) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      return order;
    });

    return NextResponse.json(
      {
        success: true,
        orderId: result.id,
        message: "Order placed successfully.",
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof StockConflictError) {
      return NextResponse.json(
        {
          error: "Some items are no longer available.",
          items: error.items,
        },
        { status: 409 }
      );
    }

    console.error("Order creation failed:", error);
    return NextResponse.json(
      { error: "Failed to create order." },
      { status: 500 }
    );
  }
}

class StockConflictError extends Error {
  items: { productId: number; requested: number; available: number }[];

  constructor(
    items: { productId: number; requested: number; available: number }[]
  ) {
    super("Stock conflict");
    this.name = "StockConflictError";
    this.items = items;
  }
}
