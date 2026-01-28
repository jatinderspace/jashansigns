import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema, quoteFormSchema } from "@shared/schema";
import { z } from "zod";
import { sendEmail } from "./email";
import fs from "fs";
import path from "path";

const QUOTES_FILE = path.join(process.cwd(), "data", "quotes.json");
const CONTACTS_FILE = path.join(process.cwd(), "data", "contacts.json");

// Target email for form notifications
// Note: In Resend testing mode, can only send to the account owner's verified email (singhj178@cnc.bc.ca)
// To send to other emails like jatindersingh69101@gmail.com, verify a custom domain at resend.com/domains
// Once domain is verified, update TO_EMAIL secret to your preferred email
const TARGET_EMAIL = process.env.RESEND_VERIFIED_EMAIL || "singhj178@cnc.bc.ca";

function ensureDataDir() {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
}

function saveToFile(filePath: string, data: any) {
  ensureDataDir();
  let existing: any[] = [];
  if (fs.existsSync(filePath)) {
    try {
      existing = JSON.parse(fs.readFileSync(filePath, "utf-8"));
    } catch {
      existing = [];
    }
  }
  existing.push(data);
  fs.writeFileSync(filePath, JSON.stringify(existing, null, 2));
}

function readFromFile(filePath: string): any[] {
  if (fs.existsSync(filePath)) {
    try {
      return JSON.parse(fs.readFileSync(filePath, "utf-8"));
    } catch {
      return [];
    }
  }
  return [];
}

const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT_WINDOW = 60 * 1000;
const RATE_LIMIT_MAX = 5;

