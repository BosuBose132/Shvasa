const cache = new Map();

const getCache = (key) => {
  const entry = cache.get(key);

  if (!entry) {
    return null;
  }

  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }

  return entry.value;
};

const setCache = (key, value, ttlMs = 60 * 1000) => {
  cache.set(key, {
    value,
    expiresAt: Date.now() + ttlMs
  });
};

const invalidateByPrefix = (prefix) => {
  for (const key of cache.keys()) {
    if (key.startsWith(prefix)) {
      cache.delete(key);
    }
  }
};

module.exports = {
  getCache,
  invalidateByPrefix,
  setCache
};

