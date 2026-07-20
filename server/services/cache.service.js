const store = new Map();

const isExpired = (entry) => Date.now() > entry.expiresAt;

export const cacheGet = (key) => {
  const entry = store.get(key);
  if (!entry) return null;
  if (isExpired(entry)) {
    store.delete(key);
    return null;
  }
  return entry.value;
};

export const cacheSet = (key, value, ttlSeconds = 600) => {
  store.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });
};

export const cacheDel = (key) => store.delete(key);

export const cacheClear = () => store.clear();

export default { cacheGet, cacheSet, cacheDel, cacheClear };