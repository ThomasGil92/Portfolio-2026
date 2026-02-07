import { NextRequest } from "next/server";
import { adminPasswordSchema } from "@/lib/validations/adminPassword.schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { password } = adminPasswordSchema.parse(body);

    const adminPassword = process.env.ADMIN_PASSWORD;

    if (!adminPassword) {
      return Response.json(
        { error: "Admin password not configured" },
        { status: 500 }
      );
    }

    if (password === adminPassword) {
      return Response.json({ success: true }, { status: 200 });
    }

    return Response.json(
      { error: "Invalid password" },
      { status: 401 }
    );
  } catch (error) {
    if (error instanceof Error) {
      return Response.json(
        { error: error.message },
        { status: 400 }
      );
    }
    return Response.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
