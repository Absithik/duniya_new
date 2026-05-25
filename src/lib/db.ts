import fs from "fs";
import path from "path";
import mongoose from "mongoose";
import { Inquiry } from "@/types";

const MONGODB_URI = process.env.MONGODB_URI;

// Define Mongoose Schema for cases where MongoDB is active
const InquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    whatsappNumber: { type: String, required: true },
    learningGoal: { type: String, required: true },
    programInterest: { type: String, required: true },
    currentLevel: { type: String, required: true },
    status: { type: String, enum: ["New", "Contacted", "Enrolled"], default: "New" },
  },
  { timestamps: true }
);

// Prevent re-compilation of models
const InquiryModel = mongoose.models.Inquiry || mongoose.model("Inquiry", InquirySchema);

// JSON Fallback database path
const JSON_DB_DIR = path.join(process.cwd(), "src", "data");
const JSON_DB_PATH = path.join(JSON_DB_DIR, "inquiries.json");

// Helper to ensure JSON directory and file exist
function ensureJsonDb() {
  if (!fs.existsSync(JSON_DB_DIR)) {
    fs.mkdirSync(JSON_DB_DIR, { recursive: true });
  }
  if (!fs.existsSync(JSON_DB_PATH)) {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify([], null, 2), "utf8");
  }
}

// Check if MongoDB is configured and try to connect
let isMongoConnected = false;

async function connectMongo(): Promise<boolean> {
  if (!MONGODB_URI) {
    return false;
  }
  if (isMongoConnected && mongoose.connection.readyState === 1) {
    return true;
  }
  try {
    // Avoid multiple connections in dev mode
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 2000,
    });
    isMongoConnected = true;
    console.log("Successfully connected to MongoDB");
    return true;
  } catch (error) {
    console.warn("MongoDB connection failed, falling back to JSON storage:", error);
    isMongoConnected = false;
    return false;
  }
}

// Unified repository operations
export async function saveInquiry(inquiryData: Omit<Inquiry, "id" | "_id" | "status" | "createdAt">): Promise<Inquiry> {
  const useMongo = await connectMongo();

  if (useMongo) {
    try {
      const doc = await InquiryModel.create({
        ...inquiryData,
        status: "New",
      });
      return {
        id: doc._id.toString(),
        _id: doc._id.toString(),
        name: doc.name,
        whatsappNumber: doc.whatsappNumber,
        learningGoal: doc.learningGoal,
        programInterest: doc.programInterest,
        currentLevel: doc.currentLevel,
        status: doc.status as "New" | "Contacted" | "Enrolled",
        createdAt: doc.createdAt.toISOString(),
      };
    } catch (err) {
      console.error("Mongoose save failed, attempting JSON backup:", err);
    }
  }

  // Local JSON Database Fallback
  ensureJsonDb();
  const fileData = fs.readFileSync(JSON_DB_PATH, "utf8");
  const inquiries: Inquiry[] = JSON.parse(fileData);

  const newInquiry: Inquiry = {
    id: Math.random().toString(36).substring(2, 9),
    _id: Math.random().toString(36).substring(2, 9),
    ...inquiryData,
    status: "New",
    createdAt: new Date().toISOString(),
  };

  inquiries.push(newInquiry);
  fs.writeFileSync(JSON_DB_PATH, JSON.stringify(inquiries, null, 2), "utf8");
  return newInquiry;
}

export async function getInquiries(): Promise<Inquiry[]> {
  const useMongo = await connectMongo();

  if (useMongo) {
    try {
      const docs = await InquiryModel.find().sort({ createdAt: -1 });
      return docs.map((doc) => ({
        id: doc._id.toString(),
        _id: doc._id.toString(),
        name: doc.name,
        whatsappNumber: doc.whatsappNumber,
        learningGoal: doc.learningGoal,
        programInterest: doc.programInterest,
        currentLevel: doc.currentLevel,
        status: doc.status as "New" | "Contacted" | "Enrolled",
        createdAt: doc.createdAt.toISOString(),
      }));
    } catch (err) {
      console.error("Mongoose fetch failed, reading from JSON instead:", err);
    }
  }

  // Local JSON Database Fallback
  ensureJsonDb();
  const fileData = fs.readFileSync(JSON_DB_PATH, "utf8");
  const inquiries: Inquiry[] = JSON.parse(fileData);
  // Sort descending by date
  return inquiries.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function updateInquiryStatus(id: string, status: "New" | "Contacted" | "Enrolled"): Promise<boolean> {
  const useMongo = await connectMongo();

  if (useMongo) {
    try {
      const res = await InquiryModel.updateOne({ _id: id }, { $set: { status } });
      if (res.modifiedCount > 0) return true;
    } catch (err) {
      console.error("Mongoose update failed, updating JSON instead:", err);
    }
  }

  // Local JSON Database Fallback
  ensureJsonDb();
  const fileData = fs.readFileSync(JSON_DB_PATH, "utf8");
  const inquiries: Inquiry[] = JSON.parse(fileData);
  const index = inquiries.findIndex((inq) => inq.id === id || inq._id === id);

  if (index !== -1) {
    inquiries[index].status = status;
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(inquiries, null, 2), "utf8");
    return true;
  }
  return false;
}

export async function deleteInquiry(id: string): Promise<boolean> {
  const useMongo = await connectMongo();

  if (useMongo) {
    try {
      const res = await InquiryModel.deleteOne({ _id: id });
      if (res.deletedCount > 0) return true;
    } catch (err) {
      console.error("Mongoose delete failed, deleting from JSON instead:", err);
    }
  }

  // Local JSON Database Fallback
  ensureJsonDb();
  const fileData = fs.readFileSync(JSON_DB_PATH, "utf8");
  const inquiries: Inquiry[] = JSON.parse(fileData);
  const filtered = inquiries.filter((inq) => inq.id !== id && inq._id !== id);

  if (filtered.length !== inquiries.length) {
    fs.writeFileSync(JSON_DB_PATH, JSON.stringify(filtered, null, 2), "utf8");
    return true;
  }
  return false;
}
