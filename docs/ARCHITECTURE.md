# CopyGuard AI — Architecture

**Developer:** M. Madni | Roll 06 | University of Layyah

## Overview

CopyGuard AI is a client-side single-page application. All computation —
fingerprinting, similarity scoring, and every data-structure visualizer —
runs in the browser on one shared, live dataset of submissions.

```
index.html (shell)
   │
   ├── js/data.js         seed submissions + global state + module list
   ├── js/similarity.js   normalize → shingle → djb2 hash → Jaccard
   ├── js/visualizers.js  canvas charts + dashboard/submissions/checker views
   ├── js/algorithms.js   searching & sorting step engines
   ├── js/structures.js   heap/queue/stack/linked list/hash/BST/AVL/graph
   └── js/app.js          navigation, render loop, init
```

## Data Flow

1. Submissions load from `localStorage` (or the 16 seed records in `data.js`).
2. `enrich()` builds each submission's hash fingerprint and finds its most
   similar match.
3. Every module renders from the same `subs` array, so any add/edit/delete
   is reflected everywhere immediately.
4. Changes are saved back to `localStorage`.

## Similarity Pipeline

```
raw text → normalizeWords() → shinglesOf(k=3) → djb2() per shingle
         → fingerprint (Map hash → shingle) → jaccard(A, B) → verdict
```

Verdicts: **Original** < 30% · **Suspicious** 30–59% · **Copied** ≥ 60%.
