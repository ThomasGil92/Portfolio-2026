import { visitRedisRepository } from "@/src/infra/repositories/visit.redis.repository";

export async function GET() {
  const stats = await visitRedisRepository.getStats();
  return Response.json(stats);
}
