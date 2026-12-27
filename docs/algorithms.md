# CopyGuard AI — Algorithms & Complexity

**Developer:** M. Madni | Roll 06 | University of Layyah

## Core Similarity Algorithm

1. **Normalization** — lowercase, strip punctuation, split into words.
2. **Shingling (k = 3)** — every consecutive 3-word phrase becomes a shingle.
3. **djb2 hashing** — each shingle is hashed (`h = h*33 + c`) into a
   fingerprint set, so comparison is set-based and order-independent.
4. **Jaccard similarity** — `|A ∩ B| / |A ∪ B| × 100`.
5. **Verdict** — Original < 30%, Suspicious 30–59%, Copied ≥ 60%.

## Complexity Table

| Operation | Average | Worst | Notes |
|---|---|---|---|
| Fingerprint lookup (hashing) | O(1) | O(n) | Direct bucket jump |
| Jaccard similarity | O(k) | O(k) | k = fingerprint size |
| Linear search | O(n) | O(n) | Unsorted IDs |
| Binary search | O(log n) | O(log n) | Sorted IDs |
| Bubble / Selection / Insertion sort | O(n²) | O(n²) | Teaching visualizers |
| Merge / Quick sort | O(n log n) | O(n²) quick | Ranking submissions |
| Heap push / pop | O(log n) | O(log n) | Priority queue |
| Stack push / pop, Queue enqueue / dequeue | O(1) | O(1) | — |
| BST search / insert | O(log n) | O(n) | Degenerates if sorted |
| AVL search / insert | O(log n) | O(log n) | Rotations keep balance |
| BFS / DFS | O(V + E) | O(V + E) | Similarity graph |
| Dijkstra | O(E log V) | O(E log V) | Shortest similarity path |
