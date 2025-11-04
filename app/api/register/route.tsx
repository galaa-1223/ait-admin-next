import { db } from "@/config/db";
import { users } from "@/db/schema";
import { hash } from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return new Response(
        JSON.stringify({ error: "Бүх талбарыг бөглөнө үү." }),
        { status: 400 }
      );
    }

    const hashed = await hash(password, 10);

    await db.insert(users).values({
      name,
      email,
      password: hashed,
    });

    return new Response(
      JSON.stringify({ success: true, message: "Бүртгэл амжилттай." }),
      { status: 201 }
    );
  } catch (error: any) {
    console.error("DB Insert Error:", error);
    return new Response(
      JSON.stringify({
        success: false,
        message: "Серверийн алдаа гарлаа.",
        error: error.message,
      }),
      { status: 500 }
    );
  }
}
