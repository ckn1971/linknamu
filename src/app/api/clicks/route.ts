import { NextResponse } from "next/server";
import { linkIds } from "@/data/profile";
import { incrementClick } from "@/lib/clicks";

export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청 본문" }, { status: 400 });
  }

  // 등록된 링크만 집계해서 임의의 키가 DB에 쌓이지 않게 한다.
  if (typeof id !== "string" || !linkIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  try {
    const count = await incrementClick(id);
    if (count === null) {
      return NextResponse.json(
        { error: "클릭 수 집계가 설정되지 않음 (MONGODB_URI 없음)" },
        { status: 503 },
      );
    }
    return NextResponse.json({ id, count });
  } catch (error) {
    console.error("[clicks] 클릭 수 저장 실패:", error);
    return NextResponse.json({ error: "클릭 수 저장 실패" }, { status: 500 });
  }
}
