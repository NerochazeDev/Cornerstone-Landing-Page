import { db } from "./db";
import { contactRequests, type ContactRequest, type InsertContactRequest } from "@shared/schema";

export interface IStorage {
  createContactRequest(request: InsertContactRequest): Promise<ContactRequest>;
}

export class DatabaseStorage implements IStorage {
  async createContactRequest(request: InsertContactRequest): Promise<ContactRequest> {
    const [inserted] = await db.insert(contactRequests).values(request).returning();
    return inserted;
  }
}

export const storage = new DatabaseStorage();
