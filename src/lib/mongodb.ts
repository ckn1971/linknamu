import { MongoClient } from "mongodb";

// 개발 서버의 핫 리로드마다 연결이 새로 생기지 않도록 전역에 캐시한다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

/** MONGODB_URI가 없으면 null을 돌려준다. 이때 클릭 수 집계는 꺼진 상태로 동작한다. */
export function getMongoClient(): Promise<MongoClient> | null {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
    globalForMongo._mongoClientPromise = client.connect().catch((error) => {
      // 실패한 연결을 캐시에 남기지 않아야 다음 요청에서 다시 시도한다.
      globalForMongo._mongoClientPromise = undefined;
      throw error;
    });
  }
  return globalForMongo._mongoClientPromise;
}
