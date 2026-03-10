/**
 * Authorization Decorators
 * Provides role-based access control
 */

import { UserRole, Permission } from '../types/enums';
import { AuthorizationError } from '../errors/custom-errors';

/**
 * Authorize based on user roles
 */
export function authorize(...roles: UserRole[]) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const currentUser = this.currentUser;
            
            if (!currentUser) {
                throw new AuthorizationError('No user authenticated');
            }

            if (!roles.includes(currentUser.role)) {
                throw new AuthorizationError(
                    `User role '${currentUser.role}' not authorized. Required: ${roles.join(' or ')}`
                );
            }

            return originalMethod.apply(this, args);
        };

        return descriptor;
    };
}

/**
 * Authorize based on permissions
 */
export function requirePermission(permission: Permission) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const currentUser = this.currentUser;
            
            if (!currentUser) {
                throw new AuthorizationError('No user authenticated');
            }

            if (!currentUser.hasPermission(permission)) {
                throw new AuthorizationError(
                    `User '${currentUser.username}' does not have permission: ${permission}`
                );
            }

            return originalMethod.apply(this, args);
        };

        return descriptor;
    };
}

/**
 * Authorize resource ownership
 */
export function requireOwnership(resourceIdArgIndex: number = 0) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const currentUser = this.currentUser;
            
            if (!currentUser) {
                throw new AuthorizationError('No user authenticated');
            }

            // Admin can access any resource
            if (currentUser.role === UserRole.Admin) {
                return originalMethod.apply(this, args);
            }

            const resourceId = args[resourceIdArgIndex];
            const resource = this.taskManager?.getTask?.(resourceId) || 
                           this.taskManager?.getProject?.(resourceId) ||
                           this.taskManager?.getUser?.(resourceId);

            if (!resource) {
                throw new AuthorizationError('Resource not found');
            }

            // Check if user owns the resource
            const isOwner = resource.owner?.id === currentUser.id ||
                           resource.assignedTo?.id === currentUser.id ||
                           resource.id === currentUser.id;

            if (!isOwner) {
                throw new AuthorizationError('You do not own this resource');
            }

            return originalMethod.apply(this, args);
        };

        return descriptor;
    };
}

/**
 * Authorize based on custom condition
 */
export function authorizeWhen(conditionFn: (user: any, ...args: any[]) => boolean) {
    return function(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
        const originalMethod = descriptor.value;

        descriptor.value = function(...args: any[]) {
            const currentUser = this.currentUser;
            
            if (!currentUser) {
                throw new AuthorizationError('No user authenticated');
            }

            if (!conditionFn(currentUser, ...args)) {
                throw new AuthorizationError('Authorization condition not met');
            }

            return originalMethod.apply(this, args);
        };

        return descriptor;
    };
}

/**
 * Public access (no authorization required)
 */
export function publicAccess(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
    // No-op decorator, just for documentation
    return descriptor;
}