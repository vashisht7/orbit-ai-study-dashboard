window.PREP30_GUIDES = Object.assign(window.PREP30_GUIDES || {}, {
  // ===================== WEEK 3 =====================

  "lc-215-kth-largest": {
    intuition: "When a problem asks for the Kth largest or smallest element without requiring the entire array to be sorted, think bounded Min-Heap or Quickselect. A min-heap of size k acts like a VIP club holding the k largest numbers seen so far, so the bouncer at the root (the smallest of the top k) is always the exact Kth largest.",
    steps: [
      "Brute Force Baseline: Sort the entire array in descending order in O(n log n) time and return index k - 1.",
      "Key Insight: You do not need the relative order of the n - k smaller elements or even the top k elements among themselves—only the threshold separating the top k from the rest.",
      "Optimal Algorithm: Maintain a min-heap of size at most k. Push each number; whenever the heap exceeds size k, pop the smallest element. After scanning all n numbers, the heap root is the Kth largest in O(n log k) time and O(k) space (or use Hoare/Lomuto Quickselect with random pivot for O(n) average time).",
      "Edge Cases to Watch: Duplicate values count separately (e.g., [3, 3, 2], k=2 returns 3); k = 1 (maximum) and k = n (minimum); negative numbers; all elements identical (causes O(n^2) in naive Quickselect without 3-way partitioning)."
    ],
    trace: "Input: nums = [3, 2, 1, 5, 6, 4], k = 2\nStart: min_heap = []\n- Push 3 -> heap = [3]\n- Push 2 -> heap = [2, 3]\n- Push 1 -> heap = [1, 3, 2] -> size > 2, pop 1 -> heap = [2, 3]\n- Push 5 -> heap = [2, 3, 5] -> size > 2, pop 2 -> heap = [3, 5]\n- Push 6 -> heap = [3, 5, 6] -> size > 2, pop 3 -> heap = [5, 6]\n- Push 4 -> heap = [4, 6, 5] -> size > 2, pop 4 -> heap = [5, 6]\nEnd: heap[0] = 5 (2nd largest).",
    youtube: [
      { title: "NeetCode: Kth Largest Element in an Array (Whiteboard + Python)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+215+Kth+Largest+Element+python" },
      { title: "Visual Walkthrough: Min-Heap vs Quickselect", url: "https://www.youtube.com/results?search_query=LeetCode+215+Kth+Largest+Element+heap+quickselect+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/215" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/solutions/?languageTags=python3" }
    ]
  },

  "lc-295-median-data-stream": {
    intuition: "Finding a streaming median only requires access to the middle one or two values, never the rest of the sorted order. Splitting the stream into two balanced halves—a Max-Heap for the smaller half and a Min-Heap for the larger half—keeps the median sitting right at the two heap tops in O(1) time.",
    steps: [
      "Brute Force Baseline: Append each number to a list and re-sort on every findMedian() call (O(n log n) per query), or maintain a sorted list with binary search + insertion (O(n) shift per addNum).",
      "Key Insight: Every element in the lower half is <= every element in the upper half. If the two halves differ in size by at most 1, the median is either the root of the larger heap or the average of both roots.",
      "Optimal Algorithm: Keep a max-heap `small` (negated values in Python heapq) and a min-heap `large`. On addNum(x), push x to `small`, move `small`'s max over to `large` to preserve ordering, then if `len(large) > len(small)` move `large`'s min back to `small`. This guarantees `len(small)` is either equal to `len(large)` or `len(large) + 1` in O(log n) time.",
      "Edge Cases to Watch: Odd vs even total count; negative numbers (careful with sign negation in Python); duplicate values straddling the median; calling findMedian() when only 1 element has been added."
    ],
    trace: "Stream: add(5), add(2), add(8), add(3)\n- add(5): small=[5], large=[] -> median = 5.0\n- add(2): push 2 to small -> max(5) to large -> small=[2], large=[5] -> median = (2+5)/2 = 3.5\n- add(8): push 8 to small -> max(8) to large -> large=[5,8] > small=[2], move 5 to small -> small=[5,2], large=[8] -> median = 5.0\n- add(3): push 3 to small -> max(5) to large -> small=[3,2], large=[5,8] -> median = (3+5)/2 = 4.0",
    youtube: [
      { title: "NeetCode: Find Median from Data Stream (Two Heaps)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+295+Find+Median+from+Data+Stream+python" },
      { title: "Two-Heap Pattern Explained Visually", url: "https://www.youtube.com/results?search_query=LeetCode+295+two+heaps+median+data+stream+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/295" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/find-median-from-data-stream/solutions/?languageTags=python3" }
    ]
  },

  "lc-621-task-scheduler": {
    intuition: "To minimize idle CPU slots when identical tasks need a cooldown of `n`, you should always run the most frequent available task first so its cooldown finishes as early as possible. You can either simulate the clock with a Max-Heap + cooldown queue, or jump directly to the answer with a greedy frame-counting formula.",
    steps: [
      "Brute Force Baseline: Track the last-run time of every task type and scan all 26 task types every tick to pick the highest-count eligible task.",
      "Key Insight: The task(s) with the highest frequency `max_f` dictate the skeleton: they create `max_f - 1` full cycles of length `n + 1`, followed by a final partial cycle containing all tasks tied at `max_f`.",
      "Optimal Algorithm: Count task frequencies. Either (1) Greedy Math in O(T) time: compute `(max_f - 1) * (n + 1) + count_of_max_f` and return `max(len(tasks), formula)` because extra tasks simply stretch cycles without adding idle time; or (2) Max-Heap + FIFO cooldown queue storing `(remaining_count, ready_time)` to simulate each tick.",
      "Edge Cases to Watch: n = 0 (no cooldown, answer is always len(tasks)); multiple tasks tied for max frequency; many distinct low-frequency tasks that completely fill all idle slots (making len(tasks) larger than the frame formula)."
    ],
    trace: "Input: tasks = [A, A, A, B, B, B], n = 2\nFrequencies: A=3, B=3 -> max_f = 3, count_max = 2\nFrame view (max_f - 1 = 2 full blocks of size n + 1 = 3):\n  Block 1: [A, B, idle]\n  Block 2: [A, B, idle]\n  Tail:    [A, B]\nFormula: (3 - 1) * (2 + 1) + 2 = 8.\nCompare with len(tasks) = 6 -> max(6, 8) = 8.",
    youtube: [
      { title: "NeetCode: Task Scheduler (Max-Heap + Queue & Math)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+621+Task+Scheduler+python" },
      { title: "Task Scheduler Greedy Formula Visualized", url: "https://www.youtube.com/results?search_query=LeetCode+621+Task+Scheduler+greedy+math+intuition" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/621" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/task-scheduler/solutions/?languageTags=python3" }
    ]
  },

  "lc-973-k-closest-points": {
    intuition: "Asking for the K closest points to the origin is the Top-K Smallest pattern in disguise. Because square root is strictly monotonic for non-negative numbers, comparing squared Euclidean distance `x^2 + y^2` avoids floating-point inaccuracy and pairs directly with a bounded Max-Heap of size k.",
    steps: [
      "Brute Force Baseline: Compute squared distance for every point, sort all n points by distance in O(n log n) time, and slice the first k.",
      "Key Insight: To keep the k smallest distances, you want to evict the largest distance whenever your container exceeds size k—so use a Max-Heap of size k (negating `x^2 + y^2` in Python's min-heap).",
      "Optimal Algorithm: Iterate over all points, pushing `(-(x*x + y*y), x, y)` onto the heap. Whenever the heap size exceeds k, pop the root (the farthest point among the k+1 candidates). Return the k points remaining in O(n log k) time and O(k) space.",
      "Edge Cases to Watch: Ties in distance (any valid subset of k closest is accepted); negative coordinates (squaring makes them positive); k == len(points); points at the origin [0, 0]."
    ],
    trace: "Input: points = [[3,3], [5,-1], [-2,4]], k = 2\nSquared distances: [3,3]->18, [5,-1]->26, [-2,4]->20\nMax-heap (stored as negated dist):\n- Push (-18, [3,3]) -> heap = [(-18, [3,3])]\n- Push (-26, [5,-1]) -> heap = [(-26, [5,-1]), (-18, [3,3])]\n- Push (-20, [-2,4]) -> size 3 > 2, pop (-26, [5,-1]) -> heap = [(-20, [-2,4]), (-18, [3,3])]\nResult: [[3,3], [-2,4]].",
    youtube: [
      { title: "NeetCode: K Closest Points to Origin (Heap)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+973+K+Closest+Points+to+Origin+python" },
      { title: "Heap vs Quickselect for K Closest Points", url: "https://www.youtube.com/results?search_query=LeetCode+973+K+Closest+Points+to+Origin+python+heap" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/973" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/k-closest-points-to-origin/solutions/?languageTags=python3" }
    ]
  },

  "drill-hybrid-rag-rrf": {
    intuition: "Dense embeddings capture semantic meaning ('car' vs 'automobile') while BM25 captures exact keywords (error codes, SKUs, proper nouns). Because BM25 scores (unbounded positive floats) and cosine similarities ([-1, 1]) live on incompatible scales, Reciprocal Rank Fusion (RRF) merges them by rank position rather than raw score.",
    steps: [
      "Brute Force Baseline: Min-max normalize BM25 and cosine scores and take a weighted sum—fragile because a single outlier document skews normalization and weights require tuning per dataset.",
      "Key Insight: Converting each retriever's output into 1-based ranks and summing `1 / (k_rrf + rank)` rewards documents that rank high in either list and strongly boosts consensus documents ranked high in both.",
      "Optimal Algorithm: Tokenize documents and query with lowercase alphanumeric regex, compute document frequencies and average doc length `avgdl`, score every doc with Okapi BM25 (`k1=1.5, b=0.75`), and rank by `(-bm25, doc_id)`. Separately compute cosine similarity for every doc (returning 0.0 for zero-norm vectors) and rank by `(-cos, doc_id)`. Sum `1/(k_rrf + r_bm25) + 1/(k_rrf + r_dense)` for each doc and return the top `top_k` IDs sorted by `(-rrf, doc_id)`.",
      "Edge Cases to Watch: Empty `docs` list returns `[]`; query terms absent from all docs (`df == 0`, skip to avoid division issues); zero-norm query or document embeddings (cosine = 0.0); exact score ties broken deterministically by ascending `doc_id`; `top_k > len(docs)`."
    ],
    trace: "Docs: d1, d2, d3; k_rrf = 60, top_k = 2\nBM25 ranking:  d1 (rank 1), d2 (rank 2), d3 (rank 3)\nDense ranking: d2 (rank 1), d3 (rank 2), d1 (rank 3)\nRRF scores:\n- d1: 1/61 + 1/63 = 0.01639 + 0.01587 = 0.03227\n- d2: 1/62 + 1/61 = 0.01613 + 0.01639 = 0.03252\n- d3: 1/63 + 1/62 = 0.01587 + 0.01613 = 0.03200\nSorted by (-rrf, id): ['d2', 'd1'].",
    youtube: [
      { title: "James Briggs: Hybrid Search & BM25 + Dense Vectors Explained", url: "https://www.youtube.com/results?search_query=James+Briggs+hybrid+search+BM25+dense+vectors+RAG" },
      { title: "Reciprocal Rank Fusion (RRF) for RAG Explained", url: "https://www.youtube.com/results?search_query=Reciprocal+Rank+Fusion+RRF+hybrid+search+RAG+python" }
    ],
    articles: [
      { title: "Pinecone: Hybrid Search Introduction (Free)", url: "https://www.pinecone.io/learn/hybrid-search-intro/" },
      { title: "Okapi BM25 Scoring Formula Reference (Free)", url: "https://en.wikipedia.org/wiki/Okapi_BM25" }
    ]
  },

  "lc-56-merge-intervals": {
    intuition: "Intervals are hard to compare in arbitrary order because an overlap could appear anywhere later in the list. Sorting by start time guarantees that any intervals capable of overlapping become immediate neighbors, reducing the problem to a single linear sweep.",
    steps: [
      "Brute Force Baseline: Build a graph connecting every pair of overlapping intervals in O(n^2) time and merge connected components.",
      "Key Insight: Once sorted by start time, the current interval `[s, e]` overlaps the last merged interval `[prev_s, prev_e]` if and only if `s <= prev_e`.",
      "Optimal Algorithm: Sort intervals by start coordinate in O(n log n) time. Initialize `merged` with the first interval. For each subsequent `[s, e]`, if `s <= merged[-1][1]`, extend `merged[-1][1] = max(merged[-1][1], e)`; otherwise append `[s, e]`.",
      "Edge Cases to Watch: Touching intervals like `[1, 4]` and `[4, 5]` count as overlapping (`<=`); one interval completely contained inside another (`[1, 10]` and `[2, 5]` — must use `max`, not overwrite); single-interval input; already disjoint intervals."
    ],
    trace: "Input: [[1,3], [8,10], [2,6], [15,18]]\nSorted: [[1,3], [2,6], [8,10], [15,18]]\n- Init merged = [[1,3]]\n- [2,6]: 2 <= 3 (overlap) -> merged[-1][1] = max(3, 6) = 6 -> [[1,6]]\n- [8,10]: 8 > 6 (disjoint) -> append -> [[1,6], [8,10]]\n- [15,18]: 15 > 10 (disjoint) -> append -> [[1,6], [8,10], [15,18]]",
    youtube: [
      { title: "NeetCode: Merge Intervals (Sorting + Linear Sweep)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+56+Merge+Intervals+python" },
      { title: "Interval Pattern Masterclass (Merge / Insert / Overlap)", url: "https://www.youtube.com/results?search_query=LeetCode+56+Merge+Intervals+pattern+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/56" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/merge-intervals/solutions/?languageTags=python3" }
    ]
  },

  "lc-57-insert-interval": {
    intuition: "Because the existing intervals are already sorted and non-overlapping, inserting `newInterval` partitions the list into three clean zones: intervals strictly before it, intervals overlapping it, and intervals strictly after it. A single O(n) pass handles all three zones without re-sorting.",
    steps: [
      "Brute Force Baseline: Append `newInterval` to the list and run Merge Intervals (sort + sweep) in O(n log n) time.",
      "Key Insight: An existing interval `[s, e]` is strictly left of `newInterval` if `e < new_s`, and strictly right if `s > new_e`. Everything in between overlaps and collapses into `[min(new_s, s), max(new_e, e)]`.",
      "Optimal Algorithm: Walk index `i` through three sequential while-loops: (1) append all intervals with `e < new_s`; (2) while `s <= new_e`, expand `new_s = min(new_s, s)` and `new_e = max(new_e, e)`, then append `[new_s, new_e]`; (3) append all remaining intervals. Total time O(n), space O(n).",
      "Edge Cases to Watch: Empty `intervals` list; `newInterval` falls completely before the first interval or after the last; `newInterval` merges multiple intervals into one; `newInterval` touches an endpoint (`e == new_s` or `s == new_e`)."
    ],
    trace: "Input: intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], new = [4,8]\n- Phase 1 (e < 4): [1,2] -> res = [[1,2]]\n- Phase 2 (s <= 8):\n  - [3,5] overlaps -> new = [min(4,3), max(8,5)] = [3,8]\n  - [6,7] overlaps -> new = [3,8]\n  - [8,10] overlaps (8 <= 8) -> new = [3,10]\n  - Append [3,10] -> res = [[1,2], [3,10]]\n- Phase 3 (rest): append [12,16] -> res = [[1,2], [3,10], [12,16]].",
    youtube: [
      { title: "NeetCode: Insert Interval (O(n) 3-Phase Scan)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+57+Insert+Interval+python" },
      { title: "Insert Interval Edge Cases Walkthrough", url: "https://www.youtube.com/results?search_query=LeetCode+57+Insert+Interval+python+visual" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/57" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/insert-interval/solutions/?languageTags=python3" }
    ]
  },

  "lc-435-non-overlapping-intervals": {
    intuition: "Minimizing the number of intervals removed is identical to maximizing the number of non-overlapping intervals kept (classic Activity Selection). Whenever two intervals conflict, keeping the one that ends earlier always leaves strictly more room for future intervals.",
    steps: [
      "Brute Force Baseline: Try all subsets or run O(n^2) DP similar to Longest Increasing Subsequence after sorting by start time.",
      "Key Insight: Greedy choice property—among conflicting intervals, the interval with the smallest end time is always safe to keep because it cannot block any interval that a later-ending interval wouldn't also block.",
      "Optimal Algorithm: Sort intervals by end time (or by start time and keep `min(prev_end, end)` on overlap). Track `prev_end` of the last kept interval. For each `[s, e]`, if `s < prev_end`, increment `removals` (discarding the one with larger end); otherwise update `prev_end = e`. Runs in O(n log n) time, O(1) extra space.",
      "Edge Cases to Watch: Touching intervals like `[1, 2]` and `[2, 3]` are NOT overlapping here (strict `<`, opposite of LC 56); negative coordinates; duplicate identical intervals."
    ],
    trace: "Input: [[1,2], [2,3], [3,4], [1,3]]\nSorted by end: [[1,2], [2,3], [1,3], [3,4]]\n- Keep [1,2]: prev_end = 2, removals = 0\n- [2,3]: 2 >= 2 (no overlap) -> keep, prev_end = 3\n- [1,3]: 1 < 3 (overlap!) -> remove, removals = 1 (prev_end stays 3)\n- [3,4]: 3 >= 3 (no overlap) -> keep, prev_end = 4\nResult: 1 removal.",
    youtube: [
      { title: "NeetCode: Non-overlapping Intervals (Greedy Proof)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+435+Non-overlapping+Intervals+python" },
      { title: "Activity Selection Greedy Intuition", url: "https://www.youtube.com/results?search_query=LeetCode+435+Non-overlapping+Intervals+greedy+sort+by+end" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/435" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/non-overlapping-intervals/solutions/?languageTags=python3" }
    ]
  },

  "lc-200-number-of-islands": {
    intuition: "A 2D grid of '1's and '0's is an implicit undirected graph where every land cell connects to its 4 orthogonal neighbors. Counting islands is simply counting connected components: each time you discover an unvisited '1', flood-fill its entire island so it is never counted again.",
    steps: [
      "Brute Force Baseline: Repeatedly scan the grid or build an explicit adjacency list of all land cells before running graph traversal.",
      "Key Insight: You do not need an explicit graph structure—just check `(r+1, c), (r-1, c), (r, c+1), (r, c-1)` within bounds, and mark visited land cells (either in a `visited` set or by mutating `'1'` to `'0'` in-place).",
      "Optimal Algorithm: Loop over every `(r, c)`. When `grid[r][c] == '1'`, increment `islands` and launch DFS or BFS to sink all reachable `'1'` cells. Every cell is visited at most a constant number of times, giving O(m * n) time and O(m * n) worst-case recursion/queue space.",
      "Edge Cases to Watch: Empty grid; all water ('0') -> 0; all land ('1') -> 1; diagonal '1's do NOT connect; very large single-island grids where Python recursion depth could hit 1000 (iterative BFS/DFS avoids stack overflow)."
    ],
    trace: "Grid (3x3):\n  1 1 0\n  1 0 0\n  0 0 1\n- (0,0) is '1': islands=1; flood-fill sinks (0,0)->(0,1)->(1,0).\n- Scan continues: (0,1)..(2,1) are all '0'.\n- (2,2) is '1': islands=2; flood-fill sinks (2,2).\nTotal islands = 2.",
    youtube: [
      { title: "NeetCode: Number of Islands (BFS & DFS on Grid)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+200+Number+of+Islands+python" },
      { title: "Grid Flood-Fill Pattern Explained", url: "https://www.youtube.com/results?search_query=LeetCode+200+Number+of+Islands+DFS+BFS+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/200" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/number-of-islands/solutions/?languageTags=python3" }
    ]
  },

  "lc-133-clone-graph": {
    intuition: "Deep-copying a graph with cycles will loop forever if you keep recreating nodes you already saw. A hash map `old_node -> cloned_node` solves two problems at once: it acts as your `visited` set and lets you immediately wire back-edges to already-cloned neighbors.",
    steps: [
      "Brute Force Baseline: Two-pass approach—first traverse to collect all nodes into a list, create clones, then traverse again to wire edges.",
      "Key Insight: Register `clones[node] = Node(node.val)` BEFORE recursing or iterating over `node.neighbors`. That way, any cycle leading back to `node` finds the clone already in the map and returns it immediately.",
      "Optimal Algorithm: Run DFS or BFS starting from `node`. In DFS, if `curr` is in `clones`, return `clones[curr]`; otherwise create the clone, store it in `clones`, and append `dfs(nbr)` for each neighbor. Runs in O(V + E) time and O(V) space.",
      "Edge Cases to Watch: Input `node` is `None` (return `None`); single node with empty `neighbors` list; 2-node cycle (A <-> B); ensuring no cloned node's neighbor list holds a reference to an original node."
    ],
    trace: "Graph: 1 -- 2 (undirected cycle)\n- dfs(1): not in map -> create 1', map={1: 1'}\n  - neighbor 2 -> dfs(2): not in map -> create 2', map={1: 1', 2: 2'}\n    - neighbor 1 -> dfs(1): IN MAP! returns 1'\n    - 2'.neighbors = [1'], return 2'\n  - 1'.neighbors = [2'], return 1'\nResult: 1' <-> 2' (distinct objects from 1, 2).",
    youtube: [
      { title: "NeetCode: Clone Graph (DFS + Hash Map)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+133+Clone+Graph+python" },
      { title: "Clone Graph BFS vs DFS Visualized", url: "https://www.youtube.com/results?search_query=LeetCode+133+Clone+Graph+BFS+DFS+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/133" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/clone-graph/solutions/?languageTags=python3" }
    ]
  },

  "lc-994-rotting-oranges": {
    intuition: "When a process spreads simultaneously from multiple starting points at 1 step per minute, think Multi-Source BFS. Seeding the queue with ALL initially rotten oranges at minute 0 makes each BFS level correspond to exactly 1 elapsed minute.",
    steps: [
      "Brute Force Baseline: Run a separate BFS from every rotten orange to compute each fresh orange's minimum distance, taking O((m*n)^2) time.",
      "Key Insight: Putting all initial rotten cells into the queue together is equivalent to adding a virtual super-source at time -1; the first wave to reach any fresh orange is guaranteed to be its shortest time.",
      "Optimal Algorithm: Scan the grid once to enqueue all rotten cells (2) and count `fresh` cells (1). While the queue is non-empty and `fresh > 0`, process the current level (`len(queue)` items), rotting adjacent fresh oranges, decrementing `fresh`, and incrementing `minutes`. After the loop, return `minutes` if `fresh == 0` else `-1`. O(m * n) time and space.",
      "Edge Cases to Watch: Zero fresh oranges initially -> return `0` immediately (even if there are no rotten oranges); unreachable fresh orange isolated by 0s -> return `-1`; do not increment `minutes` on the final wave when no new oranges rot."
    ],
    trace: "Grid: [[2,1,1], [1,1,0], [0,1,1]]\nInit: queue=[(0,0)], fresh=6, minutes=0\n- Min 1: pop (0,0) -> rot (0,1),(1,0); fresh=4, q=[(0,1),(1,0)]\n- Min 2: pop (0,1),(1,0) -> rot (0,2),(1,1); fresh=2, q=[(0,2),(1,1)]\n- Min 3: pop (0,2),(1,1) -> rot (2,1); fresh=1, q=[(2,1)]\n- Min 4: pop (2,1) -> rot (2,2); fresh=0, q=[(2,2)]\nLoop stops (fresh==0) -> return 4.",
    youtube: [
      { title: "NeetCode: Rotting Oranges (Multi-Source BFS)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+994+Rotting+Oranges+python" },
      { title: "Multi-Source BFS Pattern on Grids", url: "https://www.youtube.com/results?search_query=LeetCode+994+Rotting+Oranges+multi+source+BFS+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/994" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/rotting-oranges/solutions/?languageTags=python3" }
    ]
  },

  "lc-207-course-schedule": {
    intuition: "Prerequisites form a directed graph where an edge `prereq -> course` means `prereq` must happen first. You can finish all courses if and only if this directed graph is a DAG (contains no directed cycle), which is the textbook trigger for Topological Sort (Kahn's BFS) or 3-color DFS cycle detection.",
    steps: [
      "Brute Force Baseline: Run a fresh DFS from every node without memoizing safe nodes, risking exponential blowup on diamond-shaped DAGs.",
      "Key Insight: In Kahn's algorithm, any course with `indegree == 0` has no unmet prerequisites and can be taken immediately. Removing it lowers the indegrees of dependent courses; if a cycle exists, nodes in the cycle will never reach indegree 0.",
      "Optimal Algorithm: Build adjacency list `prereq -> [courses]` and `indegree` array of size `numCourses`. Enqueue all courses with `indegree == 0`. Pop each course, increment `taken`, decrement neighbors' indegrees, and enqueue any neighbor that hits 0. Return `taken == numCourses`. Time O(V + E), space O(V + E).",
      "Edge Cases to Watch: Empty prerequisites list (always True); disconnected components where one component has a cycle and another doesn't; self-loop `[0, 0]` (indegree never 0 -> False); direction of edges (`[a, b]` means `b -> a`)."
    ],
    trace: "Input: numCourses = 4, prereqs = [[1,0],[2,0],[3,1],[3,2]]\nEdges: 0->1, 0->2, 1->3, 2->3 | indegree: [0, 1, 1, 2]\n- Queue = [0], taken = 0\n- Pop 0 (taken=1): dec 1->0, 2->0 -> Queue = [1, 2]\n- Pop 1 (taken=2): dec 3->1\n- Pop 2 (taken=3): dec 3->0 -> Queue = [3]\n- Pop 3 (taken=4): Queue = []\ntaken (4) == numCourses (4) -> True.",
    youtube: [
      { title: "NeetCode: Course Schedule (Cycle Detection / Topological Sort)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+207+Course+Schedule+python" },
      { title: "Kahn's Algorithm (BFS Topological Sort) Explained", url: "https://www.youtube.com/results?search_query=LeetCode+207+Course+Schedule+Kahn+algorithm+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/207" },
      { title: "CP-Algorithms: Topological Sort (Free)", url: "https://cp-algorithms.com/graph/topological-sort.html" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/course-schedule/solutions/?languageTags=python3" }
    ]
  },

  "lc-210-course-schedule-ii": {
    intuition: "This is the direct extension of Course Schedule: instead of just answering whether a valid ordering exists, you record the exact sequence in which courses become unlocked. Kahn's BFS naturally emits a valid topological order as each course is popped from the zero-indegree queue.",
    steps: [
      "Brute Force Baseline: Repeatedly scan all courses for one with no unvisited prerequisites in O(V^2 + E) time.",
      "Key Insight: Because a course enters the queue only after every prerequisite pointing to it has already been appended to `order`, the pop order is guaranteed to satisfy every dependency.",
      "Optimal Algorithm: Build adjacency list `b -> a` for each `[a, b]` and track `indegree[a] += 1`. Seed a queue with all nodes having `indegree == 0`. Pop node `u`, append `u` to `order`, decrement `indegree[v]` for each `v` in `adj[u]`, and push `v` when its indegree hits 0. Return `order` if `len(order) == numCourses` else `[]`. Time O(V + E).",
      "Edge Cases to Watch: Cycle present -> must return `[]`, not a partial ordering; multiple valid orderings (any topological order is accepted); `numCourses = 1` with `prerequisites = []` -> `[0]`; isolated courses with no edges must still appear in `order`."
    ],
    trace: "Input: numCourses = 3, prereqs = [[1,0],[2,1]]\nEdges: 0->1, 1->2 | indegree: [0, 1, 1]\n- Queue = [0], order = []\n- Pop 0 -> order = [0]; indegree[1] becomes 0 -> Queue = [1]\n- Pop 1 -> order = [0, 1]; indegree[2] becomes 0 -> Queue = [2]\n- Pop 2 -> order = [0, 1, 2]; Queue = []\nlen(order) == 3 -> return [0, 1, 2].",
    youtube: [
      { title: "NeetCode: Course Schedule II (Topological Sort)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+210+Course+Schedule+II+python" },
      { title: "Kahn's BFS vs Post-Order DFS for Topological Sort", url: "https://www.youtube.com/results?search_query=LeetCode+210+Course+Schedule+II+Kahn+BFS+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/210" },
      { title: "CP-Algorithms: Topological Sort (Free)", url: "https://cp-algorithms.com/graph/topological-sort.html" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/course-schedule-ii/solutions/?languageTags=python3" }
    ]
  },

  "drill-lora-linear": {
    intuition: "Fine-tuning all weights `W` of a large LLM requires enormous memory, so LoRA freezes `W` and learns a low-rank update `delta_W = (alpha / r) * (B @ A)` where `r << min(d_in, d_out)`. During the forward pass, associating the multiplication as `(x @ A^T) @ B^T` projects activations through a tiny `r`-dimensional bottleneck instead of ever forming the huge `d_out x d_in` matrix.",
    steps: [
      "Brute Force Baseline: Explicitly compute `W_eff = W + (alpha / r) * (B @ A)` in O(d_out * d_in * r) time and O(d_out * d_in) memory, then multiply `x @ W_eff^T`.",
      "Key Insight: Matrix multiplication is associative. Computing `h = x @ A^T` produces a tiny `(batch, r)` intermediate tensor, and `h @ B^T` projects it to `(batch, out_features)` in O(batch * r * (d_in + d_out)) time without allocating `delta_W`.",
      "Optimal Algorithm: For each row in batch `x`, compute the base linear output `base = x @ W^T`. Separately compute the down-projection `h = x @ A^T` (shape `batch x r`), up-project `lora = h @ B^T` (shape `batch x out_features`), scale by `alpha / r`, and sum `base + scale * lora + bias` (if bias is provided).",
      "Edge Cases to Watch: PyTorch `nn.Linear` stores `W` as `(out_features, in_features)` and `A` as `(r, in_features)`, so dot products are row-by-row without needing explicit matrix transpose; `bias=None`; `B` initialized to all zeros (common at LoRA step 0 -> output must equal base linear layer); `batch = 1` or `r = 1`."
    ],
    trace: "Shapes: x=(1, 3), W=(2, 3), A=(1, 3) [r=1], B=(2, 1), alpha=2.0, bias=[0.5, -0.5]\nSuppose x=[1, 2, 0]:\n1. Base: x @ W^T -> 2-vector (e.g. [3.0, 1.0])\n2. Down-project: h = x @ A^T -> shape (1, 1), e.g. [4.0]\n3. Up-project: h @ B^T -> shape (1, 2), e.g. [8.0, -4.0]\n4. Scale (alpha/r = 2.0/1 = 2.0): [16.0, -8.0]\n5. Combine + bias: [3+16+0.5, 1-8-0.5] = [19.5, -7.5].",
    youtube: [
      { title: "Umar Jamil: LoRA (Low-Rank Adaptation) Paper & PyTorch From Scratch", url: "https://www.youtube.com/results?search_query=Umar+Jamil+LoRA+explained+from+scratch+pytorch" },
      { title: "LoRA Math & Matrix Shapes Visualized", url: "https://www.youtube.com/results?search_query=LoRA+low+rank+adaptation+matrix+math+explained" }
    ],
    articles: [
      { title: "Hugging Face PEFT: LoRA Conceptual Guide (Free)", url: "https://huggingface.co/docs/peft/conceptual_guides/lora" },
      { title: "LoRA Original Paper — Hu et al. (arXiv, Free)", url: "https://arxiv.org/abs/2106.09685" }
    ]
  },

  "lc-743-network-delay-time": {
    intuition: "Finding the time for a signal to reach all nodes in a weighted directed graph with non-negative edge weights is Single-Source Shortest Path—the exact signature of Dijkstra's algorithm. The total network delay is simply the maximum of all shortest-path distances from the source `k`.",
    steps: [
      "Brute Force Baseline: Run Bellman-Ford relaxing all E edges V - 1 times in O(V * E) time (unnecessary when all weights are non-negative).",
      "Key Insight: Because all edge weights are >= 0, popping the node with the smallest tentative distance from a Min-Heap guarantees its shortest distance is permanently finalized.",
      "Optimal Algorithm: Build adjacency list `u -> [(v, w)]`. Initialize min-heap `[(0, k)]` and a `dist` map. Pop `(d, u)`; if `u` is already finalized in `dist`, skip it (lazy deletion). Otherwise record `dist[u] = d` and push `(d + w, v)` for each unvisited neighbor `v`. After the heap empties, return `max(dist.values())` if `len(dist) == n` else `-1`. Time O((V + E) log V).",
      "Edge Cases to Watch: Disconnected graph where some node is unreachable from `k` -> return `-1`; nodes are 1-indexed (`1..n`); zero-weight edges (`w = 0`); stale duplicate entries in the min-heap (must skip if already settled)."
    ],
    trace: "Input: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2\nHeap = [(0, 2)], dist = {}\n- Pop (0, 2): dist[2]=0; push (1, 1), (1, 3)\n- Pop (1, 1): dist[1]=1; no outgoing edges\n- Pop (1, 3): dist[3]=1; push (2, 4)\n- Pop (2, 4): dist[4]=2\nlen(dist) == 4 -> max(0, 1, 1, 2) = 2.",
    youtube: [
      { title: "NeetCode: Network Delay Time (Dijkstra's Algorithm)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+743+Network+Delay+Time+python" },
      { title: "Dijkstra's Algorithm with Min-Heap Explained", url: "https://www.youtube.com/results?search_query=Dijkstra+algorithm+min+heap+python+shortest+path" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/743" },
      { title: "CP-Algorithms: Dijkstra on Sparse Graphs (Free)", url: "https://cp-algorithms.com/graph/dijkstra_sparse.html" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/network-delay-time/solutions/?languageTags=python3" }
    ]
  },

  "lc-127-word-ladder": {
    intuition: "Every word is a node, and two words share an unweighted edge if they differ by a single character. Finding the shortest transformation sequence is therefore Shortest Path in an Unweighted Graph—classic BFS, accelerated by grouping words with wildcard patterns like `h*t` so you never compare all O(N^2) pairs.",
    steps: [
      "Brute Force Baseline: Compare every pair of words to build an adjacency graph in O(N^2 * L) time, then run BFS.",
      "Key Insight: A word of length L has only L single-character wildcard masks (`*ot`, `h*t`, `ho*`). Mapping each mask to its matching words builds implicit edges in O(N * L^2) time (or you can try 26 letters at each position against a hash set of remaining words).",
      "Optimal Algorithm: If `endWord` is not in `wordList`, return 0 immediately. Run level-by-level BFS from `beginWord` at distance 1. For each popped word, generate neighbors via wildcard buckets (clearing each bucket once used) or 26-letter substitutions against an unvisited `wordSet`, removing words as soon as they are enqueued. Return `level + 1` the instant `endWord` is reached.",
      "Edge Cases to Watch: `endWord` not in `wordList` (must return 0); `beginWord` may or may not be in `wordList`; answer counts the number of WORDS in the sequence (not edges), so `beginWord` starts at 1; unreachable `endWord` returns 0."
    ],
    trace: "Input: begin='hit', end='cog', list=['hot','dot','dog','lot','log','cog']\nLevel 1: ['hit']\n- 'hit' -> 'h*t' matches 'hot' -> Level 2: ['hot']\n- 'hot' -> '*ot' matches 'dot', 'lot' -> Level 3: ['dot', 'lot']\n- 'dot' -> 'do*' matches 'dog'; 'lot' -> 'lo*' matches 'log' -> Level 4: ['dog', 'log']\n- 'dog' -> '*og' matches 'cog' == endWord -> return 5.",
    youtube: [
      { title: "NeetCode: Word Ladder (BFS + Pattern Buckets)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+127+Word+Ladder+python" },
      { title: "Bidirectional BFS Optimization for Word Ladder", url: "https://www.youtube.com/results?search_query=LeetCode+127+Word+Ladder+BFS+bidirectional+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/127" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/word-ladder/solutions/?languageTags=python3" }
    ]
  },

  "lc-180-consecutive-numbers": {
    intuition: "Detecting a value that repeats 3+ times in consecutive rows is a classic Neighbor-Row Comparison problem in SQL. Window functions `LEAD()` and `LAG()` let each row peek directly at the previous and next row's value without expensive multi-way self-joins.",
    steps: [
      "Brute Force Baseline: Self-join the `Logs` table three times (`l1`, `l2`, `l3`) on `l2.id = l1.id + 1 AND l3.id = l2.id + 1` and check `l1.num = l2.num AND l2.num = l3.num`.",
      "Key Insight: Using `LAG(num, 1) OVER (ORDER BY id)` and `LEAD(num, 1) OVER (ORDER BY id)` (or `LEAD(num, 1)` and `LEAD(num, 2)`) inspects three adjacent rows in a single ordered scan—and also note whether gaps in `id` exist.",
      "Optimal Algorithm: Wrap a CTE or subquery that selects `num`, `LAG(num, 1) OVER (ORDER BY id) AS prev_num`, and `LEAD(num, 1) OVER (ORDER BY id) AS next_num` (and check `id` adjacency if IDs can have gaps). In the outer query, filter `WHERE num = prev_num AND num = next_num` and apply `SELECT DISTINCT num AS ConsecutiveNums`.",
      "Edge Cases to Watch: A number appearing 4 or 5 times consecutively would match multiple rows—`DISTINCT` is mandatory; table with fewer than 3 rows returns empty; NULL values in `num` (SQL `NULL = NULL` evaluates to UNKNOWN, not TRUE); gaps in `id` if rows were deleted."
    ],
    trace: "Logs: (1,1), (2,1), (3,1), (4,2), (5,1), (6,2), (7,2)\nWindow (ORDER BY id):\n- id=1: prev=NULL, num=1, next=1 -> no\n- id=2: prev=1,    num=1, next=1 -> MATCH (1)\n- id=3: prev=1,    num=1, next=2 -> no\n- id=4..7: no row has prev==num==next\nSELECT DISTINCT num -> [1].",
    youtube: [
      { title: "TechTFQ: SQL Window Functions (LEAD & LAG) Tutorial", url: "https://www.youtube.com/results?search_query=TechTFQ+SQL+window+functions+LEAD+LAG" },
      { title: "Ankit Bansal: Consecutive Numbers SQL Interview Problem", url: "https://www.youtube.com/results?search_query=Ankit+Bansal+consecutive+numbers+SQL+LeetCode+180" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/180" },
      { title: "Mode SQL Tutorial: Window Functions (Free)", url: "https://mode.com/sql-tutorial/sql-window-functions/" },
      { title: "SQLite Window Functions Reference (Free)", url: "https://www.sqlite.org/windowfunctions.html" },
      { title: "LeetCode Community SQL Solutions (Free)", url: "https://leetcode.com/problems/consecutive-numbers/solutions/?languageTags=mysql" }
    ]
  },

  "lc-184-dept-highest-salary": {
    intuition: "Finding the top earner(s) within each group while keeping ties is the Top-1-Per-Group SQL pattern. Partitioning employees by `departmentId` and ranking by `salary DESC` with `DENSE_RANK()` (or `RANK()`) cleanly handles multiple employees tied for the highest salary.",
    steps: [
      "Brute Force Baseline: Use a correlated subquery `WHERE e.salary = (SELECT MAX(salary) FROM Employee WHERE departmentId = e.departmentId)` for every row.",
      "Key Insight: `DENSE_RANK() OVER (PARTITION BY e.departmentId ORDER BY e.salary DESC)` assigns rank `1` to every employee tied for the maximum salary in their department in a single pass.",
      "Optimal Algorithm: Join `Employee` with `Department` on `e.departmentId = d.id` inside a CTE, computing `DENSE_RANK() OVER (PARTITION BY e.departmentId ORDER BY e.salary DESC) AS rnk`. In the outer query, select `Department`, `Employee`, `Salary` `WHERE rnk = 1`.",
      "Edge Cases to Watch: Multiple employees tied for max salary in the same department (use `RANK()` or `DENSE_RANK()`, NEVER `ROW_NUMBER()`); departments with zero employees (INNER JOIN naturally excludes them); duplicate employee names in the same department."
    ],
    trace: "Dept IT: Max(90k), Jim(90k), Randy(85k) | Dept Sales: Henry(80k), Sam(60k)\nPartitioned DENSE_RANK by salary DESC:\n- IT:    Max (90k) rnk=1, Jim (90k) rnk=1, Randy (85k) rnk=2\n- Sales: Henry (80k) rnk=1, Sam (60k) rnk=2\nFilter rnk = 1 -> (IT, Max, 90k), (IT, Jim, 90k), (Sales, Henry, 80k).",
    youtube: [
      { title: "TechTFQ: RANK vs DENSE_RANK vs ROW_NUMBER in SQL", url: "https://www.youtube.com/results?search_query=TechTFQ+RANK+DENSE_RANK+ROW_NUMBER+SQL" },
      { title: "Ankit Bansal: Department Highest Salary SQL Pattern", url: "https://www.youtube.com/results?search_query=Ankit+Bansal+department+highest+salary+SQL+LeetCode+184" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/184" },
      { title: "Mode SQL Tutorial: Window Functions (Free)", url: "https://mode.com/sql-tutorial/sql-window-functions/" },
      { title: "SQLite Window Functions Reference (Free)", url: "https://www.sqlite.org/windowfunctions.html" },
      { title: "LeetCode Community SQL Solutions (Free)", url: "https://leetcode.com/problems/department-highest-salary/solutions/?languageTags=mysql" }
    ]
  },

  // ===================== WEEK 4 =====================

  "lc-78-subsets": {
    intuition: "Generating the power set of `n` distinct elements is a binary decision tree: for each element, you either include it or skip it. Walking this tree with DFS backtracking (or iteratively doubling the result list for each element) visits all `2^n` subsets without duplicates.",
    steps: [
      "Brute Force Baseline: Iterate bitmasks from `0` to `(1 << n) - 1` and rebuild each subset by checking every bit in O(n * 2^n) time.",
      "Key Insight: At index `i`, branching into 'include `nums[i]`' and 'exclude `nums[i]`' (or looping `j` from `start` to `n-1` and recording `path[:]` at every node) naturally explores each subset exactly once.",
      "Optimal Algorithm: Maintain a mutable `path` list and call `dfs(start)`. Record a copy `path[:]` on entry, then for `j` in `range(start, len(nums))`, append `nums[j]`, recurse `dfs(j + 1)`, and pop `nums[j]` to backtrack. Time O(n * 2^n) to copy all subsets, recursion stack O(n).",
      "Edge Cases to Watch: Forgetting to copy `path` (`path.copy()` or `path[:]`) before appending to `res`, which leaves all entries empty at the end; empty subset `[]` must be included; single-element array `[0]` -> `[[], [0]]`."
    ],
    trace: "Input: nums = [1, 2]\ndfs(0), path=[] -> record []\n- j=0 (1): path=[1] -> dfs(1) -> record [1]\n  - j=1 (2): path=[1,2] -> dfs(2) -> record [1,2]\n  - pop 2 -> path=[1]\n- pop 1 -> path=[]\n- j=1 (2): path=[2] -> dfs(2) -> record [2]\n- pop 2 -> path=[]\nResult: [[], [1], [1,2], [2]].",
    youtube: [
      { title: "NeetCode: Subsets (Backtracking Decision Tree)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+78+Subsets+python" },
      { title: "Backtracking Template for Subsets & Combinations", url: "https://www.youtube.com/results?search_query=LeetCode+78+Subsets+backtracking+template+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/78" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/subsets/solutions/?languageTags=python3" }
    ]
  },

  "lc-39-combination-sum": {
    intuition: "Finding all unique combinations that sum to `target` with unlimited reuse is a backtracking tree with two key twists: you stay at index `i` when you pick `candidates[i]` (allowing reuse), and you only move forward to `i + 1` (preventing duplicate permutations like `[2, 3]` and `[3, 2]`).",
    steps: [
      "Brute Force Baseline: Try every candidate at every step without a `start` index, then deduplicate combinations by sorting and storing them in a set.",
      "Key Insight: Passing a `start` index enforces non-decreasing index order, which eliminates permutation duplicates automatically. Sorting `candidates` first lets you prune the entire remaining loop the moment `candidates[j] > remaining`.",
      "Optimal Algorithm: Sort `candidates`. Define `dfs(start, remaining, path)`. Base case: if `remaining == 0`, append `path[:]` and return. Loop `j` from `start` to `n - 1`: if `candidates[j] > remaining`, break; append `candidates[j]`, recurse `dfs(j, remaining - candidates[j], path)` (note `j`, not `j + 1`), then pop.",
      "Edge Cases to Watch: No combination sums to `target` -> return `[]`; `candidates` unsorted in input; single candidate that divides `target` cleanly; forgetting to copy `path` on hit."
    ],
    trace: "Input: candidates = [2, 3, 6], target = 7\ndfs(0, rem=7, path=[]):\n- pick 2 -> dfs(0, rem=5, [2])\n  - pick 2 -> dfs(0, rem=3, [2,2])\n    - pick 2 -> rem=1 (< 2, prune)\n    - pick 3 -> rem=0 -> HIT [2,2,3]!\n  - pick 3 -> dfs(1, rem=2, [2,3]) -> 3 > 2, prune\n- pick 3 -> dfs(1, rem=4, [3]) -> pick 3 -> rem=1, prune\n- pick 6 -> rem=1, prune\nResult: [[2,2,3]].",
    youtube: [
      { title: "NeetCode: Combination Sum (Backtracking Tree)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+39+Combination+Sum+python" },
      { title: "Combination Sum Pruning & Duplicate Avoidance", url: "https://www.youtube.com/results?search_query=LeetCode+39+Combination+Sum+backtracking+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/39" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/combination-sum/solutions/?languageTags=python3" }
    ]
  },

  "lc-79-word-search": {
    intuition: "Searching for a path-forming word in a 2D grid without reusing any cell is Graph DFS + Backtracking. Unlike Number of Islands (where visited cells stay sunk forever), here a cell used on a failed branch must be unmarked on unwind so another branch can still step through it.",
    steps: [
      "Brute Force Baseline: Generate all simple paths of length `len(word)` from every cell and compare strings.",
      "Key Insight: Match `word[k]` at cell `(r, c)` before exploring its 4 neighbors for `word[k + 1]`. Temporarily mark `board[r][c] = '#'` while exploring, then restore its original character on backtrack.",
      "Optimal Algorithm: For every cell `(r, c)` matching `word[0]`, launch `dfs(r, c, 0)`. Return `True` if `k == len(word)`. Return `False` if out of bounds or `board[r][c] != word[k]`. Mark visited, recurse on 4 directions with `k + 1`, restore the cell, and short-circuit `True` on first match. Optional pruning: check character frequency counts first and reverse `word` if the last char is rarer than the first.",
      "Edge Cases to Watch: 1x1 board matching a 1-letter word; word longer than `m * n` (immediately False); revisiting the same cell in a loop; forgetting to restore `board[r][c]` when a branch returns `False`."
    ],
    trace: "Board: [['A','B','C'], ['S','F','C'], ['A','D','E']], word = 'ABCC'\n- (0,0)='A' matches k=0 -> mark '#'\n  - (0,1)='B' matches k=1 -> mark '#'\n    - (0,2)='C' matches k=2 -> mark '#'\n      - (1,2)='C' matches k=3 -> k+1 == 4 -> return True!\n(If (1,2) had failed, restore (0,2)='C' and backtrack to try (1,1)='F'.)",
    youtube: [
      { title: "NeetCode: Word Search (Grid Backtracking DFS)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+79+Word+Search+python" },
      { title: "Word Search Backtracking & Pruning Tricks", url: "https://www.youtube.com/results?search_query=LeetCode+79+Word+Search+backtracking+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/79" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/word-search/solutions/?languageTags=python3" }
    ]
  },

  "lc-198-house-robber": {
    intuition: "At every house `i`, you face a binary choice with an adjacency constraint: either rob house `i` (adding `nums[i]` to the best haul up to `i - 2`) or skip house `i` (carrying forward the best haul up to `i - 1`). Because each state only depends on the previous two states, this is 1D DP collapsible to O(1) space.",
    steps: [
      "Brute Force Baseline: Recurse `rob(i) = max(rob(i-1), nums[i] + rob(i-2))` without memoization, taking O(2^n) time.",
      "Key Insight: Optimal substructure—knowing the best total for prefixes `0..i-2` and `0..i-1` is completely sufficient to decide house `i`.",
      "Optimal Algorithm: Maintain two rolling variables `prev2 = 0` (`dp[i-2]`) and `prev1 = 0` (`dp[i-1]`). For each `x` in `nums`, compute `curr = max(prev1, prev2 + x)`, then shift `prev2, prev1 = prev1, curr`. Return `prev1` in O(n) time and O(1) space.",
      "Edge Cases to Watch: Empty array -> 0; single house `[7]` -> 7; two houses `[2, 7]` -> 7; skipping TWO houses in a row (e.g., `[2, 1, 1, 2]` -> rob index 0 and 3 for 4, which `max(prev1, prev2 + x)` handles automatically)."
    ],
    trace: "Input: nums = [2, 7, 9, 3, 1]\nStart: prev2 = 0, prev1 = 0\n- x=2: curr = max(0, 0+2) = 2  -> prev2=0, prev1=2\n- x=7: curr = max(2, 0+7) = 7  -> prev2=2, prev1=7\n- x=9: curr = max(7, 2+9) = 11 -> prev2=7, prev1=11\n- x=3: curr = max(11, 7+3) = 11 -> prev2=11, prev1=11\n- x=1: curr = max(11, 11+1) = 12 -> prev2=11, prev1=12\nAnswer: 12.",
    youtube: [
      { title: "NeetCode: House Robber (1D DP to O(1) Space)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+198+House+Robber+python" },
      { title: "1D Dynamic Programming Intuition: House Robber", url: "https://www.youtube.com/results?search_query=LeetCode+198+House+Robber+dynamic+programming+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/198" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/house-robber/solutions/?languageTags=python3" }
    ]
  },

  "lc-322-coin-change": {
    intuition: "Greedy fails on arbitrary coin denominations (e.g., coins `[1, 3, 4]` for amount `6`: greedy picks `4+1+1 = 3` coins, while optimal is `3+3 = 2` coins). Instead, treat each amount `a` from `0` to `amount` as a subproblem: the fewest coins for `a` is `1 + min(dp[a - c])` across all usable coins `c`.",
    steps: [
      "Brute Force Baseline: Explore all combinations of coins recursively with DFS in exponential time O(amount^len(coins)).",
      "Key Insight: Unbounded Knapsack / 1D DP—once you know the minimum coins for every smaller amount `0 .. a-1`, trying every coin `c <= a` finds `dp[a]` in O(len(coins)) work.",
      "Optimal Algorithm: Allocate `dp = [amount + 1] * (amount + 1)` with `dp[0] = 0`. For `a` from `1` to `amount`, for each `c` in `coins`, if `c <= a`, set `dp[a] = min(dp[a], 1 + dp[a - c])`. Return `dp[amount]` if `dp[amount] <= amount` else `-1`. Time O(amount * len(coins)), space O(amount).",
      "Edge Cases to Watch: `amount == 0` -> return `0`; impossible amount (e.g., coins `[2]`, amount `3`) -> return `-1`; coin value larger than `amount`; using a sentinel like `amount + 1` instead of `float('inf')` keeps integer arithmetic clean."
    ],
    trace: "Input: coins = [1, 3, 4], amount = 6\nInit: dp = [0, 7, 7, 7, 7, 7, 7]\n- a=1: c=1 -> dp[1] = 1 + dp[0] = 1\n- a=2: c=1 -> dp[2] = 1 + dp[1] = 2\n- a=3: c=1->3, c=3->1+dp[0]=1 -> dp[3] = 1\n- a=4: c=1->2, c=3->2, c=4->1+dp[0]=1 -> dp[4] = 1\n- a=5: min(1+dp[4], 1+dp[2], 1+dp[1]) = 2 -> dp[5] = 2\n- a=6: min(1+dp[5]=3, 1+dp[3]=2, 1+dp[2]=3) = 2 -> dp[6] = 2.",
    youtube: [
      { title: "NeetCode: Coin Change (Bottom-Up 1D DP)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+322+Coin+Change+python" },
      { title: "Why Greedy Fails on Coin Change + DP Table Walkthrough", url: "https://www.youtube.com/results?search_query=LeetCode+322+Coin+Change+dynamic+programming+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/322" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/coin-change/solutions/?languageTags=python3" }
    ]
  },

  "lc-300-lis": {
    intuition: "The standard 1D DP defines `dp[i]` as the length of the longest strictly increasing subsequence ending at index `i` (O(n^2)). To reach O(n log n), flip the state: maintain a `tails` array where `tails[k]` is the smallest possible ending value of any increasing subsequence of length `k + 1`, which stays sorted so you can binary-search it.",
    steps: [
      "Brute Force Baseline: Generate all `2^n` subsequences and check which are strictly increasing.",
      "Key Insight: Keeping the smallest tail for each subsequence length is strictly better because a smaller tail allows more future elements to extend it. Since `tails` is strictly increasing, `bisect_left(tails, x)` finds the exact slot to replace or extend.",
      "Optimal Algorithm: Initialize `tails = []`. For each `x` in `nums`, find `idx = bisect_left(tails, x)`. If `idx == len(tails)`, append `x` (we found a longer subsequence); otherwise overwrite `tails[idx] = x` (improving the tail of length `idx + 1`). Return `len(tails)` in O(n log n) time, O(n) space.",
      "Edge Cases to Watch: Strictly increasing means duplicates must NOT extend—use `bisect_left`, NOT `bisect_right`; `tails` stores the correct LENGTH, not necessarily a valid actual subsequence; all decreasing array returns 1; negative numbers."
    ],
    trace: "Input: nums = [10, 9, 2, 5, 3, 7, 101, 18]\n- x=10: tails = [10]\n- x=9:  replace idx 0 -> tails = [9]\n- x=2:  replace idx 0 -> tails = [2]\n- x=5:  append -> tails = [2, 5]\n- x=3:  replace idx 1 -> tails = [2, 3]\n- x=7:  append -> tails = [2, 3, 7]\n- x=101: append -> tails = [2, 3, 7, 101]\n- x=18: replace idx 3 -> tails = [2, 3, 7, 18]\nAnswer: len(tails) = 4.",
    youtube: [
      { title: "NeetCode: Longest Increasing Subsequence (DP + Binary Search)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+300+Longest+Increasing+Subsequence+python" },
      { title: "Patience Sorting / Tails Array O(n log n) Explained", url: "https://www.youtube.com/results?search_query=LeetCode+300+LIS+binary+search+patience+sorting+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/300" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/longest-increasing-subsequence/solutions/?languageTags=python3" }
    ]
  },

  "lc-139-word-break": {
    intuition: "Asking whether a string can be segmented into dictionary words is a prefix-reachability problem. If prefix `s[:j]` is segmentable (`dp[j] == True`) and the remaining slice `s[j:i]` is in `wordSet`, then prefix `s[:i]` is also segmentable.",
    steps: [
      "Brute Force Baseline: Recursively try every prefix split from index 0 without memoization, causing O(2^n) repeated work on overlapping prefixes like `'aaaa...b'`.",
      "Key Insight: Convert `wordDict` to a `set` for O(1) lookup, and notice you only need to check split points `j` within `max_word_len` characters behind `i`.",
      "Optimal Algorithm: Create `dp = [False] * (len(s) + 1)` with `dp[0] = True`. For `i` from `1` to `len(s)`, check `j` from `max(0, i - max_len)` to `i - 1`: if `dp[j]` and `s[j:i] in wordSet`, set `dp[i] = True` and break. Return `dp[len(s)]`. Time O(n * max_len^2) (or O(n * m * k) checking each word).",
      "Edge Cases to Watch: Reusing the same dictionary word multiple times (allowed); overlapping prefixes where a greedy longest-match fails (e.g., `s = 'catsandog'` or `'aaaaaaa'` with `['aaaa', 'aaa']`); empty `wordDict`."
    ],
    trace: "Input: s = 'leetcode', wordDict = {'leet', 'code'}\ndp = [T, F, F, F, F, F, F, F, F] (len 9)\n- i=1..3: no matching word\n- i=4: j=0 -> dp[0]=T and s[0:4]='leet' in set -> dp[4] = T\n- i=5..7: no matching word\n- i=8: j=4 -> dp[4]=T and s[4:8]='code' in set -> dp[8] = T\nReturn dp[8] = True.",
    youtube: [
      { title: "NeetCode: Word Break (1D Dynamic Programming)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+139+Word+Break+python" },
      { title: "Word Break DP vs Memoized DFS Explained", url: "https://www.youtube.com/results?search_query=LeetCode+139+Word+Break+DP+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/139" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/word-break/solutions/?languageTags=python3" }
    ]
  },

  "lc-1143-lcs": {
    intuition: "Comparing two strings to align their longest shared subsequence is the flagship 2D DP pattern. At characters `text1[i]` and `text2[j]`, either they match—letting you advance both pointers diagonally and add 1—or they don't, forcing you to drop one character from either string and take the better subproblem.",
    steps: [
      "Brute Force Baseline: Recurse on `(i, j)` branching on mismatch without caching, taking O(2^(m+n)) time.",
      "Key Insight: Define `dp[i][j]` as the LCS length of `text1[:i]` and `text2[:j]`. If `text1[i-1] == text2[j-1]`, `dp[i][j] = 1 + dp[i-1][j-1]`; else `dp[i][j] = max(dp[i-1][j], dp[i][j-1])`.",
      "Optimal Algorithm: Allocate a `(m + 1) x (n + 1)` table of zeros (row 0 and col 0 represent empty prefixes). Fill row-by-row using the recurrence and return `dp[m][n]` in O(m * n) time. Space can be compressed to O(min(m, n)) using two 1D rows.",
      "Edge Cases to Watch: No characters in common -> return `0`; identical strings -> return `len(s)`; one string is a single character; off-by-one indexing between 1-based DP table and 0-based string indices."
    ],
    trace: "Input: text1 = 'ace', text2 = 'abcde'\nTable dp (rows='',a,c,e | cols='',a,b,c,d,e):\n- 'a' vs 'abcde': [0, 1, 1, 1, 1, 1]\n- 'c' vs 'abcde': [0, 1, 1, 2, 2, 2]  ('c'=='c' -> 1 + dp[a][b]=2)\n- 'e' vs 'abcde': [0, 1, 1, 2, 2, 3]  ('e'=='e' -> 1 + dp[c][d]=3)\nAnswer: dp[3][5] = 3.",
    youtube: [
      { title: "NeetCode: Longest Common Subsequence (2D DP Grid)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+1143+Longest+Common+Subsequence+python" },
      { title: "2D DP Table Walkthrough for LCS", url: "https://www.youtube.com/results?search_query=LeetCode+1143+Longest+Common+Subsequence+2D+DP+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/1143" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/longest-common-subsequence/solutions/?languageTags=python3" }
    ]
  },

  "drill-async-llm-client": {
    intuition: "Firing hundreds of LLM API calls sequentially is painfully slow, while firing them all at once triggers HTTP 429 rate-limit errors. Combining `asyncio.Semaphore` (to cap in-flight concurrency), `asyncio.gather` (to preserve exact input ordering), and an exponential-backoff retry loop gives you a production-grade async batch client.",
    steps: [
      "Brute Force Baseline: `await call_fn(p)` in a sequential `for` loop (no concurrency), or call `asyncio.gather(*(call_fn(p) for p in prompts))` with no semaphore or retries (overwhelms the API and fails on transient errors).",
      "Key Insight: Acquire the semaphore ONLY around the actual `await call_fn(prompt)` call, and release it BEFORE `await asyncio.sleep(delay)` during retry backoff—otherwise sleeping retries starve healthy prompts of concurrency slots.",
      "Optimal Algorithm: Return `[]` if `prompts` is empty. Create `sem = asyncio.Semaphore(max_concurrency)`. Define an inner `run_one(prompt)` coroutine that loops `attempt` from `0` to `max_retries`: enter `async with sem:` and `return await call_fn(prompt)`; on exception, if `attempt == max_retries`, re-raise, else sleep `base_delay * (2 ** attempt)` outside the semaphore. Run `await asyncio.gather(*(run_one(p) for p in prompts))`.",
      "Edge Cases to Watch: Empty `prompts` list -> `[]`; `max_retries = 0` (must still make 1 initial attempt); preserving exact input order even when faster prompts finish before slower ones; re-raising the last exception when all `1 + max_retries` attempts fail."
    ],
    trace: "prompts=[P0, P1, P2, P3], max_concurrency=2, max_retries=1, base_delay=0.01\n- t=0: P0 and P1 acquire sem (2/2 in flight); P2, P3 wait.\n- P1 fails attempt 0 -> releases sem -> sleeps 0.01s; P2 immediately acquires sem!\n- P0 finishes -> returns R0; P3 acquires sem.\n- P1 wakes up, acquires sem on attempt 1 -> succeeds with R1.\n- asyncio.gather returns [R0, R1, R2, R3] in exact input order.",
    youtube: [
      { title: "ArjanCodes: Python Asyncio Semaphore, Gather & Concurrency", url: "https://www.youtube.com/results?search_query=ArjanCodes+python+asyncio+semaphore+gather+concurrency" },
      { title: "Asyncio Rate Limiting & Exponential Backoff for LLM APIs", url: "https://www.youtube.com/results?search_query=python+asyncio+semaphore+retry+exponential+backoff+LLM" }
    ],
    articles: [
      { title: "Python Docs: asyncio Synchronization Primitives (Free)", url: "https://docs.python.org/3/library/asyncio-sync.html" },
      { title: "Python Docs: asyncio Coroutines & Tasks (Free)", url: "https://docs.python.org/3/library/asyncio-task.html" }
    ]
  },

  "lc-62-unique-paths": {
    intuition: "Since the robot can only move right or down, every cell `(r, c)` can only be entered from the cell directly above `(r-1, c)` or directly left `(r, c-1)`. That makes the number of paths to `(r, c)` simply the sum of those two neighbors—Pascal's triangle laid flat on a grid.",
    steps: [
      "Brute Force Baseline: DFS exploring right and down from `(0, 0)` without memoization, taking O(2^(m+n)) time.",
      "Key Insight: Every cell in the top row and left column has exactly 1 path (all rights or all downs). Every interior cell satisfies `dp[r][c] = dp[r-1][c] + dp[r][c-1]`.",
      "Optimal Algorithm: Use a 1D rolling row `row = [1] * n`. For each of the remaining `m - 1` rows, update `row[c] += row[c - 1]` from left to right (`c = 1 .. n - 1`). Return `row[-1]` in O(m * n) time and O(n) space. (Alternatively, combinatorics: `math.comb(m + n - 2, m - 1)` in O(min(m, n)) time.)",
      "Edge Cases to Watch: `m == 1` or `n == 1` -> answer is always `1`; updating the 1D row from left to right so `row[c - 1]` is the new left neighbor while `row[c]` is still the old top neighbor."
    ],
    trace: "Input: m = 3, n = 3\n- Row 0: [1, 1, 1]\n- Row 1: c=1 -> 1+1=2; c=2 -> 1+2=3 => [1, 2, 3]\n- Row 2: c=1 -> 2+1=3; c=2 -> 3+3=6 => [1, 3, 6]\nAnswer: row[-1] = 6.",
    youtube: [
      { title: "NeetCode: Unique Paths (2D DP & 1D Space Optimization)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+62+Unique+Paths+python" },
      { title: "Unique Paths: DP vs Combinatorics Visualized", url: "https://www.youtube.com/results?search_query=LeetCode+62+Unique+Paths+DP+combinatorics+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/62" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/unique-paths/solutions/?languageTags=python3" }
    ]
  },

  "lc-72-edit-distance": {
    intuition: "Transforming `word1` into `word2` with minimum inserts, deletes, and replaces is a 2D DP alignment over prefixes `word1[:i]` and `word2[:j]`. Whenever the trailing characters match, no operation is needed; when they differ, the three allowed edits map cleanly to three adjacent cells in the DP grid.",
    steps: [
      "Brute Force Baseline: Recursively try insert, delete, and replace at every mismatch without memoization, taking O(3^(m+n)) time.",
      "Key Insight: In `dp[i][j]` (distance from `word1[:i]` to `word2[:j]`): `dp[i-1][j] + 1` is Delete, `dp[i][j-1] + 1` is Insert, and `dp[i-1][j-1] + 1` is Replace. If `word1[i-1] == word2[j-1]`, copy `dp[i-1][j-1]` for free.",
      "Optimal Algorithm: Initialize a `(m + 1) x (n + 1)` table with base cases `dp[i][0] = i` (delete all `i` chars) and `dp[0][j] = j` (insert all `j` chars). Fill `i = 1..m`, `j = 1..n` using the recurrence and return `dp[m][n]` in O(m * n) time (or O(min(m, n)) space with rolling rows).",
      "Edge Cases to Watch: Either or both strings empty (`dp[0][n] = n`, `dp[m][0] = m`); identical strings -> 0; forgetting to initialize row 0 and column 0 to `0..n` and `0..m`."
    ],
    trace: "Input: word1 = 'cat', word2 = 'cut'\nBase: row0 = [0,1,2,3], col0 = [0,1,2,3]\n- i=1 ('c'): vs 'c' match->0; 'u'->1; 't'->2 => [1, 0, 1, 2]\n- i=2 ('a'): vs 'c'->1; 'u' replace->1+dp[1][1]=1; 't'->2 => [2, 1, 1, 2]\n- i=3 ('t'): vs 'c'->2; 'u'->2; 't' match->dp[2][2]=1 => [3, 2, 2, 1]\nAnswer: dp[3][3] = 1 (replace 'a'->'u').",
    youtube: [
      { title: "NeetCode: Edit Distance (Levenshtein 2D DP)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+72+Edit+Distance+python" },
      { title: "Edit Distance Operations Mapped to DP Grid", url: "https://www.youtube.com/results?search_query=LeetCode+72+Edit+Distance+Levenshtein+DP+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/72" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/edit-distance/solutions/?languageTags=python3" }
    ]
  },

  "lc-380-insert-delete-getrandom": {
    intuition: "A hash set gives O(1) insert and delete but cannot pick a uniform random element in O(1); a dynamic array gives O(1) random indexing but O(n) middle deletion. Pairing BOTH—a list `arr` plus a hash map `val -> index`—and using the swap-with-last trick on removal achieves true O(1) for all three operations.",
    steps: [
      "Brute Force Baseline: Store elements in a Python `set` and call `random.choice(list(s))` on `getRandom()`, which costs O(n) time per call.",
      "Key Insight: Deleting from the end of a list is O(1). To delete an element at `idx`, overwrite `arr[idx]` with `last = arr[-1]`, update `pos[last] = idx`, pop the end of `arr`, and delete `val` from `pos`.",
      "Optimal Algorithm: Maintain `arr = []` and `pos = {}`. On `insert(val)`: if `val in pos`, return False; else set `pos[val] = len(arr)`, append `val`, return True. On `remove(val)`: if `val not in pos`, return False; swap `val` with `arr[-1]` (updating `pos[last] = idx` BEFORE deleting `pos[val]`), pop `arr`, return True. On `getRandom()`: return `random.choice(arr)`.",
      "Edge Cases to Watch: Removing the LAST element in `arr` (when `val == last`, updating `pos[last] = idx` MUST happen before `del pos[val]`, otherwise you accidentally re-insert `val` into `pos`); removing from a 1-element set; inserting an already-present value."
    ],
    trace: "Ops: insert(10), insert(20), insert(30), remove(20)\n- insert(10): arr=[10], pos={10:0}\n- insert(20): arr=[10,20], pos={10:0, 20:1}\n- insert(30): arr=[10,20,30], pos={10:0, 20:1, 30:2}\n- remove(20): idx=1, last=30 -> arr[1]=30, pos[30]=1, arr.pop(), del pos[20]\n  State: arr=[10,30], pos={10:0, 30:1}. getRandom() picks uniformly from arr.",
    youtube: [
      { title: "NeetCode: Insert Delete GetRandom O(1) (Swap-with-Last)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+380+Insert+Delete+GetRandom+O1+python" },
      { title: "Array + HashMap O(1) Design Pattern", url: "https://www.youtube.com/results?search_query=LeetCode+380+Insert+Delete+GetRandom+python+swap+last" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/380" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/insert-delete-getrandom-o1/solutions/?languageTags=python3" }
    ]
  },

  "lc-297-serialize-deserialize-tree": {
    intuition: "A single traversal like preorder normally cannot uniquely reconstruct a binary tree—UNLESS you explicitly emit null sentinel markers (like `'#'`) for empty children. With null markers included, every subtree's boundary is self-delimiting, so preorder DFS (or level-order BFS) encodes and decodes in linear O(n) time.",
    steps: [
      "Brute Force Baseline: Store both preorder and inorder traversals (fails when the tree has duplicate values) or index nodes like a complete binary heap (explodes to O(2^n) space on skewed trees).",
      "Key Insight: In preorder with null sentinels (`val, left..., right...`), the decoder simply consumes tokens from a shared iterator: `'#'` returns `None`, and any number builds `TreeNode(int(tok))` followed by recursively building `.left` then `.right`.",
      "Optimal Algorithm: `serialize(root)`: run preorder DFS appending `str(node.val)` or `'#'` for `None`, then join with `','`. `deserialize(data)`: split on `','` into an iterator `it = iter(tokens)` and run recursive `build()` that reads `next(it)`—if `'#'` return `None`, else create node, set `node.left = build()`, `node.right = build()`, return `node`. Time O(n), space O(n).",
      "Edge Cases to Watch: Empty tree (`root is None` -> `'#'` -> `None`); negative multi-digit node values (must split on delimiter, not characters); duplicate values in the tree; deeply skewed tree (BFS avoids Python recursion limit if depth > 1000)."
    ],
    trace: "Tree: root=1, left=2, right=3 (3 has left=4, right=5)\nSerialize (preorder): '1,2,#,#,3,4,#,#,5,#,#'\nDeserialize (iterator consumes left-to-right):\n- '1' -> Node(1)\n  - left: '2' -> Node(2); left '#', right '#' -> returns Node(2)\n  - right: '3' -> Node(3)\n    - left: '4', '#', '#' -> Node(4)\n    - right: '5', '#', '#' -> Node(5)\nReturns reconstructed Node(1).",
    youtube: [
      { title: "NeetCode: Serialize and Deserialize Binary Tree (Preorder DFS)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+297+Serialize+and+Deserialize+Binary+Tree+python" },
      { title: "Preorder vs BFS Tree Serialization Explained", url: "https://www.youtube.com/results?search_query=LeetCode+297+Serialize+Deserialize+Binary+Tree+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/297" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/solutions/?languageTags=python3" }
    ]
  },

  "drill-rate-limiter": {
    intuition: "A Token Bucket allows short bursts up to `capacity` while enforcing a long-term average of `refill_rate` tokens per second. Instead of running a background timer to drip tokens into every user's bucket, you compute refills lazily on each `allow(key, now, cost)` call using elapsed time `(now - last_ts) * refill_rate`.",
    steps: [
      "Brute Force Baseline: Maintain a background thread ticking every millisecond to add tokens to all active keys, or store a timestamp log of every request (high memory for high-rate keys).",
      "Key Insight: Lazy refill needs only TWO floats per key—`(tokens, last_ts)`—achieving O(1) time and O(1) memory per key with exact continuous-time precision.",
      "Optimal Algorithm: Store a dict `buckets[key] = (tokens, last_ts)`. On `allow(key, now, cost)`: if `key` is unseen, initialize `tokens = capacity`, `last_ts = now`. Otherwise compute `elapsed = max(0.0, now - last_ts)`, update `tokens = min(capacity, tokens + elapsed * refill_rate)`, and `last_ts = max(last_ts, now)`. If `tokens + 1e-12 >= cost`, subtract `cost` (clamped at `0.0`), save state, and return `True`; else save refilled state and return `False`.",
      "Edge Cases to Watch: Out-of-order / non-monotonic timestamps (`now < last_ts` must NOT subtract tokens or move `last_ts` backwards); floating-point rounding like `0.9999999999999999 >= 1.0` (use `1e-12` tolerance); `cost > capacity` (always denied without deducting); rejected calls must NOT deduct tokens."
    ],
    trace: "Init: capacity = 5.0, refill_rate = 1.0/sec\n- allow('u1', t=0.0, cost=3): unseen -> tokens=5.0 >= 3 -> deduct -> tokens=2.0, last=0.0 -> True\n- allow('u1', t=1.0, cost=4): refill +1.0 -> tokens=3.0 < 4 -> deny (no deduct), tokens=3.0, last=1.0 -> False\n- allow('u1', t=3.5, cost=4): refill +2.5 -> min(5.0, 5.5)=5.0 >= 4 -> deduct -> tokens=1.0, last=3.5 -> True.",
    youtube: [
      { title: "ByteByteGo: Rate Limiting Algorithms (Token Bucket vs Sliding Window)", url: "https://www.youtube.com/results?search_query=ByteByteGo+rate+limiter+token+bucket+sliding+window" },
      { title: "Token Bucket Rate Limiter Design & Python Implementation", url: "https://www.youtube.com/results?search_query=token+bucket+rate+limiter+system+design+python" }
    ],
    articles: [
      { title: "Redis Glossary: Rate Limiting Patterns (Free)", url: "https://redis.io/glossary/rate-limiting/" },
      { title: "Token Bucket Algorithm Reference (Free)", url: "https://en.wikipedia.org/wiki/Token_bucket" }
    ]
  },

  "lc-460-lfu-cache": {
    intuition: "LFU evicts the least-frequently used key, breaking ties by least-recently used (LRU)—which is a 2-level priority system. By grouping keys by frequency into per-frequency doubly linked lists (or `OrderedDict`s) and tracking `min_freq`, every `get` and `put` promotes a key from bucket `f` to bucket `f + 1` in O(1) time.",
    steps: [
      "Brute Force Baseline: Store `(value, freq, timestamp)` in a hash map and scan all keys on eviction in O(capacity) time, or use a min-heap for O(log capacity).",
      "Key Insight: Frequencies only ever increase by +1 on access (or start at 1 on insert). Therefore `min_freq` only changes in two moments: it resets to `1` on a new insert, and increments by `+1` when the last key in `freq_buckets[min_freq]` is promoted.",
      "Optimal Algorithm: Maintain `key_to_val_freq[key] = (val, freq)`, `freq_buckets[freq] = OrderedDict()`, and `min_freq = 0`. Helper `_touch(key)` removes `key` from `freq_buckets[f]`, increments `min_freq` if `f == min_freq` and bucket `f` is now empty, and inserts `key` into `freq_buckets[f + 1]`. On `put` of a new key when full, pop the oldest item (`last=False`) from `freq_buckets[min_freq]`, delete it from `key_to_val_freq`, insert the new key at freq 1, and set `min_freq = 1`.",
      "Edge Cases to Watch: `capacity == 0` (`put` is a no-op, `get` always returns `-1`); updating an EXISTING key via `put` must update its value AND increment its frequency without triggering eviction; promoting the only key at `min_freq` must advance `min_freq`."
    ],
    trace: "capacity = 2\n- put(1, 1): f1={1}, min_freq=1\n- put(2, 2): f1={1, 2}, min_freq=1\n- get(1) -> 1: move 1 to f2 -> f1={2}, f2={1}, min_freq=1\n- put(3, 3): full! evict oldest in f1 (key 2) -> f1={3}, f2={1}, min_freq=1\n- get(2) -> -1; get(3) -> 3: move 3 to f2 -> f1={}, min_freq becomes 2, f2={1, 3}.",
    youtube: [
      { title: "NeetCode: LFU Cache (O(1) Doubly Linked Lists + Hash Maps)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+460+LFU+Cache+python" },
      { title: "LFU Cache Data Structures Visualized", url: "https://www.youtube.com/results?search_query=LeetCode+460+LFU+Cache+O1+OrderedDict+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/460" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/lfu-cache/solutions/?languageTags=python3" }
    ]
  },

  "lc-355-design-twitter": {
    intuition: "Fetching the 10 most recent tweets across a user and everyone they follow is identical to Merge K Sorted Lists—where each followed user's tweet history is already sorted by timestamp. Instead of scanning every tweet ever posted, pull only from the latest end of each followee's list using a Max-Heap.",
    steps: [
      "Brute Force Baseline: Store all tweets in one global list and walk backwards until 10 tweets from the user or their followees are found (slow if the user follows few people on a busy platform).",
      "Key Insight: Each user's tweets are appended in strictly increasing global `time`. Pushing just the most recent tweet of each followee (plus the user themselves) into a Max-Heap of size `F` lets you extract the top 10 in O(F + 10 log F) time.",
      "Optimal Algorithm: Maintain a monotonic counter `time`, `tweets[userId] = [(time, tweetId), ...]`, and `following[userId] = set()`. On `getNewsFeed(userId)`, seed a max-heap with the last tweet `(neg_time, tweetId, author, idx)` for `userId` and each followee who has tweets. Pop up to 10 times; each time you pop `(t, tid, author, idx)`, if `idx > 0`, push the author's previous tweet at `idx - 1`.",
      "Edge Cases to Watch: A user always sees their own tweets even without calling `follow(u, u)`; `unfollow(u, u)` should NOT remove `u`'s own tweets from their feed; unfollowing someone not currently followed (`set.discard`, not `remove`); user with 0 tweets or 0 followees."
    ],
    trace: "User 1 follows User 2.\nTweets: U1=[(t1, 5), (t3, 7)], U2=[(t2, 6)]\ngetNewsFeed(1): heap seeded with [(-3, 7, U1, idx=1), (-2, 6, U2, idx=0)]\n- Pop (-3, 7, U1, 1) -> feed=[7]; idx>0 so push (-1, 5, U1, 0)\n- Pop (-2, 6, U2, 0) -> feed=[7, 6]; idx==0 (done with U2)\n- Pop (-1, 5, U1, 0) -> feed=[7, 6, 5]; heap empty\nResult: [7, 6, 5].",
    youtube: [
      { title: "NeetCode: Design Twitter (Merge K Sorted Lists + Heap)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+355+Design+Twitter+python" },
      { title: "Design Twitter Object-Oriented & Heap Walkthrough", url: "https://www.youtube.com/results?search_query=LeetCode+355+Design+Twitter+heap+python" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/355" },
      { title: "LeetCode Community Python Solutions (Free)", url: "https://leetcode.com/problems/design-twitter/solutions/?languageTags=python3" }
    ]
  },

  "drill-react-agent-loop": {
    intuition: "A ReAct agent is a bounded state machine cycling through Reason -> Act (tool call) -> Observe -> Repeat until the LLM emits a final answer or hits `max_steps`. The key to production reliability is turning tool errors—malformed JSON, unknown tool names, schema mismatches, and tool exceptions—into structured observation messages so the LLM can self-correct on the next turn instead of crashing the loop.",
    steps: [
      "Brute Force Baseline: Directly call `tools[name](**args)` inside a `while True` loop—vulnerable to infinite loops, hallucinated tool names, bad argument types, and uncaught exceptions.",
      "Key Insight: Separate fatal protocol failures (LLM raises an exception or returns an invalid action structure -> immediately return `status: 'error'`) from recoverable tool failures (bad JSON args, unknown tool, schema violation, tool exception -> append an error observation and continue the loop).",
      "Optimal Algorithm: Start `messages = [{'role': 'user', 'content': query}]` and loop `step` from `1` to `max_steps`. Call `llm_fn(messages)` inside try/except. Handle `'final'` by returning `ok`; handle `'tool_call'` by parsing string JSON args if needed, verifying tool existence, validating required keys and strict Python types (remembering `isinstance(True, int)` is True in Python, so explicitly reject `bool` for `int`/`float`!), executing the tool inside try/except, and appending the observation. After the loop, return `status: 'max_steps'`.",
      "Edge Cases to Watch: Python's `isinstance(True, int) == True` gotcha when validating `'int'` and `'float'`; `arguments` arriving as a JSON string vs already-parsed `dict` vs non-dict JSON like `[1, 2]`; `llm_fn` returning `None` or unknown `type`; exhausting `max_steps` without a final answer."
    ],
    trace: "query='What is 6*7?', max_steps=3\n- Step 1: llm_fn -> {'type':'tool_call', 'name':'mul', 'arguments':'{\"a\": 6, \"b\": \"bad\"}'}\n  - JSON parses ok, schema expects 'b': int -> FAILS validation!\n  - Append {'role':'observation', 'name':'mul', 'error':'...'}, continue.\n- Step 2: llm_fn sees error, retries {'a': 6, 'b': 7} -> valid -> mul(6,7)=42\n  - Append {'role':'observation', 'name':'mul', 'result':42}.\n- Step 3: llm_fn -> {'type':'final', 'content':'42'} -> return {'status':'ok', 'answer':'42', 'steps':3}.",
    youtube: [
      { title: "AI Jason: Building Reliable ReAct & Tool-Calling Agents", url: "https://www.youtube.com/results?search_query=AI+Jason+ReAct+agent+tool+calling+loop+python" },
      { title: "ReAct Prompting & Agent Loop From Scratch in Python", url: "https://www.youtube.com/results?search_query=ReAct+agent+from+scratch+python+tool+calling" }
    ],
    articles: [
      { title: "Anthropic: Building Effective Agents (Free)", url: "https://www.anthropic.com/engineering/building-effective-agents" },
      { title: "ReAct Paper — Yao et al. (arXiv, Free)", url: "https://arxiv.org/abs/2210.03629" }
    ]
  },

  "drill-inverted-index": {
    intuition: "Scanning every document for a keyword takes O(total corpus words), so search engines invert the mapping: `term -> {doc_id: [positions]}`. Storing exact 0-based token positions turns `AND`/`OR` queries into fast set intersections/unions and turns exact phrase queries into checking whether consecutive tokens appear at adjacent positions `p, p+1, p+2`.",
    steps: [
      "Brute Force Baseline: Store raw document strings in a dict and run substring/regex scans across every document on every query.",
      "Key Insight: Keeping a forward map `doc_terms[doc_id] -> set[str]` alongside the inverted map `index[term][doc_id] -> list[int]` makes `remove_document` and document re-indexing O(unique terms in doc) instead of scanning the entire vocabulary.",
      "Optimal Algorithm: On `add_document(doc_id, text)`, first call `remove_document(doc_id)` to cleanly replace stale entries, tokenize with lowercase alphanumeric regex, and record each token's 0-based positions. For `search_and`, intersect posting doc sets (starting from the smallest posting list); for `search_or`, union them. For `search_phrase`, intersect doc sets for all phrase tokens first, then in each candidate doc check if any starting position `p` of `tokens[0]` has `p + k` in `pos_sets[k]` for all `k`.",
      "Edge Cases to Watch: Re-adding an existing `doc_id` with completely different text (must clean up old tokens and prune empty term entries); removing a non-existent `doc_id` (no-op); empty `terms` or empty/punctuation-only `phrase` -> `[]`; repeated words inside a phrase like `'to be or not to be'`; always returning sorted `doc_id` lists."
    ],
    trace: "Docs: 1='fast fox jumps', 2='fox fast jumps'\nIndex: fast->{1:[0], 2:[1]}, fox->{1:[1], 2:[0]}, jumps->{1:[2], 2:[2]}\n- search_and(['fast','fox']) -> {1,2} & {1,2} -> [1, 2]\n- search_phrase('fast fox'):\n  - Candidates containing both: {1, 2}\n  - Doc 1: 'fast' at 0, 'fox' has 0+1=1 -> MATCH!\n  - Doc 2: 'fast' at 1, 'fox' has {0} (no 2) -> no\n  Result: [1].",
    youtube: [
      { title: "ByteByteGo: How Search Engines & Inverted Indexes Work", url: "https://www.youtube.com/results?search_query=ByteByteGo+inverted+index+search+engine+explained" },
      { title: "Positional Inverted Index & Phrase Queries Explained", url: "https://www.youtube.com/results?search_query=positional+inverted+index+phrase+query+python" }
    ],
    articles: [
      { title: "Pinecone: Lexical & Hybrid Search Guide (Free)", url: "https://www.pinecone.io/learn/hybrid-search-intro/" },
      { title: "VisuAlgo: Data Structures & Hashing Visuals (Free)", url: "https://visualgo.net/en" }
    ]
  },

  "drill-semantic-cache": {
    intuition: "Exact-match caches miss semantically identical LLM prompts like 'reset password' vs 'how do I change my password'. A Semantic Cache compares incoming query embeddings via cosine similarity against cached embeddings, returning the best match above `threshold` while using an `OrderedDict` to maintain O(1) LRU recency and eviction.",
    steps: [
      "Brute Force Baseline: Store cache entries in a plain list without eviction (unbounded memory) or sort by last-used timestamp on every eviction (O(n log n)).",
      "Key Insight: Python's `OrderedDict` gives O(1) `move_to_end(key)` on cache hits/puts and O(1) `popitem(last=False)` to evict the least-recently-used entry when capacity is exceeded.",
      "Optimal Algorithm: Store `OrderedDict` mapping `key -> (embedding, value)`. On `put(key, emb, val)`: if `capacity <= 0`, return; insert/update `key`, `move_to_end(key)`, and if `len > capacity`, `popitem(last=False)`. On `get(query_emb)`: scan all cached entries computing cosine similarity (`0.0` if either norm is 0), track `(best_sim, best_key)`; if `best_key is not None` and `best_sim >= threshold`, call `move_to_end(best_key)` and return its `value`, else return `None`.",
      "Edge Cases to Watch: `capacity <= 0` (always empty, `get` returns `None`); zero-norm query or cached embedding (guard against division by zero -> similarity `0.0`); cache hit MUST refresh recency via `move_to_end` so the hit entry isn't evicted next; updating an existing `key` via `put` should not trigger eviction if already within capacity."
    ],
    trace: "capacity = 2, threshold = 0.85\n- put('k1', [1, 0], 'ans1') -> order: [k1]\n- put('k2', [0, 1], 'ans2') -> order: [k1, k2]\n- get([0.95, 0.05]): sim(k1)=0.998 >= 0.85, sim(k2)=0.05 -> HIT 'ans1', refresh k1 -> order: [k2, k1]\n- put('k3', [-1, 0], 'ans3'): full! evict LRU 'k2' -> order: [k1, k3]\n- get([0, 1]): max sim = 0.0 < 0.85 -> MISS (None).",
    youtube: [
      { title: "James Briggs: Semantic Caching for LLMs Explained", url: "https://www.youtube.com/results?search_query=James+Briggs+semantic+cache+LLM+embeddings+python" },
      { title: "NeetCode: LRU Cache (OrderedDict / Doubly Linked List)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+146+LRU+Cache+python" }
    ],
    articles: [
      { title: "Pinecone: Vector Similarity & Hybrid Search (Free)", url: "https://www.pinecone.io/learn/hybrid-search-intro/" },
      { title: "AlgoMonster: LRU Cache Visual Guide (Free)", url: "https://algo.monster/liteproblems/146" }
    ]
  },

  "drill-dag-runner": {
    intuition: "Executing an async workflow DAG combines two classic ideas: Kahn's Topological Sort (to validate dependencies and reject cycles up front before any side-effecting node runs) and event-driven async scheduling (launching each node as an `asyncio.Task` the instant its own `indegree` drops to 0, without waiting for slower unrelated branches).",
    steps: [
      "Brute Force Baseline: Run nodes in topological order sequentially (no parallelism), or group into static BFS waves with `asyncio.gather` per wave (a single slow node in wave 1 unnecessarily blocks fast nodes in wave 2 whose own parents already finished).",
      "Key Insight: Validate all edges and run a dry Kahn's cycle check BEFORE scheduling any coroutine. Then launch all 0-indegree nodes immediately, and use `asyncio.wait(pending, return_when=FIRST_COMPLETED)` so whenever ANY task completes, you immediately decrement its children's indegrees and schedule newly ready children.",
      "Optimal Algorithm: Return `{}` for empty `nodes`. Verify every `dep in nodes` (else `ValueError`), build `children` adjacency list and `indegree` counts, and run a fast cycle check (raise `ValueError('Cycle detected')` if visited count != `len(nodes)`). Then start `asyncio.create_task` for all nodes with `indegree == 0`. Loop while `pending`: `done, pending = await asyncio.wait(pending, return_when=FIRST_COMPLETED)`, store each completed task's result (propagating any exception), decrement each child's indegree, and spawn a task for any child reaching 0.",
      "Edge Cases to Watch: Empty `nodes` dict -> `{}`; missing/unknown dependency ID -> `ValueError`; self-loop (`A` depends on `A`) or disconnected cycle -> `ValueError('Cycle detected')` raised BEFORE executing any `fn`; diamond DAG (`A->B, A->C, B&C->D`) passing `{dep_id: results[dep_id]}` cleanly to `D`."
    ],
    trace: "DAG: A(0.01s)->C, B(0.10s)->D (independent branches)\n1. Validate deps & Kahn cycle check -> 4/4 visited (valid DAG).\n2. Spawn ready tasks: pending = {Task(A), Task(B)}.\n3. At t=0.01s: A finishes FIRST! (B still running)\n   - results['A'] saved; indegree['C'] 1->0 -> immediately spawn Task(C)!\n4. C finishes at t=0.02s while B is still running.\n5. At t=0.10s: B finishes -> spawn Task(D) -> D finishes -> return all 4 results.",
    youtube: [
      { title: "ArjanCodes: Python Asyncio Tasks & Concurrent Pipelines", url: "https://www.youtube.com/results?search_query=ArjanCodes+python+asyncio+tasks+wait+pipeline" },
      { title: "DAG Workflow Execution & Topological Sort Explained", url: "https://www.youtube.com/results?search_query=DAG+workflow+scheduler+topological+sort+async+python" }
    ],
    articles: [
      { title: "CP-Algorithms: Topological Sort (Free)", url: "https://cp-algorithms.com/graph/topological-sort.html" },
      { title: "Python Docs: asyncio Synchronization & Tasks (Free)", url: "https://docs.python.org/3/library/asyncio-sync.html" }
    ]
  }
});
