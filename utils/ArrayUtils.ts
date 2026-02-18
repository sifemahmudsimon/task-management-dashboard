/**
 * Array utilities
 * Common operations for arrays
 */
export const ArrayUtils = {
    /**
     * Remove duplicates from an array
     * @param {any[]} arr
     * @returns {any[]}
     * @example
     * ArrayUtils.unique([1,2,2,3]) // [1,2,3]
     */
    unique: (arr: any[]) => Array.from(new Set(arr)),

    /**
     * Flatten a nested array
     * @param {any[]} arr
     * @returns {any[]}
     * @example
     * ArrayUtils.flatten([1,[2,3],[4,[5]]]) // [1,2,3,4,[5]]
     */
    flatten: (arr: any[]) => arr.flat(),

    /**
     * Chunk an array into smaller arrays
     * @param {any[]} arr
     * @param {number} size
     * @returns {any[][]}
     * @example
     * ArrayUtils.chunk([1,2,3,4,5], 2) // [[1,2],[3,4],[5]]
     */
    chunk: (arr: any[], size: number) =>
        arr.reduce((acc: any[][], _, i) => (i % size === 0 ? acc.push(arr.slice(i, i + size)) : acc, acc), []),

    /**
     * Shuffle an array
     * @param {any[]} arr
     * @returns {any[]}
     * @example
     * ArrayUtils.shuffle([1,2,3]) // [2,1,3] (random)
     */
    shuffle: (arr: any[]) => arr.sort(() => Math.random() - 0.5),
};