function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || req.connection.remoteAddress || "unknown";
  const now = Date.now();
  const record = rateLimitMap.get(ip);

  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    return next();
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return res.status(429).json({ error: "Too many requests. Please try again later." });
  }

  record.count++;
  return next();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/contact", rateLimiter, async (req, res) => {
    try {
      if (req.body.website) {
        return res.status(400).json({ error: "Spam detected" });
      }

      const validatedData = contactFormSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      const fileData = {
        ...submission,
        timestamp: new Date().toISOString(),
        userAgent: req.headers["user-agent"] || "unknown"
      };
      saveToFile(CONTACTS_FILE, fileData);

      const emailContent = `
        <h2>New Contact Form Submission - JASHAN SIGNS</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Name</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.name}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Email</td><td style="padding: 12px; border: 1px solid #e5e5e5;"><a href="mailto:${validatedData.email}">${validatedData.email}</a></td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Phone</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.phone || "Not provided"}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Service Interest</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.service || "Not specified"}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Message</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.message}</td></tr>
        </table>
        <p style="margin-top: 20px; color: #666; font-size: 12px;">Submitted at: ${new Date().toISOString()}</p>
      `;

      const emailSent = await sendEmail(
        TARGET_EMAIL,
        "New Contact Form Submission - JASHAN SIGNS",
        emailContent
      );
      
      res.json({ 
        success: true, 
        id: submission.id,
        emailSent,
        message: emailSent 
          ? "Message sent successfully!" 
          : "We received your request. If you need urgent help call +1 (778) 890-2846"
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Validation failed", details: error.errors });
      } else {
        console.error("Contact submission error:", error);
        res.status(500).json({ error: "Failed to submit contact form" });
      }
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      const fileSubmissions = readFromFile(CONTACTS_FILE);
      res.json([...submissions, ...fileSubmissions.filter((f: any) => !submissions.find(s => s.id === f.id))]);
    } catch (error) {
      console.error("Error fetching contacts:", error);
      res.status(500).json({ error: "Failed to fetch contact submissions" });
    }
  });

  app.post("/api/quotes", rateLimiter, async (req, res) => {
    try {
      if (req.body.website) {
        return res.status(400).json({ error: "Spam detected" });
      }

      const validatedData = quoteFormSchema.parse(req.body);
      const quote = await storage.createQuoteRequest(validatedData);
      
      const fileData = {
        ...quote,
        timestamp: new Date().toISOString(),
        userAgent: req.headers["user-agent"] || "unknown"
      };
      saveToFile(QUOTES_FILE, fileData);

      const emailContent = `
        <h2>New Quote Request - JASHAN SIGNS</h2>
        <table style="border-collapse: collapse; width: 100%; max-width: 600px;">
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Name</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.name}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Email</td><td style="padding: 12px; border: 1px solid #e5e5e5;"><a href="mailto:${validatedData.email}">${validatedData.email}</a></td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Phone</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.phone || "Not provided"}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Service Type</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.serviceType}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Size</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.size}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Quantity</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.quantity}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Timeline</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.timeline}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Estimated Range</td><td style="padding: 12px; border: 1px solid #e5e5e5; color: #dc2626; font-weight: bold;">$${validatedData.estimateMin || 0} - $${validatedData.estimateMax || 0}</td></tr>
          <tr><td style="padding: 12px; border: 1px solid #e5e5e5; background: #f9f9f9; font-weight: bold;">Notes</td><td style="padding: 12px; border: 1px solid #e5e5e5;">${validatedData.notes || "None"}</td></tr>
        </table>
        <p style="margin-top: 20px; color: #666; font-size: 12px;">Submitted at: ${new Date().toISOString()}</p>
      `;

      const emailSent = await sendEmail(
        TARGET_EMAIL,
        "New Quote Request - JASHAN SIGNS",
        emailContent
      );
      
      res.json({ 
        success: true, 
        id: quote.id,
        emailSent,
        message: emailSent 
          ? "Quote request submitted successfully!" 
          : "We received your request. If you need urgent help call +1 (778) 890-2846"
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Validation failed", details: error.errors });
      } else {
        console.error("Quote request error:", error);
        res.status(500).json({ error: "Failed to submit quote request" });
      }
    }
  });

  app.get("/api/quotes", async (req, res) => {
    try {
      const quotes = await storage.getQuoteRequests();
      const fileQuotes = readFromFile(QUOTES_FILE);
      res.json([...quotes, ...fileQuotes.filter((f: any) => !quotes.find(q => q.id === f.id))]);
    } catch (error) {
      console.error("Error fetching quotes:", error);
      res.status(500).json({ error: "Failed to fetch quote requests" });
    }
  });

  app.get("/admin/quotes", (req, res) => {
    const adminPass = process.env.ADMIN_PASS;
    const providedPass = req.query.pass as string;

    if (!adminPass) {
      return res.status(500).send("Admin password not configured. Set ADMIN_PASS environment variable.");
    }

    if (providedPass !== adminPass) {
      return res.status(401).send(`
        <html>
          <head><title>Admin Login - JASHAN SIGNS</title></head>
          <body style="font-family: sans-serif; padding: 40px; max-width: 400px; margin: 0 auto;">
            <h2>Admin Access</h2>
            <form method="GET">
              <input type="password" name="pass" placeholder="Enter admin password" style="padding: 10px; width: 100%; margin-bottom: 10px;">
              <button type="submit" style="padding: 10px 20px; background: #dc2626; color: white; border: none; cursor: pointer;">Login</button>
            </form>
          </body>
        </html>
      `);
    }

    const quotes = readFromFile(QUOTES_FILE);
    const contacts = readFromFile(CONTACTS_FILE);

    res.send(`
      <html>
        <head>
          <title>Admin - Quote Submissions</title>
          <style>
            body { font-family: sans-serif; padding: 20px; max-width: 1200px; margin: 0 auto; }
            h1 { color: #dc2626; }
            table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
            th, td { padding: 10px; border: 1px solid #ddd; text-align: left; }
            th { background: #f5f5f5; }
            .section { margin-bottom: 40px; }
          </style>
        </head>
        <body>
          <h1>JASHAN SIGNS - Admin Dashboard</h1>
          
          <div class="section">
            <h2>Quote Requests (${quotes.length})</h2>
            <table>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Service</th>
                <th>Size</th>
                <th>Qty</th>
                <th>Timeline</th>
                <th>Estimate</th>
                <th>Notes</th>
              </tr>
              ${quotes.reverse().map((q: any) => `
                <tr>
                  <td>${new Date(q.timestamp || q.createdAt).toLocaleString()}</td>
                  <td>${q.name}</td>
                  <td><a href="mailto:${q.email}">${q.email}</a></td>
                  <td><a href="tel:${q.phone}">${q.phone || "-"}</a></td>
                  <td>${q.serviceType}</td>
                  <td>${q.size}</td>
                  <td>${q.quantity}</td>
                  <td>${q.timeline}</td>
                  <td>$${q.estimateMin || 0} - $${q.estimateMax || 0}</td>
                  <td>${q.notes || "-"}</td>
                </tr>
              `).join("")}
            </table>
          </div>

          <div class="section">
            <h2>Contact Submissions (${contacts.length})</h2>
            <table>
              <tr>
                <th>Date</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Service</th>
                <th>Message</th>
              </tr>
              ${contacts.reverse().map((c: any) => `
                <tr>
                  <td>${new Date(c.timestamp || c.createdAt).toLocaleString()}</td>
                  <td>${c.name}</td>
                  <td><a href="mailto:${c.email}">${c.email}</a></td>
                  <td><a href="tel:${c.phone}">${c.phone || "-"}</a></td>
                  <td>${c.service || "-"}</td>
                  <td>${c.message}</td>
                </tr>
              `).join("")}
            </table>
          </div>
        </body>
      </html>
    `);
  });

  return httpServer;
}
