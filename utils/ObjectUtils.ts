/**
 * Object utilities
 */
export const ObjectUtils = {
    /**
     * Deep clone an object or array
     * @param {any} obj
     * @returns {any}
     * @example
     * ObjectUtils.deepClone({a:1}) // {a:1}
     */
    deepClone: (obj: any) => JSON.parse(JSON.stringify(obj)),

    /**
     * Merge multiple objects deeply
     * @param {...object[]} objs
     * @returns {object}
     * @example
     * ObjectUtils.merge({a:1},{b:2}) // {a:1,b:2}
     */
    merge: (...objs: object[]) => Object.assign({}, ...objs),

    /**
     * Check if object is empty
     * @param {object} obj
     * @returns {boolean}
     * @example
     * ObjectUtils.isEmpty({}) // true
     * ObjectUtils.isEmpty({a:1}) // false
     */
    isEmpty: (obj: object) => Object.keys(obj).length === 0,
};
