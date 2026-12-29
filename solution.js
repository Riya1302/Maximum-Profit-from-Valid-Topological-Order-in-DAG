/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
    const pred = new Int32Array(n); // nodes that must come before i
    const succ = new Int32Array(n); // nodes that must come after i
    for (const [u, v] of edges) {
        pred[v] |= 1 << u;
        succ[u] |= 1 << v;
    }

    // Sort by score, so a lower index never has a higher score.
    // Ties: fewer predecessors first, then more successors first.
    const bits = (x) => {
        let c = 0;
        for (; x; x &= x - 1) c++;
        return c;
    };
    const order = Array.from({ length: n }, (_, i) => i).sort((a, b) =>
        score[a] - score[b] ||
        bits(pred[a]) - bits(pred[b]) ||
        bits(succ[b]) - bits(succ[a])
    );

    // need[v]: real prerequisites + smaller-score nodes that can always go first.
    const need = pred.slice();
    for (let i = 0; i < n; i++) {
        const a = order[i];
        for (let j = i + 1; j < n; j++) {
            const b = order[j];
            if ((pred[a] & ~pred[b]) === 0 && (succ[b] & ~succ[a]) === 0) {
                need[b] |= 1 << a;
            }
        }
    }

    // dp[mask]: best profit with exactly the nodes in mask placed (0 = unreached).
    const full = (1 << n) - 1;
    const dp = new Int32Array(full + 1);
    for (let mask = 0; mask < full; mask++) {
        const cur = dp[mask];
        if (cur === 0 && mask !== 0) continue;
        const pos = bits(mask) + 1;
        for (let rest = full & ~mask; rest; rest &= rest - 1) {
            const bit = rest & -rest;
            const v = 31 - Math.clz32(bit);
            if ((need[v] & ~mask) === 0) {
                const next = cur + score[v] * pos;
                if (next > dp[mask | bit]) dp[mask | bit] = next;
            }
        }
    }
    return dp[full];
};
