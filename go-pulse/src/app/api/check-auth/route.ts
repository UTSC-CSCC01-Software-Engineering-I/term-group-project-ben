import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET!;

export async function GET(req: Request) {
  const token = req.headers.get("cookie")?.split("token=")[1]?.split(";")[0];

  console.log('api: 1');

  if (!token) {
    console.log('api: no token');
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  try {
    console.log('api: try verify');
    jwt.verify(token, SECRET);
    return NextResponse.json({ authenticated: true }, { status: 200 });
  } catch {
    console.log('api: fail verify');
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
}
