"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogAddition = LogAddition;
function LogAddition(target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[LOG] Adding item:`, args[0]);
        return originalMethod.apply(this, args);
    };
    return descriptor;
}
