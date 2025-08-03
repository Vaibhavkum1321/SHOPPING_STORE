import {
  users,
  items,
  carts,
  orders,
  orderItems,
  type User,
  type InsertUser,
  type Item,
  type InsertItem,
  type Cart,
  type InsertCart,
  type CartWithItem,
  type Order,
  type InsertOrder,
  type OrderWithItems,
  type InsertOrderItem,
} from "@shared/schema";
import { db } from "./db";
import { eq, and } from "drizzle-orm";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Item operations
  getAllItems(): Promise<Item[]>;
  getItem(id: number): Promise<Item | undefined>;
  createItem(item: InsertItem): Promise<Item>;

  // Cart operations
  getCartByUser(userId: string): Promise<CartWithItem[]>;
  addToCart(cart: InsertCart): Promise<Cart>;
  removeFromCart(userId: string, itemId: number): Promise<void>;
  clearCart(userId: string): Promise<void>;

  // Order operations
  createOrder(order: InsertOrder): Promise<Order>;
  addOrderItem(orderItem: InsertOrderItem): Promise<void>;
  getOrdersByUser(userId: string): Promise<OrderWithItems[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  // Item operations
  async getAllItems(): Promise<Item[]> {
    return await db.select().from(items);
  }

  async getItem(id: number): Promise<Item | undefined> {
    const [item] = await db.select().from(items).where(eq(items.id, id));
    return item;
  }

  async createItem(itemData: InsertItem): Promise<Item> {
    const [newItem] = await db.insert(items).values(itemData).returning();
    return newItem;
  }

  // Cart operations
  async getCartByUser(userId: string): Promise<CartWithItem[]> {
    return await db
      .select({
        id: carts.id,
        userId: carts.userId,
        itemId: carts.itemId,
        quantity: carts.quantity,
        createdAt: carts.createdAt,
        item: items,
      })
      .from(carts)
      .innerJoin(items, eq(carts.itemId, items.id))
      .where(eq(carts.userId, userId));
  }

  async addToCart(cartData: InsertCart): Promise<Cart> {
    // Check if item already exists in cart
    const [existingCart] = await db
      .select()
      .from(carts)
      .where(and(eq(carts.userId, cartData.userId), eq(carts.itemId, cartData.itemId)));

    if (existingCart) {
      // Update quantity
      const [updatedCart] = await db
        .update(carts)
        .set({ quantity: existingCart.quantity + (cartData.quantity || 1) })
        .where(eq(carts.id, existingCart.id))
        .returning();
      return updatedCart;
    } else {
      // Insert new cart item
      const [newCart] = await db.insert(carts).values(cartData).returning();
      return newCart;
    }
  }

  async removeFromCart(userId: string, itemId: number): Promise<void> {
    await db
      .delete(carts)
      .where(and(eq(carts.userId, userId), eq(carts.itemId, itemId)));
  }

  async clearCart(userId: string): Promise<void> {
    await db.delete(carts).where(eq(carts.userId, userId));
  }

  // Order operations
  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async addOrderItem(orderItemData: InsertOrderItem): Promise<void> {
    await db.insert(orderItems).values(orderItemData);
  }

  async getOrdersByUser(userId: string): Promise<OrderWithItems[]> {
    const userOrders = await db
      .select()
      .from(orders)
      .where(eq(orders.userId, userId));

    const ordersWithItems = [];
    for (const order of userOrders) {
      const orderItemsData = await db
        .select({
          id: orderItems.id,
          orderId: orderItems.orderId,
          itemId: orderItems.itemId,
          quantity: orderItems.quantity,
          price: orderItems.price,
          item: items,
        })
        .from(orderItems)
        .innerJoin(items, eq(orderItems.itemId, items.id))
        .where(eq(orderItems.orderId, order.id));

      ordersWithItems.push({
        ...order,
        orderItems: orderItemsData,
      });
    }

    return ordersWithItems;
  }
}

export const storage = new DatabaseStorage();
