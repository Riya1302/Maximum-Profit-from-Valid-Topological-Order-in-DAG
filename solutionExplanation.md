# Solution

The approach is a bitmask DP over the set of nodes already placed, plus a dominance rule that skips orders which can never be better.

## Why greedy fails

Always placing the smallest available score looks right, because big scores should go last. But a node with a larger score may unlock an even larger one, and delaying it can cost more than it saves.

## Step 1: Store the edges as bitmasks

```js
pred[v] |= 1 << u;
succ[u] |= 1 << v;
```

Each number is a checklist where bit `i` stands for node `i`. `pred[v]` holds the nodes that must come before `v`, and `succ[u]` holds the nodes that must come after `u`.

## Step 2: Add "always go first" rules

Node `a` can always be placed before node `b` when:

- `score[a] <= score[b]`
- everything `a` needs is also needed by `b`
- everything `b` unlocks is also unlocked by `a`

If an order has `b` before `a`, swapping them keeps the order valid and never lowers the profit. So `a` is added to `need[b]` as an extra prerequisite. Ties are broken by a fixed sort order, so the rules never contradict each other.

With no edges, this leaves only one order to follow: sorted by score.

## Step 3: Bitmask DP

`dp[mask]` is the best profit when exactly the nodes in `mask` have been placed. The next position is the number of placed nodes plus 1.

A node `v` can go next when nothing it needs is missing:

```js
(need[v] & ~mask) === 0
```

Then:

```js
dp[mask | bit] = max(dp[mask | bit], dp[mask] + score[v] * pos)
```

Scores are at least 1, so `dp[mask] === 0` on a non-empty mask means it was never reached, and it is skipped.

## Example Walkthrough

`n = 3`, `edges = [[0,1],[0,2]]`, `score = [1,6,3]`

Nodes 1 and 2 have the same connections and node 2 has the smaller score, so node 2 goes before node 1.

| Placed | Next node | Position | Profit |
|---|---|---|---|
| none | 0 | 1 | 0 + 1·1 = 1 |
| {0} | 2 | 2 | 1 + 3·2 = 7 |
| {0, 2} | 1 | 3 | 7 + 6·3 = **25** |

## Complexity

- **Time:** `O(2^n * n)` in the worst case. The rules in Step 2 usually leave far fewer sets to visit.
- **Space:** `O(2^n)` for the `dp` array.

## Result

Accepted, 804 / 804 test cases, 65 ms runtime (LeetCode timings vary between runs).
