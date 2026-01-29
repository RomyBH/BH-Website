import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Contact form submission endpoint
  app.post("/api/contact", async (req, res) => {
    try {
      const { firstName, lastName, email, phone, topic, message } = req.body;

      // Validate required fields
      if (!firstName || !lastName || !email || !topic || !message) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      // Validate email format
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format" });
      }

      // Log the contact submission (in production, this would send an email or store in database)
      console.log("Contact form submission received:", {
        firstName,
        lastName,
        email,
        phone: phone || "Not provided",
        topic,
        message,
        submittedAt: new Date().toISOString(),
      });

      // Return success
      res.json({ success: true, message: "Contact form submitted successfully" });
    } catch (error) {
      console.error("Error processing contact form:", error);
      res.status(500).json({ error: "Failed to process contact form" });
    }
  });

  return httpServer;
}
