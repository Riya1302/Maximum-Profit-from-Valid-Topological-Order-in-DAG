# 3530. Maximum Profit from Valid Topological Order in DAG

**Difficulty:** Hard
**Link:** https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/

## Problem (summary)

There are `n` nodes, each with a score, and a list of directed edges with no cycles. An edge `[u, v]` means `u` has to be placed before `v`.

Put all the nodes in a line that respects every edge. A node at position `p` (counting from 1) earns `score * p`. Find the largest total that any valid order can earn.

## Examples

| n | edges | score | Best order | Answer |
|---|---|---|---|---|
| 2 | `[[0,1]]` | `[2,3]` | 0, 1 | 2·1 + 3·2 = **8** |
| 3 | `[[0,1],[0,2]]` | `[1,6,3]` | 0, 2, 1 | 1·1 + 3·2 + 6·3 = **25** |

## Limits

- `n` is at most 22
- Each score is between 1 and 100,000
- The graph is a DAG with no repeated edges
