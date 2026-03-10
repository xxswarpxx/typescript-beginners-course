/**
 * Cache Decorators
 * Provides method result caching functionality
 */

interface CacheEntry<T> {
    value: T;
    timestamp: number;
    hits: number;
}

interface CacheOptions {
    ttl?: number;           // Time to live in milliseconds
    maxSize?: number;        // Maximum number of entries
    keyGenerator?: (...args: any[]) => string;
}

/**
 * Caches method results
 */
export function cache(options: CacheOptions = {}) {
    const cache = new Map<string, CacheEntry<any>>();
    const {
        ttl = 60000,         // Default 1 minute
        maxSize = 100,
        keyGenerator = JSON.stringify
    } = options;

    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const key = keyGenerator(args);
            const now = Date.now();

            // Check cache
            if (cache.has(key)) {
                const entry = cache.get(key)!;
                
                if (now - entry.timestamp < ttl) {
                    entry.hits++;
                    console.log(`[CACHE] Hit for ${propertyKey} (hits: ${entry.hits})`);
                    return entry.value;
                } else {
                    // TTL expired
                    cache.delete(key);
                    console.log(`[CACHE] Expired for ${propertyKey}`);
                }
            }

            // Cache miss - compute result
            console.log(`[CACHE] Miss for ${propertyKey}`);
            const result = originalMethod.apply(this, args);

            // Handle promises
            if (result instanceof Promise) {
                return result.then(resolvedValue => {
                    // Store in cache
                    cache.set(key, {
                        value: resolvedValue,
                        timestamp: now,
                        hits: 0
                    });

                    // Enforce max size (LRU)
                    if (cache.size > maxSize) {
                        const oldestKey = Array.from(cache.entries())
                            .sort(([, a], [, b]) => a.timestamp - b.timestamp)[0][0];
                        cache.delete(oldestKey);
                        console.log(`[CACHE] Removed oldest entry: ${oldestKey}`);
                    }

                    return resolvedValue;
                });
            }

            // Store sync result
            cache.set(key, {
                value: result,
                timestamp: now,
                hits: 0
            });

            return result;
        };

        // Add cache management methods
        Object.assign(descriptor.value, {
            clearCache: () => {
                cache.clear();
                console.log(`[CACHE] Cleared for ${propertyKey}`);
            },
            getCacheStats: () => ({
                size: cache.size,
                maxSize,
                ttl,
                entries: Array.from(cache.entries()).map(([key, entry]) => ({
                    key,
                    hits: entry.hits,
                    age: Date.now() - entry.timestamp
                }))
            })
        });

        return descriptor;
    };
}

/**
 * Memoizes a function (caches based on arguments)
 */
export function memoize() {
    const cache = new Map<string, any>();

    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const key = JSON.stringify(args);

            if (cache.has(key)) {
                console.log(`[MEMOIZE] Hit for ${propertyKey}`);
                return cache.get(key);
            }

            console.log(`[MEMOIZE] Miss for ${propertyKey}`);
            const result = originalMethod.apply(this, args);
            cache.set(key, result);
            return result;
        };

        return descriptor;
    };
}

/**
 * Caches with LRU (Least Recently Used) eviction
 */
export function lruCache(maxSize: number = 100) {
    const cache = new Map<string, any>();
    const accessOrder: string[] = [];

    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const key = JSON.stringify(args);

            if (cache.has(key)) {
                // Move to end (most recently used)
                const index = accessOrder.indexOf(key);
                if (index > -1) {
                    accessOrder.splice(index, 1);
                }
                accessOrder.push(key);

                console.log(`[LRU] Hit for ${propertyKey}`);
                return cache.get(key);
            }

            console.log(`[LRU] Miss for ${propertyKey}`);
            const result = originalMethod.apply(this, args);

            cache.set(key, result);
            accessOrder.push(key);

            // Evict least recently used
            if (cache.size > maxSize) {
                const lruKey = accessOrder.shift()!;
                cache.delete(lruKey);
                console.log(`[LRU] Evicted ${lruKey}`);
            }

            return result;
        };

        return descriptor;
    };
}

/**
 * Prevents caching of error results
 */
export function cacheSuccess(ttl?: number) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;
        const cache = new Map<string, { value: any; timestamp: number }>();

        descriptor.value = async function(...args: any[]) {
            const key = JSON.stringify(args);
            const now = Date.now();

            // Check cache
            if (cache.has(key)) {
                const entry = cache.get(key)!;
                if (!ttl || now - entry.timestamp < ttl) {
                    console.log(`[CACHE] Hit for ${propertyKey}`);
                    return entry.value;
                }
                cache.delete(key);
            }

            try {
                const result = await originalMethod.apply(this, args);
                
                // Only cache successful results
                cache.set(key, {
                    value: result,
                    timestamp: now
                });

                return result;
            } catch (error) {
                // Don't cache errors
                throw error;
            }
        };

        return descriptor;
    };
}