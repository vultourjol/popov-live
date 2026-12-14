import { NextResponse } from "next/server";
import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";

export const dynamic = "force-dynamic";

const SUBJECTS = ["Кино", "Реклама", "Клип", "Продюсирование", "Другое"];

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный запрос" }, { status: 400 });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const subjectRaw = String(body.subject ?? "").trim();
  const message = String(body.message ?? "").trim();
  const subject = SUBJECTS.includes(subjectRaw) ? subjectRaw : "Другое";

  const errors: Record<string, string> = {};
  if (name.length < 2 || name.length > 100) errors.name = "Укажите имя";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200)
    errors.email = "Укажите корректный email";
  if (message.length < 10 || message.length > 5000)
    errors.message = "Сообщение должно быть от 10 символов";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 422 });
  }

  try {
    await getDb().insert(contactMessages).values({ name, email, subject, message });
  } catch (e) {
    console.error("contact insert failed", e);
    return NextResponse.json({ error: "Не удалось отправить сообщение" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
