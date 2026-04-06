import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const [rows] = await db.query("SELECT * FROM notes ORDER BY createdAt DESC");
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const { title, content } = await req.json();
  await db.query("INSERT INTO notes (title, content) VALUES (?, ?)", [
    title,
    content,
  ]);
  return NextResponse.json({ success: true });
}

export async function PUT(req: Request) {
  const { id, title, content } = await req.json();
  await db.query("UPDATE notes SET title = ?, content = ? WHERE id = ?", [
    title,
    content,
    id,
  ]);
  return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await db.query("DELETE FROM notes WHERE id = ?", [id]);
  return NextResponse.json({ success: true });
}
