# 🛡️ CopyGuard AI — Assignment Integrity Checker

A Data Structures & Algorithms project that detects copied assignments using
**word shingling + hash fingerprinting + Jaccard similarity**, wrapped in a
17-module interactive lab where every classic data structure runs on live data.

![University of Layyah](assets/university-logo.png)

## 👨‍💻 Developer

| | |
|---|---|
| **Name** | M. Madni |
| **Roll No.** | 06 |
| **Semester** | 3rd Semester (BSAI) |
| **University** | University of Layyah |
| **Department** | Department of Computer and Engineering |
| **Course** | Data Structures & Algorithms |
| **Submitted To** | Hafiz Sir Arshad Sahab |

## ✨ Features

- **Similarity engine** — text normalization → 3-word shingles → djb2 hash
  fingerprints → Jaccard similarity → verdict
  (Original < 30%, Suspicious 30–59%, Copied ≥ 60%)
- **17 interactive modules**: Dashboard, Submissions (CRUD + CSV export +
  Paste & Analyze), Similarity Checker with highlighted common shingles,
  Hash Fingerprint Lab, Searching, Sorting (5 algorithms), Checking Queue,
  Priority Queue (min-heap), Checked Stack, Linked List, Hash Table,
  BST Explorer, AVL Tree with real rotations, Similarity Graph
  (BFS / DFS / Dijkstra), Performance Analyzer, Complexity Cheat Sheet, About
- **One live dataset** — adding a submission recomputes similarities and
  updates the dashboard, charts, graph, hash table and trees instantly
- **Fully offline** — no CDN, no build step, charts drawn on in-file canvas
- Data persists in `localStorage`; sample data in `data/sample-submissions.json`

## 🧱 Data Structures Used

| Data Structure | Role in CopyGuard AI | Module |
|---|---|---|
| Hashing + Shingling | Assignment fingerprints | Fingerprint Lab, Hash Table |
| Jaccard Similarity (sets) | Similarity % of two assignments | Checker, Dashboard |
| Stack (LIFO) | Checked-submission history | Checked Stack |
| Queue (FIFO) | Submissions waiting to be checked | Checking Queue |
| Priority Queue / Heap | Most suspicious checked first | Priority Queue |
| Linked List | Submission chain traversal | Linked List |
| Hash Table (chaining) | O(1) fingerprint lookup | Hash Table |
| Binary Search Tree | Ordered submission IDs | BST Explorer |
| AVL Tree | Self-balancing ordered IDs | AVL Tree |
| Graph | Similarity network, BFS/DFS/Dijkstra | Similarity Graph |
| Sorting (5 algorithms) | Ranking by similarity | Sorting |
| Searching (linear/binary) | Finding submissions | Searching |

## ▶️ How to Run

No installation needed:

```bash
git clone https://github.com/<your-username>/copyguard-ai.git
cd copyguard-ai
# then simply open index.html in any browser
```

Or serve it locally:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## 📁 Project Structure

```
copyguard-ai/
├── index.html                  # Entry page (layout + module shell)
├── css/
│   └── style.css               # All styling
├── js/
│   ├── data.js                 # Seed submissions, state, module registry
│   ├── similarity.js           # Shingling, djb2 hashing, Jaccard engine
│   ├── visualizers.js          # Canvas charts + dashboard/checker views
│   ├── algorithms.js           # Searching & sorting step visualizers
│   ├── structures.js           # Heap, queue, stack, linked list, hash
│   │                           # table, BST, AVL, graph
│   └── app.js                  # Navigation, rendering, init
├── assets/
│   ├── university-logo.png     # University of Layyah logo
│   └── developer-photo.jpg     # Developer photo
├── data/
│   └── sample-submissions.json # 16 sample submissions
├── docs/
│   ├── ARCHITECTURE.md         # System design
│   └── algorithms.md           # Algorithm notes & complexity
├── screenshots/                # Add UI screenshots here
├── LICENSE
└── README.md
```

## 📸 Screenshots

_Add screenshots of the Dashboard, Similarity Checker and AVL Tree modules
in the `screenshots/` folder and link them here, e.g._
`![Dashboard](screenshots/dashboard.png)`

## 🔮 Future Work

- PDF/DOCX upload with text extraction
- Semantic similarity using embeddings
- Teacher dashboard with class-wide reports
- Backend storage with user accounts

## 📄 License

MIT License — see [LICENSE](LICENSE). © 2026 M. Madni.
