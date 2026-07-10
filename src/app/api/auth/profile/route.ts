import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import os from 'os';

const DB_PATH = path.join(os.tmpdir(), 'fitwise_db.json');

function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    const defaultDb = { users: {}, profiles: {} };
    fs.writeFileSync(DB_PATH, JSON.stringify(defaultDb, null, 2));
    return defaultDb;
  }
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch {
    return { users: {}, profiles: {} };
  }
}

function writeDb(db: any) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email') || 'demo@fitwise.ai';
  
  const db = readDb();
  const profile = db.profiles[email] || {
    name: "Ananya",
    age: 24,
    gender: "Female",
    location: "Mumbai",
    height: 162.0,
    weight: 56.0,
    bodyType: "Hourglass",
    favColours: ["Lavender", "Rose Gold"],
    budget: "₹2000-₹5000",
    frequency: "Monthly",
    purposes: ["Daily Wear", "Office"],
    styles: ["Minimal", "Western"],
    shoppingSites: ["Myntra", "Ajio"],
    skinTone: "Wheatish"
  };
  
  return NextResponse.json(profile);
}

export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const email = searchParams.get('email') || 'demo@fitwise.ai';
  const body = await request.json();
  
  const db = readDb();
  db.profiles[email] = {
    ...db.profiles[email],
    ...body
  };
  writeDb(db);
  
  return NextResponse.json({ status: "success", profile: db.profiles[email] });
}
