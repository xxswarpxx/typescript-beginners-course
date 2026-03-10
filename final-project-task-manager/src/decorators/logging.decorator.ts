/**
 * Logging Decorators
 * Provides method call logging functionality
 */

import * as chalk from 'chalk';
import { Logger } from '../utils/logger';

const logger = Logger.getInstance();

/**
 * Logs method entry, exit, arguments, and return value
 */
export function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;

    descriptor.value = function(...args: any[]) {
        const className = target.constructor.name;
        const methodName = propertyKey;

        logger.debug(`📥 Entering ${className}.${methodName}`, { args });

        const start = performance.now();
        const result = originalMethod.apply(this, args);
        const end = performance.now();

        if (result instanceof Promise) {
            return result.then(resolvedValue => {
                logger.debug(`📤 Exiting ${className}.${methodName}`, {
                    result: resolvedValue,
                    duration: `${(end - start).toFixed(2)}ms`
                });
                return resolvedValue;
            }).catch(error => {
                logger.error(`❌ Error in ${className}.${methodName}`, { error });
                throw error;
            });
        } else {
            logger.debug(`📤 Exiting ${className}.${methodName}`, {
                result,
                duration: `${(end - start).toFixed(2)}ms`
            });
            return result;
        }
    };

    return descriptor;
}

/**
 * Logs method execution time (only logs if exceeds threshold)
 */
export function logPerformance(threshold: number = 100) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const start = performance.now();
            const result = originalMethod.apply(this, args);
            const end = performance.now();
            const duration = end - start;

            if (duration > threshold) {
                logger.warn(`⚠️ Slow method ${target.constructor.name}.${propertyKey} took ${duration.toFixed(2)}ms`);
            }

            return result;
        };

        return descriptor;
    };
}

/**
 * Logs method calls with custom message
 */
export function logWithMessage(message: string) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            logger.info(message, { method: propertyKey, args });
            return originalMethod.apply(this, args);
        };

        return descriptor;
    };
}

/**
 * Tracks method call count and execution time
 */
export function trackMetrics(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    const originalMethod = descriptor.value;
    const metrics = {
        calls: 0,
        totalTime: 0,
        maxTime: 0,
        minTime: Infinity,
        errors: 0
    };

    descriptor.value = function(...args: any[]) {
        const start = performance.now();
        
        try {
            const result = originalMethod.apply(this, args);
            
            const end = performance.now();
            const duration = end - start;
            
            metrics.calls++;
            metrics.totalTime += duration;
            metrics.maxTime = Math.max(metrics.maxTime, duration);
            metrics.minTime = Math.min(metrics.minTime, duration);

            if (result instanceof Promise) {
                return result.catch(error => {
                    metrics.errors++;
                    throw error;
                });
            }

            return result;
        } catch (error) {
            metrics.errors++;
            throw error;
        }
    };

    // Attach metrics getter
    Object.defineProperty(target, `${propertyKey}Metrics`, {
        get: () => ({
            ...metrics,
            averageTime: metrics.calls > 0 ? metrics.totalTime / metrics.calls : 0
        }),
        enumerable: true
    });

    return descriptor;
}