import { cacheGet, cacheSet } from "../services/cache.service.js";

// Caches successful JSON responses per full URL (including query string).
// Usage: router.get("/current", cacheMiddleware(600), controller)
export const cacheMiddleware = (ttlSeconds = 600) => (req, res, next) => {
  const key = req.originalUrl;
  const cached = cacheGet(key);

  if (cached) {
    return res.status(200).json({ ...cached, cached: true });
  }

  const originalJson = res.json.bind(res);
  res.json = (body) => {
    if (res.statusCode === 200 && body?.success) {
      cacheSet(key, body, ttlSeconds);
    }
    return originalJson(body);
  };

  next();
};

export default cacheMiddleware;