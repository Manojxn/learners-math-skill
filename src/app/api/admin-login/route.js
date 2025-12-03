import { NextResponse } from "next/server";

console.log(
  "ADMIN EMAIL FROM ENV:",
  JSON.stringify(process.env.ADMIN_EMAIL)
);
console.log(
  "ADMIN PASSWORD FROM ENV:",
  JSON.stringify(process.env.ADMIN_PASSWORD)
);


export async function POST(req) {
  const { email, password } = await req.json();

  // Load ENV credentials
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (email === adminEmail && password === adminPassword) {
    return NextResponse.json({ success: true });
  } else {
    return NextResponse.json(
      { success: false, error: "Invalid credentials" },
      { status: 401 }
    );
  }
}
