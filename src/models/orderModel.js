import { and, eq, desc } from "drizzle-orm";

import { db } from "../db/connection.js";

import { orders, orderItems, menuItems, userMenu } from "../db/schema.js";

export const getLatestPendingOrder = async (user_id) => {
  const orderRows = await db
    .select({
      order_id: orders.order_id,

      customer_name: orders.customer_name,

      status: orders.status,
    })
    .from(orders)
    .where(
      and(
        eq(orders.user_id, user_id),

        eq(orders.status, "pending"),
      ),
    )
    .orderBy(desc(orders.order_id))
    .limit(1);

  if (orderRows.length === 0) {
    return [];
  }

  const order = orderRows[0];

  // =========================
  // GET ORDER ITEMS
  // =========================

  const items = await db
    .select({
      item_id: menuItems.item_id,

      item_name: menuItems.item_name,

      quantity: orderItems.quantity,

      base_price: menuItems.base_price,

      base_xp: menuItems.base_xp,

      category: menuItems.category,
    })
    .from(orderItems)
    .innerJoin(menuItems, eq(orderItems.item_id, menuItems.item_id))
    .where(eq(orderItems.order_id, order.order_id));

  // =========================
  // CALCULATE TOTAL ITEMS
  // =========================

  const totalQuantity = items.reduce(
    (total, item) => total + Number(item.quantity),

    0,
  );

  return [
    {
      ...order,

      items,

      total_quantity: totalQuantity,
    },
  ];
};

// =====================================================
// GET UNLOCKED ITEMS
// =====================================================

export const getUnlockedItems = async (user_id) => {
  return await db
    .select({
      item_id: menuItems.item_id,

      item_name: menuItems.item_name,

      base_price: menuItems.base_price,

      base_xp: menuItems.base_xp,

      category: menuItems.category,
    })
    .from(userMenu)
    .innerJoin(menuItems, eq(userMenu.item_id, menuItems.item_id))
    .where(eq(userMenu.user_id, user_id));
};

export const createOrder = async ({ user_id, customer_name, items }) => {
  // =========================
  // CREATE MAIN ORDER
  // =========================

  const newOrder = await db
    .insert(orders)
    .values({
      user_id,

      customer_name,

      status: "pending",
    })
    .returning();

  const order = newOrder[0];

  // =========================
  // CREATE ORDER ITEMS
  // =========================

  for (const item of items) {
    await db.insert(orderItems).values({
      order_id: order.order_id,

      item_id: item.item_id,

      quantity: item.quantity,
    });
  }

  return order;
};

export const getOrderById = async (order_id) => {
  const orderRows = await db
    .select({
      order_id: orders.order_id,

      user_id: orders.user_id,

      customer_name: orders.customer_name,

      status: orders.status,
    })
    .from(orders)
    .where(eq(orders.order_id, order_id));

  if (orderRows.length === 0) {
    return [];
  }

  const order = orderRows[0];

  // =========================
  // GET ALL ORDER ITEMS
  // =========================

  const items = await db
    .select({
      item_id: menuItems.item_id,

      item_name: menuItems.item_name,

      quantity: orderItems.quantity,

      base_price: menuItems.base_price,

      base_xp: menuItems.base_xp,

      category: menuItems.category,
    })
    .from(orderItems)
    .innerJoin(menuItems, eq(orderItems.item_id, menuItems.item_id))
    .where(eq(orderItems.order_id, order_id));

  return [
    {
      ...order,

      items,
    },
  ];
};

export const completeOrder = async (order_id, total_price, xp_earned) => {
  const completedOrder = await db
    .update(orders)
    .set({
      total_price,

      xp_earned,

      status: "completed",
    })
    .where(eq(orders.order_id, order_id))
    .returning();

  return completedOrder[0];
};

export const getOrderHistory = async (user_id) => {
  const history = await db
    .select()
    .from(orders)
    .where(
      and(
        eq(orders.user_id, user_id),

        eq(orders.status, "completed"),
      ),
    );

  return history;
};
