import { pgTable, text, serial, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const inspections = pgTable("inspections", {
  id: serial("id").primaryKey(),
  // Header
  supplier: text("supplier").notNull(),
  invoiceNumber: text("invoice_number").notNull(),
  invoiceDate: text("invoice_date").notNull(),
  orderNumber: text("order_number").notNull(),
  deliveryDate: text("delivery_date").notNull(),
  
  // Materials List
  items: jsonb("items").$type<{
    description: string;
    quantity: number;
    batch: string;
  }[]>().notNull(),

  // Checklist (Sim/Não)
  checkQuantity: boolean("check_quantity").notNull(),
  checkDeadline: boolean("check_deadline").notNull(),
  checkQuality: boolean("check_quality").notNull(),
  checkPrice: boolean("check_price").notNull(),
  checkTax: boolean("check_tax").notNull(),
  checkVisual: boolean("check_visual").notNull(),
  checkDimensional: boolean("check_dimensional").notNull(),
  checkValidity: boolean("check_validity").notNull(),

  // Signatures
  receiverName: text("receiver_name").notNull(),
  qualityInspectorName: text("quality_inspector_name").notNull(),

  // Final Result
  finalResult: text("final_result").notNull(), // 'approved', 'concession', 'rejected'

  // Supplier Evaluation
  ratingQuality: text("rating_quality"), // A, B, C
  ratingDelivery: text("rating_delivery"),
  ratingQuantity: text("rating_quantity"),
  ratingDocs: text("rating_docs"),
});

export const insertInspectionSchema = createInsertSchema(inspections).omit({ id: true });

export type Inspection = typeof inspections.$inferSelect;
export type InsertInspection = z.infer<typeof insertInspectionSchema>;
