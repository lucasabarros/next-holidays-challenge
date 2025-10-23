import { NextResponse } from "next/server";
import { z } from "zod";

const HolidaySchema = z.object({
  date: z.string(),
  name: z.string(),
  type: z.string(),
});
const HolidaysSchema = z.array(HolidaySchema);
const CACHE_SECONDS = 3600;

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const year = searchParams.get("year") ?? "2025";
    const res = await fetch(
      `https://brasilapi.com.br/api/feriados/v1/${year}`,
      { next: { revalidate: CACHE_SECONDS } }
    );
    if (!res.ok) {
      return NextResponse.json(
        {
          error: { code: res.status, message: "Upstream error from BrasilAPI" },
          data: null,
        },
        {
          status: 502,
          headers: {
            "Cache-Control": `s-maxage=60, stale-while-revalidate=60`,
          },
        }
      );
    }
    const json = await res.json();
    const parse = HolidaysSchema.safeParse(json);
    if (!parse.success) {
      return NextResponse.json(
        { error: { code: 500, message: "Invalid payload shape" }, data: null },
        {
          status: 500,
          headers: {
            "Cache-Control": `s-maxage=60, stale-while-revalidate=60`,
          },
        }
      );
    }
    return NextResponse.json(
      { error: null, data: parse.data },
      {
        status: 200,
        headers: {
          "Cache-Control": `s-maxage=${CACHE_SECONDS}, stale-while-revalidate=60`,
        },
      }
    );
  } catch (err) {
    console.error("[/api/holidays] unhandled error:", err);
    return NextResponse.json(
      { error: { code: 500, message: "Internal error" }, data: null },
      {
        status: 500,
        headers: { "Cache-Control": `s-maxage=60, stale-while-revalidate=60` },
      }
    );
  }
}
