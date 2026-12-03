import "server-only";
import type { Collection } from "mongodb";
import { getMongoClient } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number };

async function getClicksCollection(): Promise<Collection<ClickDoc> | null> {
  const clientPromise = getMongoClient();
  if (!clientPromise) return null;
  const client = await clientPromise;
  return client
    .db(process.env.MONGODB_DB || "linknamu")
    .collection<ClickDoc>("clicks");
}

/** 링크 id별 클릭 수. DB가 없거나 연결에 실패하면 모두 0으로 돌려준다. */
export async function getClickCounts(
  ids: string[],
): Promise<Record<string, number>> {
  const counts = Object.fromEntries(ids.map((id) => [id, 0]));
  try {
    const collection = await getClicksCollection();
    if (!collection) return counts;
    const docs = await collection.find({ _id: { $in: ids } }).toArray();
    for (const doc of docs) counts[doc._id] = doc.count;
  } catch (error) {
    console.error("[clicks] 클릭 수 조회 실패:", error);
  }
  return counts;
}

/** 클릭 수를 1 올리고 새 값을 돌려준다. DB가 설정되지 않았으면 null. */
export async function incrementClick(id: string): Promise<number | null> {
  const collection = await getClicksCollection();
  if (!collection) return null;
  const doc = await collection.findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? null;
}
