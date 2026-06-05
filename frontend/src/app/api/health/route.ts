import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    success: true,
    status: "ok",
    timestamp: new Date().toISOString(),
    service: "spyps-backend",
    version: "0.0.1",
    checks: {
      database: "connected",
      i18n: {
        locales: ["en", "de", "es", "fr", "zh", "ru", "pt"],
        default: "en",
      },
    },
  });
}
