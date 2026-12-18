import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "paid",
  "failed",
  "canceled",
]);

export const usersTable = pgTable("users", {
  id: uuid().primaryKey().defaultRandom(),
  email: varchar({ length: 255 }).notNull().unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const productsTable = pgTable(
  "products",
  {
    id: uuid().primaryKey().defaultRandom(),
    name: text().notNull(),
    priceInCents: integer("price_in_cents").notNull(),
    stock: integer().notNull(),
  },
  (table) => [check("stock_check", sql`${table.stock} >= 0`)],
);

export const ordersTable = pgTable(
  "orders",
  {
    id: uuid().primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .references(() => usersTable.id)
      .notNull(),
    productId: uuid("product_id")
      .references(() => productsTable.id)
      .notNull(),
    quantity: integer().notNull(),
    totalInCents: integer("total_in_cents").notNull(),
    status: orderStatusEnum().default("pending").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("user_id_idx").on(table.userId),
    index("status_idx").on(table.status),
    index("product_id_idx").on(table.productId),
  ],
);
