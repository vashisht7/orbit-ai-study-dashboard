/* 30-Day AI Engineer Coding Checklist — Week 3 (Days 15–21): Heaps, Intervals, Graphs & DAGs */
window.PREP30_PROBLEMS = (window.PREP30_PROBLEMS || []).concat([
  /* ==================== DAY 15 ==================== */
  {
    id: "lc-215-kth-largest",
    lc: 215,
    lcSlug: "kth-largest-element-in-an-array",
    day: 15,
    week: 3,
    category: "LeetCode",
    topic: "Heap",
    diff: "Medium",
    title: "215. Kth Largest Element in an Array",
    statement: `Given an integer array \`nums\` and an integer \`k\`, return the \`k\`-th largest element in the array.

Note that it is the \`k\`-th largest element in the sorted order, **not** the \`k\`-th distinct element. Aim for better than \`O(n log n)\` when \`k << n\`.

**Example 1:**
\`nums = [3, 2, 1, 5, 6, 4], k = 2\` -> \`5\`

**Example 2:**
\`nums = [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4\` -> \`4\`

**Constraints:** \`1 <= k <= len(nums)\`.`,
    hints: [
      "Sorting takes O(n log n), which is a solid baseline, but you only need to track the top k elements.",
      "Maintain a min-heap of size at most k. Whenever the heap exceeds size k, pop the smallest element.",
      "After scanning all elements, the root of the size-k min-heap (`heap[0]`) is the k-th largest value."
    ],
    complexity: "Time: O(n log k) · Space: O(k)",
    fn: "find_kth_largest",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `import heapq
from typing import List


def find_kth_largest(nums: List[int], k: int) -> int:
    # Write your solution here
    pass
`,
    solution: `import heapq
from typing import List


def find_kth_largest(nums: List[int], k: int) -> int:
    heap: List[int] = []
    for num in nums:
        if len(heap) < k:
            heapq.heappush(heap, num)
        elif num > heap[0]:
            heapq.heapreplace(heap, num)
    return heap[0]
`,
    explanation: `### Approach: Bounded Min-Heap
Maintain a min-heap holding the \`k\` largest elements seen so far:
1. Push elements until the heap reaches size \`k\`.
2. For each subsequent element \`num\`, if \`num > heap[0]\`, replace the heap's minimum using \`heapq.heapreplace(heap, num)\` (faster than separate push + pop).
3. At the end, \`heap[0]\` is the smallest of the \`k\` largest elements — i.e., the \`k\`-th largest overall.

### Why a Min-Heap (Not a Max-Heap)?
A min-heap gives \`O(1)\` access to the *threshold* required to enter the top-\`k\` set. Evicting the smallest element keeps the heap size bounded at \`k\`.

### Complexity
- **Time:** \`O(n log k)\` — each of the \`n\` elements performs at most one \`O(log k)\` heap operation.
- **Space:** \`O(k)\` for the heap.

### Interview Follow-Up
- **Quickselect** achieves \`O(n)\` expected time and \`O(1)\` extra space, though worst-case is \`O(n^2)\` without randomized pivots (or median-of-medians).
- For streaming inputs where \`n\` is unbounded, the size-\`k\` min-heap is strictly preferable.`,
    tests: [
      { name: "Standard example", args: [[3, 2, 1, 5, 6, 4], 2], expected: 5 },
      { name: "With duplicates", args: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4 },
      { name: "Single element", args: [[42], 1], expected: 42 },
      { name: "All identical", args: [[7, 7, 7, 7], 2], expected: 7 },
      { name: "All negative numbers", args: [[-1, -5, -2, -8, -3], 3], expected: -3 },
      { name: "k = 1 (maximum)", args: [[10, -4, 99, 23, 0], 1], expected: 99 },
      { name: "k = n (minimum)", args: [[10, -4, 99, 23, 0], 5], expected: -4 },
      { name: "Already sorted ascending", args: [[1, 2, 3, 4, 5, 6, 7, 8], 3], expected: 6 },
      { name: "Mixed zeros and negatives", args: [[0, -1, 0, 2, -2, 1], 4], expected: 0 }
    ]
  },

  {
    id: "lc-295-median-data-stream",
    lc: 295,
    lcSlug: "find-median-from-data-stream",
    day: 15,
    week: 3,
    category: "LeetCode",
    topic: "Two Heaps",
    diff: "Hard",
    title: "295. Find Median from Data Stream",
    statement: `Design a data structure \`MedianFinder\` that supports adding integers from a data stream and finding the median of all elements seen so far:

- \`MedianFinder()\` initializes the object.
- \`addNum(num: int) -> None\` adds the integer \`num\` to the data structure.
- \`findMedian() -> float\` returns the median of all elements so far. If the count is even, return the average of the two middle values.

**Example:**
\`addNum(1)\`, \`addNum(2)\`, \`findMedian() -> 1.5\`, \`addNum(3)\`, \`findMedian() -> 2.0\``,
    hints: [
      "Split the numbers into two balanced halves: a lower half and an upper half.",
      "Use a max-heap (store negated values in Python's heapq) for the lower half and a min-heap for the upper half.",
      "Keep the invariant `len(low) == len(high)` or `len(low) == len(high) + 1`, with every element in `low` <= every element in `high`."
    ],
    complexity: "Time: O(log n) addNum, O(1) findMedian · Space: O(n)",
    fn: "MedianFinder",
    kind: "class",
    cmp: "approx",
    adapter: null,
    starter: `import heapq


class MedianFinder:
    def __init__(self) -> None:
        # Write your solution here
        pass

    def addNum(self, num: int) -> None:
        pass

    def findMedian(self) -> float:
        pass
`,
    solution: `import heapq


class MedianFinder:
    def __init__(self) -> None:
        self.low = []   # max-heap (negated values)
        self.high = []  # min-heap

    def addNum(self, num: int) -> None:
        heapq.heappush(self.low, -num)
        heapq.heappush(self.high, -heapq.heappop(self.low))
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def findMedian(self) -> float:
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (-self.low[0] + self.high[0]) / 2.0
`,
    explanation: `### Approach: Two Heaps (Max-Heap + Min-Heap)
Partition the stream into two halves:
- \`low\`: a **max-heap** (implemented by negating numbers in \`heapq\`) storing the smaller half.
- \`high\`: a **min-heap** storing the larger half.

### Balancing Invariant
On every \`addNum(num)\`:
1. Push \`num\` into \`low\`, then move \`low\`'s largest element into \`high\`. This guarantees \`max(low) <= min(high)\` without brittle branching.
2. If \`high\` now has more elements than \`low\`, move \`high\`'s smallest back to \`low\`.

Thus \`len(low)\` is always equal to \`len(high)\` or \`len(high) + 1\`.
- Odd count: median is \`-low[0]\`.
- Even count: median is \`(-low[0] + high[0]) / 2.0\`.

### Complexity
- **\`addNum\`:** \`O(log n)\` (at most 3 heap operations).
- **\`findMedian\`:** \`O(1)\`.
- **Space:** \`O(n)\`.

### Interview Follow-Up
If all values lie in \`[0, 100]\`, a fixed-size frequency array of length 101 gives \`O(1)\` \`addNum\` and \`O(1)\` \`findMedian\`.`,
    tests: [
      {
        name: "LeetCode example",
        init: [],
        ops: [["addNum", 1], ["addNum", 2], ["findMedian"], ["addNum", 3], ["findMedian"]],
        expected: [null, null, 1.5, null, 2.0]
      },
      {
        name: "Single element",
        init: [],
        ops: [["addNum", 5], ["findMedian"]],
        expected: [null, 5.0]
      },
      {
        name: "Strictly decreasing stream",
        init: [],
        ops: [["addNum", 10], ["findMedian"], ["addNum", 8], ["findMedian"], ["addNum", 6], ["findMedian"], ["addNum", 4], ["findMedian"]],
        expected: [null, 10.0, null, 9.0, null, 8.0, null, 7.0]
      },
      {
        name: "Strictly increasing stream",
        init: [],
        ops: [["addNum", 1], ["addNum", 2], ["addNum", 3], ["addNum", 4], ["findMedian"], ["addNum", 5], ["findMedian"]],
        expected: [null, null, null, null, 2.5, null, 3.0]
      },
      {
        name: "All negative numbers",
        init: [],
        ops: [["addNum", -1], ["findMedian"], ["addNum", -2], ["findMedian"], ["addNum", -3], ["findMedian"], ["addNum", -4], ["findMedian"]],
        expected: [null, -1.0, null, -1.5, null, -2.0, null, -2.5]
      },
      {
        name: "All duplicates",
        init: [],
        ops: [["addNum", 7], ["addNum", 7], ["findMedian"], ["addNum", 7], ["findMedian"]],
        expected: [null, null, 7.0, null, 7.0]
      },
      {
        name: "Alternating extremes",
        init: [],
        ops: [["addNum", 100], ["addNum", -100], ["findMedian"], ["addNum", 50], ["findMedian"], ["addNum", -50], ["findMedian"], ["addNum", 0], ["findMedian"]],
        expected: [null, null, 0.0, null, 50.0, null, 0.0, null, 0.0]
      },
      {
        name: "Unsorted with zeros",
        init: [],
        ops: [["addNum", 6], ["addNum", 10], ["addNum", 2], ["addNum", 6], ["addNum", 5], ["addNum", 0], ["findMedian"]],
        expected: [null, null, null, null, null, null, 5.5]
      }
    ]
  },

  /* ==================== DAY 16 ==================== */
  {
    id: "lc-621-task-scheduler",
    lc: 621,
    lcSlug: "task-scheduler",
    day: 16,
    week: 3,
    category: "LeetCode",
    topic: "Heap / Greedy",
    diff: "Medium",
    title: "621. Task Scheduler",
    statement: `Given a list of CPU \`tasks\` (uppercase letters \`'A'..'Z'\`) and a non-negative cooldown interval \`n\`, return the **minimum number of CPU intervals** required to complete all tasks.

Each interval executes one task or stays idle. Identical tasks must be separated by at least \`n\` intervals.

**Example 1:**
\`tasks = ["A","A","A","B","B","B"], n = 2\` -> \`8\` (\`A -> B -> idle -> A -> B -> idle -> A -> B\`)

**Example 2:**
\`tasks = ["A","A","A","B","B","B"], n = 0\` -> \`6\``,
    hints: [
      "The most frequent task dictates the minimum skeleton of frames: `(max_freq - 1)` full cycles of length `(n + 1)`.",
      "How many tasks appear in the final partial frame? Every task that shares `max_freq`.",
      "When there are enough other tasks to fill all idle slots (or more), no idle time is needed and the answer is simply `len(tasks)`."
    ],
    complexity: "Time: O(N) · Space: O(1) (at most 26 task types)",
    fn: "least_interval",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `from collections import Counter
from typing import List


def least_interval(tasks: List[str], n: int) -> int:
    # Write your solution here
    pass
`,
    solution: `from collections import Counter
from typing import List


def least_interval(tasks: List[str], n: int) -> int:
    counts = Counter(tasks)
    max_freq = max(counts.values())
    max_count = sum(1 for c in counts.values() if c == max_freq)
    frame_slots = (max_freq - 1) * (n + 1) + max_count
    return max(len(tasks), frame_slots)
`,
    explanation: `### Approach: Greedy Frame Formula (and Heap Equivalence)
Let \`max_freq\` be the highest frequency among all tasks, and \`max_count\` be how many distinct tasks share that frequency.

1. Place the \`max_freq\` occurrences of the most frequent task(s) spaced \`n + 1\` apart. This creates \`max_freq - 1\` frames of width \`n + 1\`, plus a final row containing the \`max_count\` most frequent tasks:
   \`frame_slots = (max_freq - 1) * (n + 1) + max_count\`
2. Remaining tasks fill the empty slots inside those frames. If there are more tasks than \`frame_slots\`, we can expand frames without any idle time, so the minimum time is \`len(tasks)\`.
3. Therefore the exact answer is \`max(len(tasks), frame_slots)\`.

### Alternative: Max-Heap + Cooldown Queue Simulation
In an interview, you can also simulate tick-by-tick using a max-heap of remaining counts and a FIFO queue of \`(ready_time, remaining_count)\` in \`O(N log 26) = O(N)\`. The heap approach generalizes if you must output the actual schedule order.

### Complexity
- **Time:** \`O(N)\` to count tasks.
- **Space:** \`O(1)\` (bounded by 26 uppercase letters).`,
    tests: [
      { name: "Standard cooldown n=2", args: [["A", "A", "A", "B", "B", "B"], 2], expected: 8 },
      { name: "Zero cooldown", args: [["A", "A", "A", "B", "B", "B"], 0], expected: 6 },
      { name: "Larger cooldown n=3", args: [["A", "A", "A", "B", "B", "B"], 3], expected: 10 },
      { name: "Single task", args: [["A"], 5], expected: 1 },
      { name: "All identical tasks", args: [["A", "A", "A"], 2], expected: 7 },
      { name: "Enough variety to avoid idle", args: [["A", "A", "A", "B", "B", "B", "C", "D", "E", "F"], 2], expected: 10 },
      { name: "Three-way tie for max freq", args: [["A", "A", "B", "B", "C", "C"], 2], expected: 6 },
      { name: "Dominant task with fillers", args: [["A", "A", "A", "A", "B", "C", "D"], 2], expected: 10 },
      { name: "All distinct tasks", args: [["A", "B", "C", "D", "E"], 10], expected: 5 }
    ]
  },

  {
    id: "lc-973-k-closest-points",
    lc: 973,
    lcSlug: "k-closest-points-to-origin",
    day: 16,
    week: 3,
    category: "LeetCode",
    topic: "Heap",
    diff: "Medium",
    title: "973. K Closest Points to Origin",
    statement: `Given an array of \`points\` where \`points[i] = [x_i, y_i]\` represents a point on the X-Y plane and an integer \`k\`, return the \`k\` closest points to the origin \`(0, 0)\`.

Distance is Euclidean: \`sqrt(x^2 + y^2)\`. You may return the answer in **any order**.

**Example 1:**
\`points = [[1, 3], [-2, 2]], k = 1\` -> \`[[-2, 2]]\`

**Example 2:**
\`points = [[3, 3], [5, -1], [-2, 4]], k = 2\` -> \`[[3, 3], [-2, 4]]\``,
    hints: [
      "Comparing squared distances `x*x + y*y` avoids floating-point square roots while preserving exact ordering.",
      "Maintain a max-heap of size k (using negated squared distances) so the farthest of your k candidates is always at the root.",
      "Whenever a new point is closer than the heap root, replace the root with `heapq.heapreplace`."
    ],
    complexity: "Time: O(n log k) · Space: O(k)",
    fn: "k_closest",
    kind: "func",
    cmp: "unordered_rows",
    adapter: null,
    starter: `import heapq
from typing import List


def k_closest(points: List[List[int]], k: int) -> List[List[int]]:
    # Write your solution here
    pass
`,
    solution: `import heapq
from typing import List


def k_closest(points: List[List[int]], k: int) -> List[List[int]]:
    heap = []  # max-heap of (-dist_sq, idx)
    for i, (x, y) in enumerate(points):
        neg_d = -(x * x + y * y)
        if len(heap) < k:
            heapq.heappush(heap, (neg_d, i))
        elif neg_d > heap[0][0]:
            heapq.heapreplace(heap, (neg_d, i))
    return [points[i] for _, i in heap]
`,
    explanation: `### Approach: Bounded Max-Heap on Squared Distance
Because \`sqrt\` is strictly increasing on non-negative reals, \`x^2 + y^2\` ranks points identically to Euclidean distance with zero floating-point error.

1. Keep a max-heap of size \`k\` storing \`(-(x*x + y*y), index)\`.
2. Storing \`index\` breaks ties cleanly without comparing point lists.
3. If a new point has a smaller squared distance than the current worst candidate (\`neg_d > heap[0][0]\`), replace the root.

### Complexity
- **Time:** \`O(n log k)\`.
- **Space:** \`O(k)\`.

### Interview Follow-Up
In vector search / RAG, this exact pattern generalizes to top-\`k\` nearest-neighbor selection over candidate embeddings when \`k << n\`.`,
    tests: [
      { name: "Example 1", args: [[[1, 3], [-2, 2]], 1], expected: [[-2, 2]] },
      { name: "Example 2", args: [[[3, 3], [5, -1], [-2, 4]], 2], expected: [[3, 3], [-2, 4]] },
      { name: "Includes origin", args: [[[0, 0], [1, 1], [2, 2]], 1], expected: [[0, 0]] },
      { name: "k equals total points", args: [[[2, 1], [-1, -1], [0, 3]], 3], expected: [[2, 1], [-1, -1], [0, 3]] },
      { name: "All negative coordinates", args: [[[-5, -4], [-1, -2], [-3, -1], [-2, -2]], 2], expected: [[-1, -2], [-2, -2]] },
      { name: "Points on axes", args: [[[0, 5], [4, 0], [0, -2], [-3, 0]], 2], expected: [[0, -2], [-3, 0]] },
      { name: "Duplicate points", args: [[[1, 1], [1, 1], [3, 3], [2, 2]], 2], expected: [[1, 1], [1, 1]] },
      { name: "Larger candidate pool", args: [[[10, 10], [1, 2], [-2, 1], [0, 1], [5, 5], [-1, 0]], 2], expected: [[0, 1], [-1, 0]] }
    ]
  },

  {
    id: "drill-hybrid-rag-rrf",
    lc: null,
    lcSlug: null,
    day: 16,
    week: 3,
    category: "RAG",
    topic: "Hybrid Retrieval",
    diff: "Medium",
    title: "Drill: Hybrid Search (BM25 + Dense Vector + RRF)",
    statement: `Implement a pure-Python **Hybrid RAG Retriever** that combines lexical **Okapi BM25** with **Dense Cosine Similarity** using **Reciprocal Rank Fusion (RRF)**.

\`\`\`python
hybrid_search_rrf(docs, doc_embeddings, query_text, query_embedding, top_k=3, k_rrf=60) -> list[str]
\`\`\`

### Specification
1. **Inputs:**
   - \`docs\`: list of dicts \`{"id": str, "text": str}\`. If empty, return \`[]\`.
   - \`doc_embeddings\`: dict mapping \`doc_id -> list[float]\`.
   - \`query_text\`: query string; \`query_embedding\`: \`list[float]\`.
2. **Tokenization:** lowercase alphanumeric tokens via \`re.findall(r"[a-z0-9]+", text.lower())\`.
3. **BM25 Ranking** (\`k1 = 1.5, b = 0.75\`):
   - Let \`N = len(docs)\`, \`avgdl = sum(dl) / N\`.
   - For each token \`q\` in \`query_tokens\`, if \`df(q) > 0\`:
     - \`idf = math.log((N - df + 0.5) / (df + 0.5) + 1.0)\`
     - \`score += idf * (tf * (k1 + 1)) / (tf + k1 * (1 - b + b * dl / avgdl))\`
   - Sort all docs by \`(-bm25_score, doc_id)\` to assign 1-based \`rank_bm25\`.
4. **Dense Ranking:**
   - Cosine similarity \`dot(u, v) / (norm(u) * norm(v))\` (\`0.0\` if either norm is \`0\`).
   - Sort all docs by \`(-cosine_sim, doc_id)\` to assign 1-based \`rank_dense\`.
5. **Reciprocal Rank Fusion:**
   - \`rrf(d) = 1 / (k_rrf + rank_bm25[d]) + 1 / (k_rrf + rank_dense[d])\`
   - Return the top \`top_k\` document IDs ordered by \`(-rrf_score, doc_id)\`.`,
    hints: [
      "Compute BM25 scores and dense cosine similarities independently across all documents, then convert each score list into 1-based ranks (breaking ties by `doc_id` ascending).",
      "RRF is scale-invariant: it only depends on 1-based rank positions `1 / (k_rrf + rank)`, avoiding the need to calibrate BM25 and cosine score scales.",
      "Handle edge cases cleanly: empty `docs`, empty `query_text`, zero-norm embeddings, and `top_k > len(docs)`."
    ],
    complexity: "Time: O(N · (L + D) + N log N) · Space: O(N · V)",
    fn: "hybrid_search_rrf",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `import math
import re
from collections import Counter
from typing import Dict, List


def hybrid_search_rrf(
    docs: List[Dict[str, str]],
    doc_embeddings: Dict[str, List[float]],
    query_text: str,
    query_embedding: List[float],
    top_k: int = 3,
    k_rrf: int = 60,
) -> List[str]:
    # Write your solution here
    pass
`,
    solution: `import math
import re
from collections import Counter
from typing import Dict, List


def hybrid_search_rrf(
    docs: List[Dict[str, str]],
    doc_embeddings: Dict[str, List[float]],
    query_text: str,
    query_embedding: List[float],
    top_k: int = 3,
    k_rrf: int = 60,
) -> List[str]:
    if not docs or top_k <= 0:
        return []

    def tokenize(text: str) -> List[str]:
        return re.findall(r"[a-z0-9]+", text.lower())

    def cosine(a: List[float], b: List[float]) -> float:
        na = math.sqrt(sum(x * x for x in a))
        nb = math.sqrt(sum(y * y for y in b))
        if na == 0.0 or nb == 0.0:
            return 0.0
        return sum(x * y for x, y in zip(a, b)) / (na * nb)

    n = len(docs)
    tokenized = {d["id"]: tokenize(d["text"]) for d in docs}
    tf_map = {doc_id: Counter(toks) for doc_id, toks in tokenized.items()}
    doc_lens = {doc_id: len(toks) for doc_id, toks in tokenized.items()}
    avgdl = sum(doc_lens.values()) / n

    df: Counter = Counter()
    for counts in tf_map.values():
        for term in counts:
            df[term] += 1

    q_tokens = tokenize(query_text)
    k1, b = 1.5, 0.75
    bm25_scores: Dict[str, float] = {}
    for d in docs:
        doc_id = d["id"]
        dl = doc_lens[doc_id]
        score = 0.0
        if avgdl > 0:
            for q in q_tokens:
                term_df = df.get(q, 0)
                if term_df == 0:
                    continue
                tf = tf_map[doc_id].get(q, 0)
                if tf == 0:
                    continue
                idf = math.log((n - term_df + 0.5) / (term_df + 0.5) + 1.0)
                denom = tf + k1 * (1.0 - b + b * (dl / avgdl))
                score += idf * (tf * (k1 + 1.0)) / denom
        bm25_scores[doc_id] = score

    dense_scores: Dict[str, float] = {
        d["id"]: cosine(query_embedding, doc_embeddings.get(d["id"], []))
        for d in docs
    }

    bm25_order = sorted(bm25_scores, key=lambda did: (-bm25_scores[did], did))
    dense_order = sorted(dense_scores, key=lambda did: (-dense_scores[did], did))

    bm25_rank = {did: idx + 1 for idx, did in enumerate(bm25_order)}
    dense_rank = {did: idx + 1 for idx, did in enumerate(dense_order)}

    rrf_scores = {
        d["id"]: (1.0 / (k_rrf + bm25_rank[d["id"]])) + (1.0 / (k_rrf + dense_rank[d["id"]]))
        for d in docs
    }

    ranked = sorted(rrf_scores, key=lambda did: (-rrf_scores[did], did))
    return ranked[:top_k]
`,
    explanation: `### Why Hybrid Search + RRF Matters in Production RAG
- **BM25 (sparse lexical)** excels at exact identifiers, error codes, SKUs, and rare terms where embeddings blur fine distinctions.
- **Dense embeddings (semantic)** capture paraphrases and conceptual similarity even with zero keyword overlap.
- **Reciprocal Rank Fusion (RRF)** merges heterogeneous rankers via \`sum(1 / (k + rank_i))\` without needing fragile score normalization between unbounded BM25 scores and \`[-1, 1]\` cosine similarities.

### Walkthrough
A document ranked \`#2\` in both BM25 and dense search scores \`2 / (60 + 2) = 0.03226\`, beating a document ranked \`#1\` in one retriever and \`#4\` in the other (\`1/61 + 1/64 = 0.03202\`). Consensus across retrievers is rewarded.

### Complexity
- **Time:** \`O(N · L)\` for tokenization/BM25, \`O(N · D)\` for dense scoring, and \`O(N log N)\` for sorting.
- **Space:** \`O(N · V)\` for per-document term frequencies.`,
    tests: [
      {
        name: "Consensus doc (#2 in both) beats single-retriever specialist",
        args: [
          [
            { id: "d1", text: "error 503 gateway timeout retry" },
            { id: "d2", text: "gateway timeout troubleshooting guide" },
            { id: "d3", text: "database sharding architecture" },
            { id: "d4", text: "kubernetes pod timeout eviction policy" }
          ],
          { d1: [0.0, 1.0], d2: [0.9, 0.4], d3: [0.99, 0.1], d4: [0.1, 0.9] },
          "error 503 gateway timeout",
          [1.0, 0.0],
          3,
          60
        ],
        expected: ["d2", "d1", "d3"]
      },
      {
        name: "Exact lexical match plus strong dense match",
        args: [
          [
            { id: "a", text: "lora rank adaptation for transformers" },
            { id: "b", text: "qlora quantization 4 bit fine tuning" },
            { id: "c", text: "transformer attention mechanism" }
          ],
          { a: [1.0, 0.0], b: [0.5, 0.5], c: [0.2, 0.8] },
          "lora transformers",
          [1.0, 0.0],
          2,
          60
        ],
        expected: ["a", "b"]
      },
      {
        name: "Empty docs returns empty list",
        args: [[], {}, "rag retrieval", [1.0, 0.0], 3, 60],
        expected: []
      },
      {
        name: "Zero query embedding falls back cleanly to BM25 + tie-break",
        args: [
          [
            { id: "doc1", text: "apple banana" },
            { id: "doc2", text: "bm25 hybrid search ranking" },
            { id: "doc3", text: "search" }
          ],
          { doc1: [1.0, 0.0], doc2: [0.0, 1.0], doc3: [0.5, 0.5] },
          "bm25 hybrid search",
          [0.0, 0.0],
          2,
          60
        ],
        expected: ["doc2", "doc1"]
      },
      {
        name: "Empty query text relies on dense cosine similarity",
        args: [
          [
            { id: "x", text: "alpha beta" },
            { id: "y", text: "gamma delta" },
            { id: "z", text: "epsilon zeta" }
          ],
          { x: [0.1, 0.9], y: [0.95, 0.05], z: [0.5, 0.5] },
          "",
          [1.0, 0.0],
          3,
          60
        ],
        expected: ["y", "x", "z"]
      },
      {
        name: "top_k larger than corpus size",
        args: [
          [
            { id: "p", text: "vector database" },
            { id: "q", text: "sql index" }
          ],
          { p: [1.0, 0.0], q: [0.0, 1.0] },
          "vector",
          [1.0, 0.0],
          10,
          60
        ],
        expected: ["p", "q"]
      },
      {
        name: "Tie-breaking by doc_id ascending when scores are identical",
        args: [
          [
            { id: "b_doc", text: "same text here" },
            { id: "a_doc", text: "same text here" },
            { id: "c_doc", text: "same text here" }
          ],
          { b_doc: [1.0, 0.0], a_doc: [1.0, 0.0], c_doc: [1.0, 0.0] },
          "same text",
          [1.0, 0.0],
          3,
          60
        ],
        expected: ["a_doc", "b_doc", "c_doc"]
      },
      {
        name: "Small k_rrf=1 amplifies top-1 rank advantage",
        args: [
          [
            { id: "d1", text: "exact unique token xyz123" },
            { id: "d2", text: "token moderate match" },
            { id: "d3", text: "unrelated words" },
            { id: "d4", text: "another unrelated doc" }
          ],
          { d1: [0.0, 1.0], d2: [0.8, 0.6], d3: [1.0, 0.0], d4: [0.2, 0.8] },
          "xyz123 token",
          [1.0, 0.0],
          2,
          1
        ],
        expected: ["d3", "d1"]
      }
    ]
  },

  /* ==================== DAY 17 ==================== */
  {
    id: "lc-56-merge-intervals",
    lc: 56,
    lcSlug: "merge-intervals",
    day: 17,
    week: 3,
    category: "LeetCode",
    topic: "Intervals",
    diff: "Medium",
    title: "56. Merge Intervals",
    statement: `Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, merge all overlapping intervals and return an array of the non-overlapping intervals that cover all the intervals in the input, sorted by start.

Touching intervals such as \`[1, 4]\` and \`[4, 5]\` are considered overlapping.

**Example 1:**
\`[[1, 3], [2, 6], [8, 10], [15, 18]]\` -> \`[[1, 6], [8, 10], [15, 18]]\`

**Example 2:**
\`[[1, 4], [4, 5]]\` -> \`[[1, 5]]\``,
    hints: [
      "Sort intervals by their start coordinate first.",
      "After sorting, any interval that overlaps with an earlier merged interval must overlap with the *last* interval in your result list.",
      "When merging, extend the end with `max(merged[-1][1], end)` — don't overwrite blindly, or nested intervals like `[1, 4]` and `[2, 3]` will shrink."
    ],
    complexity: "Time: O(n log n) · Space: O(n)",
    fn: "merge",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `from typing import List


def merge(intervals: List[List[int]]) -> List[List[int]]:
    # Write your solution here
    pass
`,
    solution: `from typing import List


def merge(intervals: List[List[int]]) -> List[List[int]]:
    merged: List[List[int]] = []
    for start, end in sorted(intervals):
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    return merged
`,
    explanation: `### Approach: Sort by Start + Linear Sweep
1. Sort the intervals by \`(start, end)\`.
2. Iterate through each \`[start, end]\`:
   - If \`merged\` is non-empty and \`start <= merged[-1][1]\`, the intervals overlap (or touch); update \`merged[-1][1] = max(merged[-1][1], end)\`.
   - Otherwise, start a new disjoint interval \`[start, end]\`.

### Common Pitfall
Forgetting \`max()\` on the end value breaks nested intervals such as \`[[1, 10], [2, 3]]\`.

### Complexity
- **Time:** \`O(n log n)\` due to sorting.
- **Space:** \`O(n)\` for the sorted copy and output list.`,
    tests: [
      { name: "Standard overlaps", args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { name: "Touching boundaries", args: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
      { name: "Unsorted input", args: [[[1, 4], [0, 4]]], expected: [[0, 4]] },
      { name: "Nested interval", args: [[[1, 4], [2, 3]]], expected: [[1, 4]] },
      { name: "Empty list", args: [[]], expected: [] },
      { name: "Single interval", args: [[[5, 6]]], expected: [[5, 6]] },
      { name: "Wide interval absorbs many", args: [[[2, 3], [4, 5], [6, 7], [8, 9], [1, 10]]], expected: [[1, 10]] },
      { name: "Negative coordinates", args: [[[-5, -2], [-3, 0], [2, 4], [1, 2]]], expected: [[-5, 0], [1, 4]] }
    ]
  },

  {
    id: "lc-57-insert-interval",
    lc: 57,
    lcSlug: "insert-interval",
    day: 17,
    week: 3,
    category: "LeetCode",
    topic: "Intervals",
    diff: "Medium",
    title: "57. Insert Interval",
    statement: `You are given an array of non-overlapping \`intervals\` sorted in ascending order by \`start_i\`, and a \`new_interval = [start, end]\`.

Insert \`new_interval\` into \`intervals\` so that the result remains sorted by start and has no overlapping intervals (merging where necessary). Return the resulting list.

**Example 1:**
\`intervals = [[1, 3], [6, 9]], new_interval = [2, 5]\` -> \`[[1, 5], [6, 9]]\`

**Example 2:**
\`intervals = [[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], new_interval = [4, 8]\` -> \`[[1, 2], [3, 10], [12, 16]]\``,
    hints: [
      "Because `intervals` is already sorted and disjoint, you can do this in a single O(n) pass without re-sorting.",
      "Split into three phases: (1) intervals ending strictly before `new_interval[0]`, (2) intervals overlapping `new_interval`, and (3) intervals starting strictly after `new_interval[1]`.",
      "In phase 2, expand `new_start = min(new_start, s)` and `new_end = max(new_end, e)`."
    ],
    complexity: "Time: O(n) · Space: O(n)",
    fn: "insert",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `from typing import List


def insert(intervals: List[List[int]], new_interval: List[int]) -> List[List[int]]:
    # Write your solution here
    pass
`,
    solution: `from typing import List


def insert(intervals: List[List[int]], new_interval: List[int]) -> List[List[int]]:
    res: List[List[int]] = []
    ns, ne = new_interval
    i, n = 0, len(intervals)

    while i < n and intervals[i][1] < ns:
        res.append(intervals[i])
        i += 1

    while i < n and intervals[i][0] <= ne:
        ns = min(ns, intervals[i][0])
        ne = max(ne, intervals[i][1])
        i += 1
    res.append([ns, ne])

    while i < n:
        res.append(intervals[i])
        i += 1

    return res
`,
    explanation: `### Approach: Three-Phase Linear Scan
Since \`intervals\` is already sorted and non-overlapping:
1. **Left of new interval:** Append every interval with \`end < ns\`.
2. **Overlapping region:** While \`start <= ne\`, absorb the interval by updating \`ns = min(ns, start)\` and \`ne = max(ne, end)\`. Then append \`[ns, ne]\`.
3. **Right of new interval:** Append all remaining intervals unchanged.

### Complexity
- **Time:** \`O(n)\` — each interval is visited once.
- **Space:** \`O(n)\` for the output list (no mutation of inputs).`,
    tests: [
      { name: "Merge with first interval", args: [[[1, 3], [6, 9]], [2, 5]], expected: [[1, 5], [6, 9]] },
      { name: "Merge across multiple intervals", args: [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]], expected: [[1, 2], [3, 10], [12, 16]] },
      { name: "Empty intervals", args: [[], [5, 7]], expected: [[5, 7]] },
      { name: "Insert strictly before all", args: [[[3, 5], [8, 10]], [0, 2]], expected: [[0, 2], [3, 5], [8, 10]] },
      { name: "Insert strictly after all", args: [[[1, 2], [3, 4]], [6, 8]], expected: [[1, 2], [3, 4], [6, 8]] },
      { name: "Contained inside existing interval", args: [[[1, 5]], [2, 3]], expected: [[1, 5]] },
      { name: "Spans all existing intervals", args: [[[2, 3], [5, 6], [8, 9]], [1, 10]], expected: [[1, 10]] },
      { name: "Bridges two touching intervals", args: [[[1, 2], [5, 6]], [2, 5]], expected: [[1, 6]] }
    ]
  },

  {
    id: "lc-435-non-overlapping-intervals",
    lc: 435,
    lcSlug: "non-overlapping-intervals",
    day: 17,
    week: 3,
    category: "LeetCode",
    topic: "Intervals / Greedy",
    diff: "Medium",
    title: "435. Non-overlapping Intervals",
    statement: `Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, return the **minimum number of intervals you need to remove** to make the rest of the intervals non-overlapping.

Note that intervals that only touch at a point (e.g., \`[1, 2]\` and \`[2, 3]\`) are **non-overlapping**.

**Example 1:**
\`[[1, 2], [2, 3], [3, 4], [1, 3]]\` -> \`1\` (remove \`[1, 3]\`)

**Example 2:**
\`[[1, 2], [1, 2], [1, 2]]\` -> \`2\``,
    hints: [
      "Minimizing removals is equivalent to maximizing the number of non-overlapping intervals you keep (classic Activity Selection).",
      "Sort intervals by their **end** time ascending.",
      "Greedily keep any interval whose `start >= last_kept_end`; otherwise increment your removal counter."
    ],
    complexity: "Time: O(n log n) · Space: O(n) (sorting)",
    fn: "erase_overlap_intervals",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `from typing import List


def erase_overlap_intervals(intervals: List[List[int]]) -> int:
    # Write your solution here
    pass
`,
    solution: `from typing import List


def erase_overlap_intervals(intervals: List[List[int]]) -> int:
    if not intervals:
        return 0
    sorted_iv = sorted(intervals, key=lambda iv: iv[1])
    removals = 0
    prev_end = sorted_iv[0][1]
    for start, end in sorted_iv[1:]:
        if start < prev_end:
            removals += 1
        else:
            prev_end = end
    return removals
`,
    explanation: `### Approach: Greedy by Earliest Finish Time
To keep as many non-overlapping intervals as possible, always keep the interval that finishes earliest — it leaves the maximum room for future intervals.

1. Sort by \`end\` ascending.
2. Track \`prev_end\` of the last kept interval.
3. For each next interval \`[start, end]\`:
   - If \`start < prev_end\`, it overlaps with the kept interval, so remove it (\`removals += 1\`) and keep \`prev_end\` unchanged (since \`prev_end <= end\`).
   - Otherwise, keep it and set \`prev_end = end\`.

### Why Not Sort by Start?
Sorting by start alone can pick a long interval \`[1, 100]\` before shorter ones \`[2, 3], [4, 5]\` unless you explicitly drop the one with the larger end. Sorting by end makes the greedy choice immediate.

### Complexity
- **Time:** \`O(n log n)\`.
- **Space:** \`O(n)\` for the sorted list.`,
    tests: [
      { name: "Remove one overlapping interval", args: [[[1, 2], [2, 3], [3, 4], [1, 3]]], expected: 1 },
      { name: "All identical intervals", args: [[[1, 2], [1, 2], [1, 2]]], expected: 2 },
      { name: "Touching intervals are valid", args: [[[1, 2], [2, 3]]], expected: 0 },
      { name: "Single interval", args: [[[1, 5]]], expected: 0 },
      { name: "Long interval overlapping smaller ones", args: [[[1, 100], [11, 22], [1, 11], [2, 12]]], expected: 2 },
      { name: "Empty input", args: [[]], expected: 0 },
      { name: "Already disjoint", args: [[[0, 1], [2, 3], [4, 5], [6, 7]]], expected: 0 },
      {
        name: "Negative and positive mix",
        args: [[[-52, 31], [-73, -26], [82, 97], [-65, -11], [-62, -49], [95, 99], [58, 95], [-31, 49], [66, 98], [-63, 2], [30, 47], [-40, -26]]],
        expected: 7
      }
    ]
  },

  /* ==================== DAY 18 ==================== */
  {
    id: "lc-200-number-of-islands",
    lc: 200,
    lcSlug: "number-of-islands",
    day: 18,
    week: 3,
    category: "LeetCode",
    topic: "Grid DFS/BFS",
    diff: "Medium",
    title: "200. Number of Islands",
    statement: `Given an \`m x n\` 2D binary grid of strings \`"1"\` (land) and \`"0"\` (water), return the number of islands.

An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically (4-directionally).

**Example:**
\`\`\`
grid = [
  ["1","1","0","0","0"],
  ["1","1","0","0","0"],
  ["0","0","1","0","0"],
  ["0","0","0","1","1"]
]
\`\`\`
Output: \`3\``,
    hints: [
      "Iterate over every cell. Whenever you encounter an unvisited `'1'`, increment your island counter and flood-fill its entire connected component.",
      "Use an iterative BFS (deque) or DFS (stack) to avoid Python recursion-limit issues on large grids.",
      "Mark cells as visited *when enqueuing/pushing* them, not when popping, so you don't push the same cell multiple times."
    ],
    complexity: "Time: O(R · C) · Space: O(R · C)",
    fn: "num_islands",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `from collections import deque
from typing import List


def num_islands(grid: List[List[str]]) -> int:
    # Write your solution here
    pass
`,
    solution: `from collections import deque
from typing import List


def num_islands(grid: List[List[str]]) -> int:
    if not grid or not grid[0]:
        return 0
    rows, cols = len(grid), len(grid[0])
    g = [row[:] for row in grid]
    islands = 0

    for r in range(rows):
        for c in range(cols):
            if g[r][c] == "1":
                islands += 1
                g[r][c] = "0"
                q = deque([(r, c)])
                while q:
                    cr, cc = q.popleft()
                    for nr, nc in ((cr + 1, cc), (cr - 1, cc), (cr, cc + 1), (cr, cc - 1)):
                        if 0 <= nr < rows and 0 <= nc < cols and g[nr][nc] == "1":
                            g[nr][nc] = "0"
                            q.append((nr, nc))
    return islands
`,
    explanation: `### Approach: Flood-Fill via Iterative BFS
Each connected component of \`"1"\`s is one island.
1. Copy the grid (to avoid mutating caller data) or track a \`visited\` set.
2. Scan cell by cell; on seeing \`"1"\`, increment \`islands\`, mark it \`"0"\`, and run BFS over its 4-directional neighbors.
3. Marking \`g[nr][nc] = "0"\` immediately upon enqueue guarantees every cell is enqueued at most once.

### Complexity
- **Time:** \`O(R · C)\` — each cell is visited a constant number of times.
- **Space:** \`O(R · C)\` for the grid copy (or \`O(min(R, C))\` queue space if mutating in place).`,
    tests: [
      {
        name: "Single large island",
        args: [[["1", "1", "1", "1", "0"], ["1", "1", "0", "1", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "0", "0", "0"]]],
        expected: 1
      },
      {
        name: "Three distinct islands",
        args: [[["1", "1", "0", "0", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "1"]]],
        expected: 3
      },
      { name: "All water", args: [[["0", "0"], ["0", "0"]]], expected: 0 },
      { name: "Single land cell", args: [[["1"]]], expected: 1 },
      { name: "Diagonal checkerboard (5 islands)", args: [[["1", "0", "1"], ["0", "1", "0"], ["1", "0", "1"]]], expected: 5 },
      { name: "Single row", args: [[["1", "0", "1", "1", "0", "1"]]], expected: 3 },
      { name: "Single column", args: [[["1"], ["1"], ["0"], ["1"]]], expected: 2 },
      {
        name: "U-shaped single island",
        args: [[["1", "0", "1"], ["1", "0", "1"], ["1", "1", "1"]]],
        expected: 1
      }
    ]
  },

  {
    id: "lc-133-clone-graph",
    lc: 133,
    lcSlug: "clone-graph",
    day: 18,
    week: 3,
    category: "LeetCode",
    topic: "Graph DFS/BFS",
    diff: "Medium",
    title: "133. Clone Graph",
    statement: `Given a reference of a \`Node\` in a connected undirected graph, return a **deep copy (clone)** of the graph.

Each node in the graph contains a \`val: int\` and a \`neighbors: list[Node]\`. The harness provides \`Node(val=0, neighbors=None)\`, \`build_graph(adj)\`, and \`graph_to_adj(node)\`.

If \`node\` is \`None\`, return \`None\`. Every node in the returned graph must be a **newly allocated \`Node\` instance** (no shared references with the original graph).

**Example:**
\`adj = [[2, 4], [1, 3], [2, 4], [1, 3]]\` -> deep-cloned 4-node cycle with identical adjacency list.`,
    hints: [
      "Graphs can contain cycles, so you need a hash map `clones: dict[Node, Node]` mapping each original node to its cloned counterpart.",
      "Insert `clones[curr] = Node(curr.val)` *before* recursing or enqueuing neighbors — that breaks cycles cleanly.",
      "Both DFS and BFS run in O(V + E); BFS avoids recursion depth limits on long chains."
    ],
    complexity: "Time: O(V + E) · Space: O(V)",
    fn: "clone_graph",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter: `from collections import deque
from typing import Optional


def clone_graph(node: Optional["Node"]) -> Optional["Node"]:
    # Node(val=0, neighbors=None) is preloaded in the runtime
    pass
`,
    solution: `from collections import deque
from typing import Optional


def clone_graph(node: Optional["Node"]) -> Optional["Node"]:
    if node is None:
        return None
    clones = {node: Node(node.val)}
    q = deque([node])
    while q:
        curr = q.popleft()
        for nb in curr.neighbors:
            if nb not in clones:
                clones[nb] = Node(nb.val)
                q.append(nb)
            clones[curr].neighbors.append(clones[nb])
    return clones[node]
`,
    explanation: `### Approach: BFS with Original -> Clone Hash Map
1. If \`node is None\`, return \`None\`.
2. Maintain a dictionary \`clones\` mapping each visited original \`Node\` object to its newly created \`Node\`.
3. Seed \`clones[node] = Node(node.val)\` and enqueue \`node\`.
4. For each popped \`curr\` and each neighbor \`nb\`:
   - If \`nb\` is unseen, create \`clones[nb] = Node(nb.val)\` and enqueue \`nb\`.
   - Link \`clones[curr].neighbors.append(clones[nb])\`.

### Why This Handles Cycles
Creating the clone before exploring neighbors ensures that back-edges immediately wire up to the existing clone instead of looping infinitely.

### Complexity
- **Time:** \`O(V + E)\`.
- **Space:** \`O(V)\` for the \`clones\` map and BFS queue.`,
    tests: [
      {
        name: "4-node cycle",
        inputDisplay: "adj = [[2,4],[1,3],[2,4],[1,3]]",
        code: `adj = [[2, 4], [1, 3], [2, 4], [1, 3]]
root = build_graph(adj)
cloned = clone_graph(root)
if cloned is None or cloned is root:
    return False
# Verify no shared Node instances anywhere in the graph
orig_ids = set()
stack = [root]
while stack:
    u = stack.pop()
    if id(u) in orig_ids:
        continue
    orig_ids.add(id(u))
    stack.extend(u.neighbors)
seen = set()
stack = [cloned]
while stack:
    u = stack.pop()
    if id(u) in orig_ids:
        return False
    if id(u) in seen:
        continue
    seen.add(id(u))
    stack.extend(u.neighbors)
return graph_to_adj(cloned) == adj`,
        expected: true
      },
      {
        name: "Single isolated node",
        inputDisplay: "adj = [[]]",
        code: `adj = [[]]
root = build_graph(adj)
cloned = clone_graph(root)
return cloned is not None and cloned is not root and graph_to_adj(cloned) == adj`,
        expected: true
      },
      {
        name: "Empty graph (None)",
        inputDisplay: "adj = [] (node = None)",
        code: `return clone_graph(None) is None`,
        expected: true
      },
      {
        name: "Two connected nodes",
        inputDisplay: "adj = [[2],[1]]",
        code: `adj = [[2], [1]]
root = build_graph(adj)
cloned = clone_graph(root)
return (
    cloned is not None
    and cloned is not root
    and cloned.neighbors[0] is not root.neighbors[0]
    and graph_to_adj(cloned) == adj
)`,
        expected: true
      },
      {
        name: "Triangle (K3)",
        inputDisplay: "adj = [[2,3],[1,3],[1,2]]",
        code: `adj = [[2, 3], [1, 3], [1, 2]]
root = build_graph(adj)
cloned = clone_graph(root)
return cloned is not None and cloned is not root and graph_to_adj(cloned) == adj`,
        expected: true
      },
      {
        name: "Star graph (5 nodes)",
        inputDisplay: "adj = [[2,3,4,5],[1],[1],[1],[1]]",
        code: `adj = [[2, 3, 4, 5], [1], [1], [1], [1]]
root = build_graph(adj)
cloned = clone_graph(root)
return cloned is not None and cloned is not root and graph_to_adj(cloned) == adj`,
        expected: true
      },
      {
        name: "Linear chain of 4 nodes",
        inputDisplay: "adj = [[2],[1,3],[2,4],[3]]",
        code: `adj = [[2], [1, 3], [2, 4], [3]]
root = build_graph(adj)
cloned = clone_graph(root)
return cloned is not None and cloned is not root and graph_to_adj(cloned) == adj`,
        expected: true
      },
      {
        name: "Complete graph K4",
        inputDisplay: "adj = [[2,3,4],[1,3,4],[1,2,4],[1,2,3]]",
        code: `adj = [[2, 3, 4], [1, 3, 4], [1, 2, 4], [1, 2, 3]]
root = build_graph(adj)
cloned = clone_graph(root)
return cloned is not None and cloned is not root and graph_to_adj(cloned) == adj`,
        expected: true
      }
    ]
  },

  {
    id: "lc-994-rotting-oranges",
    lc: 994,
    lcSlug: "rotting-oranges",
    day: 18,
    week: 3,
    category: "LeetCode",
    topic: "Multi-Source BFS",
    diff: "Medium",
    title: "994. Rotting Oranges",
    statement: `You are given an \`m x n\` \`grid\` where each cell can have one of three values:
- \`0\`: empty cell
- \`1\`: fresh orange
- \`2\`: rotten orange

Every minute, any fresh orange that is 4-directionally adjacent to a rotten orange becomes rotten. Return the **minimum number of minutes** until no fresh orange remains, or \`-1\` if impossible.

**Example 1:**
\`[[2, 1, 1], [1, 1, 0], [0, 1, 1]]\` -> \`4\`

**Example 2:**
\`[[2, 1, 1], [0, 1, 1], [1, 0, 1]]\` -> \`-1\``,
    hints: [
      "Enqueue *all* initially rotten oranges into the BFS queue at minute 0 — this is Multi-Source BFS.",
      "Count the total number of fresh oranges up front. Process one full BFS level per minute while `q and fresh > 0`.",
      "If `fresh == 0` when BFS terminates, return `minutes`; otherwise return `-1`."
    ],
    complexity: "Time: O(R · C) · Space: O(R · C)",
    fn: "oranges_rotting",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `from collections import deque
from typing import List


def oranges_rotting(grid: List[List[int]]) -> int:
    # Write your solution here
    pass
`,
    solution: `from collections import deque
from typing import List


def oranges_rotting(grid: List[List[int]]) -> int:
    rows, cols = len(grid), len(grid[0])
    g = [row[:] for row in grid]
    q = deque()
    fresh = 0

    for r in range(rows):
        for c in range(cols):
            if g[r][c] == 2:
                q.append((r, c))
            elif g[r][c] == 1:
                fresh += 1

    minutes = 0
    while q and fresh > 0:
        for _ in range(len(q)):
            r, c = q.popleft()
            for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if 0 <= nr < rows and 0 <= nc < cols and g[nr][nc] == 1:
                    g[nr][nc] = 2
                    fresh -= 1
                    q.append((nr, nc))
        minutes += 1

    return minutes if fresh == 0 else -1
`,
    explanation: `### Approach: Level-by-Level Multi-Source BFS
Because rot spreads simultaneously from every rotten orange, seed the queue with all \`2\` cells before starting the clock.

1. Scan the grid to enqueue every \`2\` and count \`fresh\` (\`1\`) cells.
2. Loop \`while q and fresh > 0\`: process exactly \`len(q)\` cells (one minute's frontier), rotting adjacent fresh oranges and decrementing \`fresh\`, then increment \`minutes\`.
3. Checking \`fresh > 0\` in the loop condition prevents counting an extra trailing minute after the last orange has already rotted.

### Complexity
- **Time:** \`O(R · C)\`.
- **Space:** \`O(R · C)\`.`,
    tests: [
      { name: "Standard 4-minute spread", args: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 4 },
      { name: "Unreachable fresh orange", args: [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], expected: -1 },
      { name: "No fresh oranges", args: [[[0, 2]]], expected: 0 },
      { name: "All empty cells", args: [[[0, 0], [0, 0]]], expected: 0 },
      { name: "Single fresh orange with no rotten", args: [[[1]]], expected: -1 },
      { name: "Two simultaneous rotten sources", args: [[[2, 1, 1, 1, 2]]], expected: 2 },
      { name: "Already all rotten", args: [[[2, 2], [2, 2]]], expected: 0 },
      { name: "Multi-row multi-source 1 minute", args: [[[2, 2], [1, 1], [0, 0], [2, 0]]], expected: 1 }
    ]
  },

  /* ==================== DAY 19 ==================== */
  {
    id: "lc-207-course-schedule",
    lc: 207,
    lcSlug: "course-schedule",
    day: 19,
    week: 3,
    category: "LeetCode",
    topic: "Topological Sort",
    diff: "Medium",
    title: "207. Course Schedule",
    statement: `There are \`num_courses\` labeled \`0\` to \`num_courses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [a, b]\` indicates that you **must take course \`b\` before course \`a\`**.

Return \`True\` if you can finish all courses, or \`False\` if a dependency cycle makes it impossible.

**Example 1:**
\`num_courses = 2, prerequisites = [[1, 0]]\` -> \`True\`

**Example 2:**
\`num_courses = 2, prerequisites = [[1, 0], [0, 1]]\` -> \`False\``,
    hints: [
      "Model prerequisites as directed edges `b -> a` and track the `indegree` (number of remaining prerequisites) for each course.",
      "Push all courses with `indegree == 0` into a queue (Kahn's algorithm).",
      "Repeatedly pop a ready course, decrement its dependents' indegrees, and enqueue any that hit 0. All courses can be finished iff you pop `num_courses` nodes."
    ],
    complexity: "Time: O(V + E) · Space: O(V + E)",
    fn: "can_finish",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `from collections import deque
from typing import List


def can_finish(num_courses: int, prerequisites: List[List[int]]) -> bool:
    # Write your solution here
    pass
`,
    solution: `from collections import deque
from typing import List


def can_finish(num_courses: int, prerequisites: List[List[int]]) -> bool:
    adj: List[List[int]] = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, prereq in prerequisites:
        adj[prereq].append(course)
        indegree[course] += 1

    q = deque(i for i in range(num_courses) if indegree[i] == 0)
    taken = 0
    while q:
        u = q.popleft()
        taken += 1
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    return taken == num_courses
`,
    explanation: `### Approach: Kahn's Algorithm (BFS Topological Sort)
A directed graph has a valid course schedule if and only if it is a **DAG** (no directed cycles).

1. Build adjacency list \`prereq -> course\` and array \`indegree[course]\`.
2. Enqueue all courses with \`indegree == 0\`.
3. Pop each available course, increment \`taken\`, and decrement \`indegree\` of its dependents. Whenever a dependent reaches \`0\`, enqueue it.
4. Any node trapped in a cycle never reaches \`indegree == 0\`, so \`taken == num_courses\` iff the graph is acyclic.

### Complexity
- **Time:** \`O(V + E)\`.
- **Space:** \`O(V + E)\`.`,
    tests: [
      { name: "Simple valid pair", args: [2, [[1, 0]]], expected: true },
      { name: "Two-node cycle", args: [2, [[1, 0], [0, 1]]], expected: false },
      { name: "Single course no prereqs", args: [1, []], expected: true },
      { name: "Linear chain of 4", args: [4, [[1, 0], [2, 1], [3, 2]]], expected: true },
      { name: "Cycle inside 4-node graph", args: [4, [[1, 0], [2, 1], [3, 2], [1, 3]]], expected: false },
      { name: "Diamond DAG", args: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], expected: true },
      { name: "Self-loop", args: [2, [[0, 0]]], expected: false },
      { name: "Disconnected with one cyclic component", args: [5, [[1, 0], [3, 2], [4, 3], [2, 4]]], expected: false }
    ]
  },

  {
    id: "lc-210-course-schedule-ii",
    lc: 210,
    lcSlug: "course-schedule-ii",
    day: 19,
    week: 3,
    category: "LeetCode",
    topic: "Topological Sort",
    diff: "Medium",
    title: "210. Course Schedule II",
    statement: `There are \`num_courses\` labeled \`0\` to \`num_courses - 1\`. Given \`prerequisites\` where \`prerequisites[i] = [a, b]\` means you must take course \`b\` before course \`a\`, return **any valid ordering** of courses to finish all courses.

If it is impossible to finish all courses (a cycle exists), return an empty list \`[]\`.

**Example 1:**
\`num_courses = 4, prerequisites = [[1, 0], [2, 0], [3, 1], [3, 2]]\` -> \`[0, 1, 2, 3]\` or \`[0, 2, 1, 3]\`

**Example 2:**
\`num_courses = 2, prerequisites = [[1, 0], [0, 1]]\` -> \`[]\``,
    hints: [
      "Reuse Kahn's algorithm from Course Schedule I, but record each popped node into an `order` list.",
      "When the queue empties, return `order` if `len(order) == num_courses`, otherwise return `[]`.",
      "Any valid topological ordering is accepted by the test harness."
    ],
    complexity: "Time: O(V + E) · Space: O(V + E)",
    fn: "find_order",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter: `from collections import deque
from typing import List


def find_order(num_courses: int, prerequisites: List[List[int]]) -> List[int]:
    # Write your solution here
    pass
`,
    solution: `from collections import deque
from typing import List


def find_order(num_courses: int, prerequisites: List[List[int]]) -> List[int]:
    adj: List[List[int]] = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, prereq in prerequisites:
        adj[prereq].append(course)
        indegree[course] += 1

    q = deque(i for i in range(num_courses) if indegree[i] == 0)
    order: List[int] = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in adj[u]:
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    return order if len(order) == num_courses else []
`,
    explanation: `### Approach: Kahn's Algorithm with Output Recording
This is the constructive version of Course Schedule I — and the exact core of DAG task schedulers (Airflow, Prefect, build systems, and agentic workflow runners):

1. Build \`adj[prereq].append(course)\` and \`indegree[course] += 1\`.
2. Start a queue with all \`indegree == 0\` courses.
3. Each popped course has all prerequisites satisfied, so append it to \`order\` and release its dependents.
4. If \`len(order) == num_courses\`, \`order\` is a valid topological sort; otherwise a cycle prevented remaining nodes from reaching \`indegree == 0\`, so return \`[]\`.

### Complexity
- **Time:** \`O(V + E)\`.
- **Space:** \`O(V + E)\`.`,
    tests: [
      {
        name: "Two-course chain",
        inputDisplay: "n = 2, prerequisites = [[1,0]]",
        code: `n, prereqs = 2, [[1, 0]]
order = find_order(n, prereqs)
if len(order) != n or set(order) != set(range(n)):
    return False
pos = {c: i for i, c in enumerate(order)}
return all(pos[b] < pos[a] for a, b in prereqs)`,
        expected: true
      },
      {
        name: "Diamond DAG (multiple valid orders)",
        inputDisplay: "n = 4, prerequisites = [[1,0],[2,0],[3,1],[3,2]]",
        code: `n, prereqs = 4, [[1, 0], [2, 0], [3, 1], [3, 2]]
order = find_order(n, prereqs)
if len(order) != n or set(order) != set(range(n)):
    return False
pos = {c: i for i, c in enumerate(order)}
return all(pos[b] < pos[a] for a, b in prereqs)`,
        expected: true
      },
      {
        name: "Single course",
        inputDisplay: "n = 1, prerequisites = []",
        code: `return find_order(1, []) == [0]`,
        expected: true
      },
      {
        name: "Two-node cycle returns []",
        inputDisplay: "n = 2, prerequisites = [[1,0],[0,1]]",
        code: `return find_order(2, [[1, 0], [0, 1]]) == []`,
        expected: true
      },
      {
        name: "All independent courses",
        inputDisplay: "n = 3, prerequisites = []",
        code: `order = find_order(3, [])
return len(order) == 3 and set(order) == {0, 1, 2}`,
        expected: true
      },
      {
        name: "Strict linear chain",
        inputDisplay: "n = 4, prerequisites = [[1,0],[2,1],[3,2]]",
        code: `return find_order(4, [[1, 0], [2, 1], [3, 2]]) == [0, 1, 2, 3]`,
        expected: true
      },
      {
        name: "Cycle in 4-node graph returns []",
        inputDisplay: "n = 4, prerequisites = [[1,0],[2,1],[3,2],[1,3]]",
        code: `return find_order(4, [[1, 0], [2, 1], [3, 2], [1, 3]]) == []`,
        expected: true
      },
      {
        name: "5-node branching DAG",
        inputDisplay: "n = 5, prerequisites = [[1,0],[2,0],[3,1],[4,2],[4,3]]",
        code: `n, prereqs = 5, [[1, 0], [2, 0], [3, 1], [4, 2], [4, 3]]
order = find_order(n, prereqs)
if len(order) != n or set(order) != set(range(n)):
    return False
pos = {c: i for i, c in enumerate(order)}
return all(pos[b] < pos[a] for a, b in prereqs)`,
        expected: true
      }
    ]
  },

  {
    id: "drill-lora-linear",
    lc: null,
    lcSlug: null,
    day: 19,
    week: 3,
    category: "AI / ML",
    topic: "PEFT / LoRA",
    diff: "Medium",
    title: "Drill: LoRA Linear Layer (W + (B × A) × α/r)",
    statement: `Implement the forward pass of a **LoRA (Low-Rank Adaptation) Linear Layer** in pure Python:

$$y = x W^T + \\frac{\\alpha}{r} ((x A^T) B^T) + b$$

\`\`\`python
lora_linear_forward(x, W, A, B, alpha, bias=None) -> list[list[float]]
\`\`\`

### Shapes (PyTorch \`nn.Linear\` convention)
- \`x\`: \`(batch, in_features)\` — input activations
- \`W\`: \`(out_features, in_features)\` — frozen base weight matrix
- \`A\`: \`(r, in_features)\` — low-rank down-projection (rank \`r = len(A)\`)
- \`B\`: \`(out_features, r)\` — low-rank up-projection
- \`alpha\`: \`float\` — scaling constant (scale factor is \`alpha / r\`)
- \`bias\`: optional \`list[float]\` of length \`out_features\` (default \`None\`)

Return the output matrix of shape \`(batch, out_features)\`. Notice that this equals \`x @ (W + (alpha / r) * (B @ A)).T + bias\`, while computing \`(x @ A.T) @ B.T\` avoids materializing the full \`(out_features, in_features)\` delta matrix during training.`,
    hints: [
      "Rank `r` is `len(A)`. The LoRA scaling factor is `scale = alpha / r`.",
      "Compute the base projection `base = x @ W.T` and the low-rank path in two small matmuls: `h = x @ A.T` (shape `(batch, r)`), then `delta = h @ B.T` (shape `(batch, out_features)`).",
      "Combine `out[i][j] = base[i][j] + scale * delta[i][j] + (bias[j] if bias is not None else 0.0)`."
    ],
    complexity: "Time: O(B · (d_in · d_out + r · (d_in + d_out))) · Space: O(B · (d_out + r))",
    fn: "lora_linear_forward",
    kind: "func",
    cmp: "approx",
    adapter: null,
    starter: `from typing import List, Optional


def lora_linear_forward(
    x: List[List[float]],
    W: List[List[float]],
    A: List[List[float]],
    B: List[List[float]],
    alpha: float,
    bias: Optional[List[float]] = None,
) -> List[List[float]]:
    # Write your solution here
    pass
`,
    solution: `from typing import List, Optional


def lora_linear_forward(
    x: List[List[float]],
    W: List[List[float]],
    A: List[List[float]],
    B: List[List[float]],
    alpha: float,
    bias: Optional[List[float]] = None,
) -> List[List[float]]:
    r = len(A)
    scale = alpha / r
    out_features = len(W)

    def matmul_t(m1: List[List[float]], m2: List[List[float]]) -> List[List[float]]:
        # Returns m1 @ m2.T
        return [
            [sum(a * b for a, b in zip(row1, row2)) for row2 in m2]
            for row1 in m1
        ]

    base = matmul_t(x, W)
    hidden = matmul_t(x, A)          # (batch, r)
    delta = matmul_t(hidden, B)      # (batch, out_features)

    out: List[List[float]] = []
    for i in range(len(x)):
        row = []
        for j in range(out_features):
            val = base[i][j] + scale * delta[i][j]
            if bias is not None:
                val += bias[j]
            row.append(val)
        out.append(row)
    return out
`,
    explanation: `### Intuition: Why LoRA Works
Fine-tuning all weights \`W\` of an LLM requires storing optimizer states for \`d_in × d_out\` parameters per layer. LoRA freezes \`W\` and parameterizes the weight update as a low-rank product \`ΔW = (α / r) · (B @ A)\`, training only \`r · (d_in + d_out)\` parameters (typically \`r = 8..64\`).

### Key Engineering Details
1. **Zero-initialized \`B\`:** At step 0, \`B = 0\` and \`A ~ N(0, σ^2)\`, so \`ΔW = 0\` and the adapted model starts identically to the pretrained base model.
2. **Associativity during training vs. inference:**
   - **Training:** Compute \`(x @ A.T) @ B.T\` in \`O(batch · r · (d_in + d_out))\` without allocating \`(d_out, d_in)\`.
   - **Inference:** Pre-merge \`W_merged = W + (α / r) · (B @ A)\` for **zero latency overhead**!
3. **Scaling by \`α / r\`:** Keeps update magnitude roughly invariant when tuning rank \`r\`.`,
    tests: [
      {
        name: "Zero-initialized B matches base linear exactly",
        args: [
          [[1.0, 2.0]],
          [[1.0, 0.0], [0.0, 1.0]],
          [[0.5, -0.5]],
          [[0.0], [0.0]],
          4.0,
          null
        ],
        expected: [[1.0, 2.0]]
      },
      {
        name: "Rank-1 adapter with alpha=1.0",
        args: [
          [[1.0, 2.0]],
          [[1.0, 0.0], [0.0, 1.0]],
          [[1.0, 1.0]],
          [[2.0], [3.0]],
          1.0,
          null
        ],
        expected: [[7.0, 11.0]]
      },
      {
        name: "Rank-2 adapter with alpha=4.0 (scale=2.0)",
        args: [
          [[1.0, 2.0]],
          [[1.0, 0.0], [0.0, 1.0]],
          [[1.0, 0.0], [0.0, 1.0]],
          [[1.0, 0.0], [0.0, 1.0]],
          4.0,
          null
        ],
        expected: [[3.0, 6.0]]
      },
      {
        name: "With bias vector",
        args: [
          [[2.0, -1.0]],
          [[1.0, 2.0], [3.0, 4.0]],
          [[1.0, 1.0]],
          [[0.5], [-0.5]],
          2.0,
          [0.25, -0.75]
        ],
        expected: [[1.25, 0.25]]
      },
      {
        name: "Batch size 3",
        args: [
          [[1.0, 0.0], [0.0, 1.0], [1.0, 1.0]],
          [[2.0, 1.0], [-1.0, 3.0]],
          [[1.0, 2.0]],
          [[1.0], [-1.0]],
          1.0,
          [1.0, 2.0]
        ],
        expected: [[4.0, 0.0], [4.0, 3.0], [7.0, 1.0]]
      },
      {
        name: "Alpha = 0 disables LoRA adapter",
        args: [
          [[3.0, 4.0]],
          [[1.0, -1.0], [2.0, 0.5]],
          [[9.0, 8.0], [7.0, 6.0]],
          [[5.0, 4.0], [3.0, 2.0]],
          0.0,
          [10.0, -5.0]
        ],
        expected: [[9.0, 3.0]]
      },
      {
        name: "Rectangular shapes (in=4, out=2, r=2)",
        args: [
          [[1.0, 2.0, 3.0, 4.0], [0.5, -1.0, 0.0, 2.0]],
          [[1.0, 0.0, -1.0, 0.5], [0.0, 1.0, 0.5, -0.5]],
          [[1.0, 0.0, 1.0, 0.0], [0.0, 1.0, 0.0, 1.0]],
          [[0.5, -0.5], [1.0, 0.5]],
          2.0,
          [0.5, -0.5]
        ],
        expected: [[-0.5, 8.0], [1.75, -1.5]]
      },
      {
        name: "Negative weights and fractional scale (alpha=1, r=2)",
        args: [
          [[-2.0, 3.0]],
          [[-1.0, 2.0]],
          [[1.0, -1.0], [2.0, 1.0]],
          [[2.0, -4.0]],
          1.0,
          null
        ],
        expected: [[5.0]]
      }
    ]
  },

  /* ==================== DAY 20 ==================== */
  {
    id: "lc-743-network-delay-time",
    lc: 743,
    lcSlug: "network-delay-time",
    day: 20,
    week: 3,
    category: "LeetCode",
    topic: "Dijkstra",
    diff: "Medium",
    title: "743. Network Delay Time",
    statement: `You are given a network of \`n\` nodes labeled \`1\` to \`n\`, and a list of directed travel times \`times[i] = [u, v, w]\` (edge \`u -> v\` with non-negative weight \`w\`).

A signal is sent from node \`k\`. Return the **minimum time** it takes for **all \`n\` nodes** to receive the signal, or \`-1\` if any node is unreachable.

**Example 1:**
\`times = [[2, 1, 1], [2, 3, 1], [3, 4, 1]], n = 4, k = 2\` -> \`2\`

**Example 2:**
\`times = [[1, 2, 1]], n = 2, k = 2\` -> \`-1\``,
    hints: [
      "Edge weights are non-negative, so Dijkstra's algorithm finds the shortest path from `k` to every reachable node.",
      "Use a min-heap storing `(distance, node)`. Skip popped entries whose `distance` is already worse than the settled shortest distance.",
      "Once all reachable nodes are settled, return `max(dist.values())` if `len(dist) == n`, else `-1`."
    ],
    complexity: "Time: O((V + E) log V) · Space: O(V + E)",
    fn: "network_delay_time",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `import heapq
from collections import defaultdict
from typing import List


def network_delay_time(times: List[List[int]], n: int, k: int) -> int:
    # Write your solution here
    pass
`,
    solution: `import heapq
from collections import defaultdict
from typing import List


def network_delay_time(times: List[List[int]], n: int, k: int) -> int:
    graph = defaultdict(list)
    for u, v, w in times:
        graph[u].append((v, w))

    dist = {}
    heap = [(0, k)]
    while heap:
        d, u = heapq.heappop(heap)
        if u in dist:
            continue
        dist[u] = d
        for v, w in graph[u]:
            if v not in dist:
                heapq.heappush(heap, (d + w, v))

    return max(dist.values()) if len(dist) == n else -1
`,
    explanation: `### Approach: Dijkstra's Shortest Path with Min-Heap
Because all edge weights are \`>= 0\`, the first time a node \`u\` is popped from the min-heap, its distance \`d\` is guaranteed to be optimal.

1. Build a directed adjacency list \`graph[u] -> [(v, w), ...]\`.
2. Push \`(0, k)\` onto a min-heap.
3. Pop \`(d, u)\`: if \`u\` is already in \`dist\`, ignore this stale entry; otherwise record \`dist[u] = d\` and relax all outgoing edges.
4. If \`len(dist) == n\`, the network delay is \`max(dist.values())\`; otherwise return \`-1\`.

### Complexity
- **Time:** \`O(E log V)\` (or \`O((V + E) log V)\`).
- **Space:** \`O(V + E)\`.`,
    tests: [
      { name: "Standard 4-node graph", args: [[[2, 1, 1], [2, 3, 1], [3, 4, 1]], 4, 2], expected: 2 },
      { name: "Two nodes reachable", args: [[[1, 2, 1]], 2, 1], expected: 1 },
      { name: "Unreachable node", args: [[[1, 2, 1]], 2, 2], expected: -1 },
      { name: "Single node", args: [[], 1, 1], expected: 0 },
      { name: "Indirect path faster than direct edge", args: [[[1, 2, 10], [1, 3, 1], [3, 2, 2]], 3, 1], expected: 3 },
      { name: "Directed cycle", args: [[[1, 2, 1], [2, 3, 2], [3, 1, 3]], 3, 1], expected: 3 },
      { name: "Zero-weight edges", args: [[[1, 2, 0], [2, 3, 0]], 3, 1], expected: 0 },
      { name: "Diamond with competing paths", args: [[[1, 2, 4], [1, 3, 2], [3, 2, 1], [2, 4, 5], [3, 4, 10]], 4, 1], expected: 8 }
    ]
  },

  {
    id: "lc-127-word-ladder",
    lc: 127,
    lcSlug: "word-ladder",
    day: 20,
    week: 3,
    category: "LeetCode",
    topic: "Graph BFS",
    diff: "Hard",
    title: "127. Word Ladder",
    statement: `Given \`begin_word\`, \`end_word\`, and a dictionary \`word_list\`, return the **number of words** in the shortest transformation sequence from \`begin_word\` to \`end_word\`, or \`0\` if no such sequence exists.

Each step changes **exactly one letter**, and every intermediate word (including \`end_word\`) must be in \`word_list\`.

**Example 1:**
\`begin_word = "hit", end_word = "cog", word_list = ["hot","dot","dog","lot","log","cog"]\` -> \`5\` (\`hit -> hot -> dot -> dog -> cog\`)

**Example 2:**
\`begin_word = "hit", end_word = "cog", word_list = ["hot","dot","dog","lot","log"]\` -> \`0\``,
    hints: [
      "Treat each word as a graph node where two words share an edge if they differ by 1 character. Unweighted shortest path = BFS.",
      "Avoid O(N^2) pairwise comparisons by either grouping words into wildcard pattern buckets (`h*t -> ['hot', 'hit']`) or trying all 26 letter substitutions per position against a hash set.",
      "If `end_word` is not in `word_list`, return `0` immediately."
    ],
    complexity: "Time: O(N · L^2) · Space: O(N · L)",
    fn: "ladder_length",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `from collections import defaultdict, deque
from typing import List


def ladder_length(begin_word: str, end_word: str, word_list: List[str]) -> int:
    # Write your solution here
    pass
`,
    solution: `from collections import defaultdict, deque
from typing import List


def ladder_length(begin_word: str, end_word: str, word_list: List[str]) -> int:
    word_set = set(word_list)
    if end_word not in word_set:
        return 0

    L = len(begin_word)
    patterns = defaultdict(list)
    for word in word_set:
        for i in range(L):
            patterns[word[:i] + "*" + word[i + 1:]].append(word)

    q = deque([(begin_word, 1)])
    visited = {begin_word}
    while q:
        word, steps = q.popleft()
        if word == end_word:
            return steps
        for i in range(L):
            pat = word[:i] + "*" + word[i + 1:]
            for nxt in patterns[pat]:
                if nxt not in visited:
                    visited.add(nxt)
                    q.append((nxt, steps + 1))
            patterns[pat] = []
    return 0
`,
    explanation: `### Approach: BFS over Wildcard Pattern Buckets
1. If \`end_word\` is not in \`word_set\`, no transformation is possible -> return \`0\`.
2. Precompute wildcard buckets: for each word of length \`L\`, map \`word[:i] + "*" + word[i+1:]\` to that word. Any two words sharing a bucket differ by one letter.
3. Run BFS starting from \`(begin_word, 1)\`. After expanding a pattern bucket, clear it (\`patterns[pat] = []\`) so the same bucket is never scanned twice.

### Complexity
- **Time:** \`O(N · L^2)\` where \`N = len(word_list)\` and \`L = len(begin_word)\`.
- **Space:** \`O(N · L^2)\` for the pattern index.

### Interview Follow-Up
**Bidirectional BFS** expands from whichever frontier (\`begin\` or \`end\`) is smaller, cutting the search space dramatically on dense graphs.`,
    tests: [
      { name: "Standard example", args: ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]], expected: 5 },
      { name: "end_word missing from word_list", args: ["hit", "cog", ["hot", "dot", "dog", "lot", "log"]], expected: 0 },
      { name: "Direct 1-step transformation", args: ["a", "c", ["a", "b", "c"]], expected: 2 },
      { name: "Disconnected dictionary", args: ["cat", "dog", ["cot", "bat", "bog"]], expected: 0 },
      { name: "Empty word list", args: ["hit", "hot", []], expected: 0 },
      { name: "begin_word included in word_list", args: ["hot", "dog", ["hot", "dog", "dot"]], expected: 3 },
      { name: "Multiple paths (choose shortest)", args: ["red", "tax", ["ted", "tex", "red", "tax", "tad", "den", "rex", "pee"]], expected: 4 },
      { name: "4-letter word chain", args: ["cold", "warm", ["cord", "card", "ward", "warm", "told", "gold"]], expected: 5 }
    ]
  },

  /* ==================== DAY 21 ==================== */
  {
    id: "lc-180-consecutive-numbers",
    lc: 180,
    lcSlug: "consecutive-numbers",
    day: 21,
    week: 3,
    category: "SQL",
    topic: "SQL",
    diff: "Medium",
    title: "180. Consecutive Numbers (SQL)",
    statement: `Table: \`Logs(id INT PRIMARY KEY, num INT)\` where \`id\` is an autoincrementing sequence starting from \`1\`.

Write a SQL query (SQLite) to find all numbers that appear **at least three times consecutively**.

Return a single column named \`ConsecutiveNums\` with **distinct** values in any order.

**Example:**
\`Logs = [(1, 1), (2, 1), (3, 1), (4, 2), (5, 1), (6, 2), (7, 2)]\` -> \`[[1]]\``,
    hints: [
      "Use window functions `LEAD(num, 1) OVER (ORDER BY id)` and `LEAD(num, 2) OVER (ORDER BY id)` (or `LAG` and `LEAD`) in a CTE.",
      "Filter where `num = next1 AND num = next2`, and wrap with `SELECT DISTINCT` so a run of 4+ identical numbers only appears once.",
      "Alternatively, self-join `Logs` three times on `l1.id + 1 = l2.id AND l2.id + 1 = l3.id`."
    ],
    complexity: "Time: O(N log N) window sort (or O(N) with PK index)",
    fn: null,
    kind: "sql",
    cmp: "unordered_rows",
    adapter: null,
    starter: `-- Write your SQLite query below
SELECT DISTINCT num AS ConsecutiveNums
FROM Logs
WHERE 1 = 0;
`,
    solution: `WITH numbered AS (
    SELECT
        num,
        LEAD(num, 1) OVER (ORDER BY id) AS n1,
        LEAD(num, 2) OVER (ORDER BY id) AS n2
    FROM Logs
)
SELECT DISTINCT num AS ConsecutiveNums
FROM numbered
WHERE num = n1 AND num = n2;
`,
    explanation: `### Approach: Window Functions (\`LEAD\`)
Using \`LEAD(num, 1)\` and \`LEAD(num, 2)\` ordered by \`id\` inspects each row alongside its next two neighbors in a single pass:
1. Build a CTE computing \`n1\` and \`n2\` for every row.
2. Keep rows where \`num = n1 AND num = n2\`.
3. Apply \`SELECT DISTINCT\` so a run of length 4+ (or multiple runs of the same value) is returned only once.

### Note on \`id\` Gaps
If \`id\` values can have gaps and "consecutive" strictly means \`id, id+1, id+2\`, also fetch \`LEAD(id, 1)\` and \`LEAD(id, 2)\` and check \`id1 = id + 1 AND id2 = id + 2\`.`,
    tests: [
      {
        name: "LeetCode example",
        setup: `CREATE TABLE Logs (id INT PRIMARY KEY, num INT);
INSERT INTO Logs VALUES (1,1),(2,1),(3,1),(4,2),(5,1),(6,2),(7,2);`,
        expected: [[1]]
      },
      {
        name: "No number appears 3 times consecutively",
        setup: `CREATE TABLE Logs (id INT PRIMARY KEY, num INT);
INSERT INTO Logs VALUES (1,1),(2,2),(3,1),(4,2),(5,1);`,
        expected: []
      },
      {
        name: "Multiple distinct qualifying numbers",
        setup: `CREATE TABLE Logs (id INT PRIMARY KEY, num INT);
INSERT INTO Logs VALUES (1,1),(2,1),(3,1),(4,2),(5,2),(6,2),(7,3);`,
        expected: [[1], [2]]
      },
      {
        name: "Long run of 6 returns distinct once",
        setup: `CREATE TABLE Logs (id INT PRIMARY KEY, num INT);
INSERT INTO Logs VALUES (1,5),(2,5),(3,5),(4,5),(5,5),(6,5);`,
        expected: [[5]]
      },
      {
        name: "Two separate runs of the same number",
        setup: `CREATE TABLE Logs (id INT PRIMARY KEY, num INT);
INSERT INTO Logs VALUES (1,3),(2,3),(3,3),(4,9),(5,3),(6,3),(7,3);`,
        expected: [[3]]
      },
      {
        name: "Negative numbers",
        setup: `CREATE TABLE Logs (id INT PRIMARY KEY, num INT);
INSERT INTO Logs VALUES (1,-1),(2,-1),(3,-1),(4,0),(5,0);`,
        expected: [[-1]]
      },
      {
        name: "Fewer than 3 rows",
        setup: `CREATE TABLE Logs (id INT PRIMARY KEY, num INT);
INSERT INTO Logs VALUES (1,7),(2,7);`,
        expected: []
      },
      {
        name: "Empty table",
        setup: `CREATE TABLE Logs (id INT PRIMARY KEY, num INT);`,
        expected: []
      }
    ]
  },

  {
    id: "lc-184-dept-highest-salary",
    lc: 184,
    lcSlug: "department-highest-salary",
    day: 21,
    week: 3,
    category: "SQL",
    topic: "SQL",
    diff: "Medium",
    title: "184. Department Highest Salary (SQL)",
    statement: `Tables:
- \`Employee(id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT)\`
- \`Department(id INT PRIMARY KEY, name TEXT)\`

Write a SQL query (SQLite) to find employees who have the **highest salary in each department**. If multiple employees tie for the highest salary in a department, return **all** of them.

Return columns: \`Department, Employee, Salary\` in any order.`,
    hints: [
      "Join `Employee` with `Department` on `e.departmentId = d.id`.",
      "Use `DENSE_RANK() OVER (PARTITION BY e.departmentId ORDER BY e.salary DESC)` (or `RANK()` / `MAX(e.salary) OVER (PARTITION BY e.departmentId)`).",
      "Filter the CTE to `rnk = 1` (or `salary = max_salary`) so tied top earners are all preserved."
    ],
    complexity: "Time: O(N log N) window partition sort",
    fn: null,
    kind: "sql",
    cmp: "unordered_rows",
    adapter: null,
    starter: `-- Write your SQLite query below
SELECT
    d.name AS Department,
    e.name AS Employee,
    e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id
WHERE 1 = 0;
`,
    solution: `WITH ranked AS (
    SELECT
        d.name AS Department,
        e.name AS Employee,
        e.salary AS Salary,
        DENSE_RANK() OVER (
            PARTITION BY e.departmentId
            ORDER BY e.salary DESC
        ) AS rnk
    FROM Employee e
    JOIN Department d ON e.departmentId = d.id
)
SELECT Department, Employee, Salary
FROM ranked
WHERE rnk = 1;
`,
    explanation: `### Approach: Partitioned Window Function (\`DENSE_RANK\`)
1. Inner-join \`Employee\` and \`Department\` so departments with zero employees are excluded.
2. Partition by \`e.departmentId\` and order by \`e.salary DESC\` using \`DENSE_RANK()\` (or \`RANK()\`).
3. Keep \`rnk = 1\` — this naturally returns every employee tied for the top salary in their department.

### Why Not \`ROW_NUMBER()\`?
\`ROW_NUMBER()\` arbitrarily picks one row during a tie and would drop co-leaders.`,
    tests: [
      {
        name: "LeetCode example with tie in IT",
        setup: `CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'IT'),(2,'Sales');
INSERT INTO Employee VALUES
  (1,'Joe',70000,1),(2,'Jim',90000,1),(3,'Henry',80000,2),(4,'Sam',60000,2),(5,'Max',90000,1);`,
        expected: [["IT", "Jim", 90000], ["IT", "Max", 90000], ["Sales", "Henry", 80000]]
      },
      {
        name: "Single department, single employee",
        setup: `CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'AI');
INSERT INTO Employee VALUES (1,'Ada',150000,1);`,
        expected: [["AI", "Ada", 150000]]
      },
      {
        name: "Department with no employees is excluded",
        setup: `CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'Eng'),(2,'EmptyDept');
INSERT INTO Employee VALUES (1,'Bob',100000,1),(2,'Sue',120000,1);`,
        expected: [["Eng", "Sue", 120000]]
      },
      {
        name: "All employees in department tied",
        setup: `CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'ML');
INSERT INTO Employee VALUES (1,'A',120,1),(2,'B',120,1),(3,'C',120,1);`,
        expected: [["ML", "A", 120], ["ML", "B", 120], ["ML", "C", 120]]
      },
      {
        name: "Three departments",
        setup: `CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'Core'),(2,'Infra'),(3,'Research');
INSERT INTO Employee VALUES
  (1,'E1',100,1),(2,'E2',200,1),
  (3,'E3',150,2),(4,'E4',140,2),
  (5,'E5',300,3),(6,'E6',300,3);`,
        expected: [["Core", "E2", 200], ["Infra", "E3", 150], ["Research", "E5", 300], ["Research", "E6", 300]]
      },
      {
        name: "Empty Employee table",
        setup: `CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'IT');`,
        expected: []
      },
      {
        name: "Same top salary across different departments",
        setup: `CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'A'),(2,'B');
INSERT INTO Employee VALUES (1,'U1',500,1),(2,'U2',400,1),(3,'U3',500,2);`,
        expected: [["A", "U1", 500], ["B", "U3", 500]]
      },
      {
        name: "Zero salary edge case",
        setup: `CREATE TABLE Department (id INT PRIMARY KEY, name TEXT);
CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT);
INSERT INTO Department VALUES (1,'Interns');
INSERT INTO Employee VALUES (1,'Pat',0,1),(2,'Kim',0,1);`,
        expected: [["Interns", "Pat", 0], ["Interns", "Kim", 0]]
      }
    ]
  }
]);
