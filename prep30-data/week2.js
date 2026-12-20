/* Week 2 (Days 8–14): Binary Search, Linked Lists, Caching, Trees, Tries & AI/ML Math Drills */
window.PREP30_PROBLEMS = (window.PREP30_PROBLEMS || []).concat([
  /* ==================== DAY 8 ==================== */
  {
    id: "lc-33-search-rotated",
    lc: 33,
    lcSlug: "search-in-rotated-sorted-array",
    day: 8,
    week: 2,
    category: "LeetCode",
    topic: "Binary Search",
    diff: "Medium",
    title: "33. Search in Rotated Sorted Array",
    statement: `An integer array \`nums\` sorted in ascending order (with **distinct** values) is possibly rotated at an unknown pivot index \`k\` so that the array becomes \`[nums[k], nums[k+1], ..., nums[n-1], nums[0], ..., nums[k-1]]\`.

Given the rotated array \`nums\` and an integer \`target\`, return the index of \`target\` if it is in \`nums\`, or \`-1\` if it is not. You must write an algorithm with \`O(log n)\` runtime complexity.

**Example:**
\`nums = [4, 5, 6, 7, 0, 1, 2], target = 0\` → \`4\``,
    hints: [
      "At any midpoint `mid`, at least one of the two halves `[l..mid]` or `[mid..r]` is strictly sorted.",
      "Compare `nums[l] <= nums[mid]` to determine whether the left half is sorted; then check if `target` lies within that sorted half's bounds.",
      "Be careful with `<=` on `nums[l] <= nums[mid]` so that 2-element windows where `l == mid` are handled correctly."
    ],
    complexity: "Time: O(log n) · Space: O(1)",
    fn: "search",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def search(nums: list[int], target: int) -> int:
    # Return the index of target in rotated sorted array nums, or -1
    pass
`,
    solution: `def search(nums: list[int], target: int) -> int:
    l, r = 0, len(nums) - 1
    while l <= r:
        mid = (l + r) // 2
        if nums[mid] == target:
            return mid
        if nums[l] <= nums[mid]:
            if nums[l] <= target < nums[mid]:
                r = mid - 1
            else:
                l = mid + 1
        else:
            if nums[mid] < target <= nums[r]:
                l = mid + 1
            else:
                r = mid - 1
    return -1
`,
    explanation: `### Pattern: Modified Binary Search (Identify the Sorted Half)
Because \`nums\` was originally strictly increasing and rotated once, splitting at \`mid\` always leaves at least one half completely sorted.

1. If \`nums[l] <= nums[mid]\`, the left half \`[l..mid]\` is sorted. Check if \`nums[l] <= target < nums[mid]\`; if so, discard the right half, otherwise discard the left half.
2. Otherwise, the right half \`[mid..r]\` is sorted. Check if \`nums[mid] < target <= nums[r]\`; if so, search right, otherwise search left.

### Key Edge Cases
- \`nums[l] <= nums[mid]\` (not \`<\`) handles the 2-element case where \`mid == l\`.
- Unrotated arrays and single-element arrays work naturally with no extra branches.`,
    tests: [
      { args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4 },
      { args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1 },
      { args: [[1], 0], expected: -1 },
      { args: [[1], 1], expected: 0 },
      { args: [[3, 1], 1], expected: 1 },
      { args: [[3, 1], 3], expected: 0 },
      { args: [[1, 2, 3, 4, 5], 4], expected: 3 },
      { args: [[5, 1, 3], 5], expected: 0 },
      { args: [[6, 7, 8, 1, 2, 3, 4, 5], 8], expected: 2 },
      { args: [[10, 20, -10, -5, 0, 5], -10], expected: 2 }
    ]
  },

  {
    id: "lc-875-koko-bananas",
    lc: 875,
    lcSlug: "koko-eating-bananas",
    day: 8,
    week: 2,
    category: "LeetCode",
    topic: "Binary Search",
    diff: "Medium",
    title: "875. Koko Eating Bananas",
    statement: `Koko loves to eat bananas. There are \`n\` piles of bananas, where the \`i\`-th pile has \`piles[i]\` bananas. The guards have gone and will return in \`h\` hours.

Koko can decide her bananas-per-hour eating speed \`k\`. Each hour, she chooses some pile and eats \`k\` bananas from it. If the pile has fewer than \`k\` bananas, she eats all of them and will not eat any more bananas during that hour.

Return the **minimum integer \`k\`** such that she can eat all the bananas within \`h\` hours.

**Example:**
\`piles = [3, 6, 7, 11], h = 8\` → \`4\``,
    hints: [
      "The feasibility function `can_finish(k)` is monotonic: if Koko can finish at speed `k`, she can also finish at any speed `k' > k`.",
      "Binary search on the answer space `k` in `[1, max(piles)]`.",
      "Hours needed for a pile `p` at speed `k` is `ceil(p / k)`, which in integer arithmetic is `(p + k - 1) // k`."
    ],
    complexity: "Time: O(n log(max(piles))) · Space: O(1)",
    fn: "min_eating_speed",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def min_eating_speed(piles: list[int], h: int) -> int:
    # Return the minimum integer eating speed k to finish within h hours
    pass
`,
    solution: `def min_eating_speed(piles: list[int], h: int) -> int:
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo
`,
    explanation: `### Pattern: Binary Search on the Answer Space
Instead of searching an index in \`piles\`, we search the monotonic predicate \`hours(k) <= h\` over \`k ∈ [1, max(piles)]\`.

- Lower bound \`lo = 1\` (minimum positive speed).
- Upper bound \`hi = max(piles)\` (finishes every pile in 1 hour, total \`len(piles) <= h\`).
- Use \`(p + mid - 1) // mid\` for exact integer ceiling division without floating-point rounding risk.
- When \`hours <= h\`, \`mid\` is feasible so keep it (\`hi = mid\`); otherwise exclude it (\`lo = mid + 1\`).`,
    tests: [
      { args: [[3, 6, 7, 11], 8], expected: 4 },
      { args: [[30, 11, 23, 4, 20], 5], expected: 30 },
      { args: [[30, 11, 23, 4, 20], 6], expected: 23 },
      { args: [[1], 1], expected: 1 },
      { args: [[10], 10], expected: 1 },
      { args: [[10], 3], expected: 4 },
      { args: [[5, 5, 5, 5], 8], expected: 3 },
      { args: [[1000000000], 2], expected: 500000000 },
      { args: [[2, 2], 100], expected: 1 }
    ]
  },

  /* ==================== DAY 9 ==================== */
  {
    id: "lc-981-time-based-kv",
    lc: 981,
    lcSlug: "time-based-key-value-store",
    day: 9,
    week: 2,
    category: "LeetCode",
    topic: "Binary Search / Design",
    diff: "Medium",
    title: "981. Time Based Key-Value Store",
    statement: `Design a time-based key-value data structure \`TimeMap\` that can store multiple values for the same key at different timestamps and retrieve the key's value at a certain timestamp.

Implement the \`TimeMap\` class:
- \`TimeMap()\`: Initializes the data structure.
- \`set(key: str, value: str, timestamp: int) -> None\`: Stores \`key\` with \`value\` at the given \`timestamp\`. All timestamps passed to \`set\` for a given key are **strictly increasing**.
- \`get(key: str, timestamp: int) -> str\`: Returns a value previously set for \`key\` with the **largest** \`timestamp_prev <= timestamp\`. If there are no such values, return \`""\`.

**Example:**
\`set("foo", "bar", 1)\`, \`get("foo", 1)\` → \`"bar"\`, \`get("foo", 3)\` → \`"bar"\``,
    hints: [
      "Since timestamps for `set` are strictly increasing, appending `(timestamp, value)` to a per-key list keeps each list sorted by timestamp.",
      "In `get`, binary search for the rightmost timestamp `<= timestamp` (e.g., `bisect_right` or a standard manual binary search).",
      "If the key doesn't exist or all stored timestamps are greater than the queried timestamp, return `\"\"`."
    ],
    complexity: "Time: O(1) set, O(log n) get · Space: O(n)",
    fn: "TimeMap",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter: `class TimeMap:
    def __init__(self) -> None:
        pass

    def set(self, key: str, value: str, timestamp: int) -> None:
        pass

    def get(self, key: str, timestamp: int) -> str:
        pass
`,
    solution: `from bisect import bisect_right
from collections import defaultdict


class TimeMap:
    def __init__(self) -> None:
        self.times: dict[str, list[int]] = defaultdict(list)
        self.vals: dict[str, list[str]] = defaultdict(list)

    def set(self, key: str, value: str, timestamp: int) -> None:
        self.times[key].append(timestamp)
        self.vals[key].append(value)

    def get(self, key: str, timestamp: int) -> str:
        ts = self.times.get(key)
        if not ts:
            return ""
        idx = bisect_right(ts, timestamp) - 1
        return self.vals[key][idx] if idx >= 0 else ""
`,
    explanation: `### Pattern: Hash Map + Parallel Sorted Lists + Upper-Bound Binary Search
Storing parallel lists \`times[key]\` and \`vals[key]\` lets us call Python's C-optimized \`bisect_right(ts, timestamp)\` directly without tuple-comparison issues.

- \`bisect_right(ts, timestamp)\` returns the first index where \`ts[i] > timestamp\`.
- Therefore, \`idx = bisect_right(...) - 1\` is the largest index with \`ts[idx] <= timestamp\`.
- If \`idx < 0\`, every recorded timestamp is strictly after \`timestamp\`, so return \`""\`.`,
    tests: [
      {
        init: [],
        ops: [
          ["set", "foo", "bar", 1],
          ["get", "foo", 1],
          ["get", "foo", 3],
          ["set", "foo", "bar2", 4],
          ["get", "foo", 4],
          ["get", "foo", 5]
        ],
        expected: [null, "bar", "bar", null, "bar2", "bar2"]
      },
      {
        init: [],
        ops: [
          ["get", "missing", 1],
          ["set", "k", "v1", 5],
          ["get", "k", 4],
          ["get", "k", 5]
        ],
        expected: ["", null, "", "v1"]
      },
      {
        init: [],
        ops: [
          ["set", "love", "high", 10],
          ["set", "love", "low", 20],
          ["get", "love", 5],
          ["get", "love", 10],
          ["get", "love", 15],
          ["get", "love", 20],
          ["get", "love", 25]
        ],
        expected: [null, null, "", "high", "high", "low", "low"]
      },
      {
        init: [],
        ops: [
          ["set", "a", "a1", 1],
          ["set", "b", "b1", 2],
          ["set", "a", "a2", 3],
          ["get", "b", 1],
          ["get", "b", 3],
          ["get", "a", 2],
          ["get", "a", 3]
        ],
        expected: [null, null, null, "", "b1", "a1", "a2"]
      },
      {
        init: [],
        ops: [
          ["set", "x", "v1", 1],
          ["set", "x", "v2", 2],
          ["set", "x", "v3", 3],
          ["set", "x", "v4", 4],
          ["set", "x", "v5", 5],
          ["get", "x", 3],
          ["get", "x", 1],
          ["get", "x", 5]
        ],
        expected: [null, null, null, null, null, "v3", "v1", "v5"]
      },
      {
        init: [],
        ops: [
          ["set", "k", "same", 10],
          ["set", "k", "same", 20],
          ["set", "k", "diff", 30],
          ["get", "k", 15],
          ["get", "k", 25],
          ["get", "k", 30]
        ],
        expected: [null, null, null, "same", "same", "diff"]
      },
      {
        init: [],
        ops: [
          ["set", "t", "early", 1],
          ["set", "t", "late", 1000000],
          ["get", "t", 999999],
          ["get", "t", 1000000],
          ["get", "t", 1000001]
        ],
        expected: [null, null, "early", "late", "late"]
      },
      {
        init: [],
        ops: [
          ["set", "m", "a", 2],
          ["set", "m", "b", 4],
          ["set", "m", "c", 6],
          ["set", "m", "d", 8],
          ["get", "m", 1],
          ["get", "m", 2],
          ["get", "m", 7],
          ["get", "m", 9]
        ],
        expected: [null, null, null, null, "", "a", "c", "d"]
      }
    ]
  },

  {
    id: "lc-153-find-min-rotated",
    lc: 153,
    lcSlug: "find-minimum-in-rotated-sorted-array",
    day: 9,
    week: 2,
    category: "LeetCode",
    topic: "Binary Search",
    diff: "Medium",
    title: "153. Find Minimum in Rotated Sorted Array",
    statement: `Suppose an array of length \`n\` sorted in ascending order (with **unique** elements) is rotated between \`1\` and \`n\` times.

Given the rotated sorted array \`nums\`, return the **minimum element** of this array in \`O(log n)\` time.

**Example:**
\`nums = [3, 4, 5, 1, 2]\` → \`1\``,
    hints: [
      "Compare `nums[mid]` against `nums[r]` (the rightmost element of the current search window).",
      "If `nums[mid] > nums[r]`, the inflection point (minimum) must lie strictly to the right of `mid` (`l = mid + 1`).",
      "Otherwise `nums[mid] <= nums[r]`, meaning the minimum is at `mid` or to its left (`r = mid`)."
    ],
    complexity: "Time: O(log n) · Space: O(1)",
    fn: "find_min",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def find_min(nums: list[int]) -> int:
    # Return the minimum element in the rotated sorted array in O(log n)
    pass
`,
    solution: `def find_min(nums: list[int]) -> int:
    l, r = 0, len(nums) - 1
    while l < r:
        mid = (l + r) // 2
        if nums[mid] > nums[r]:
            l = mid + 1
        else:
            r = mid
    return nums[l]
`,
    explanation: `### Pattern: Binary Search Comparing \`mid\` Against \`r\`
Every element in the rotated left segment is strictly greater than \`nums[r]\`, while every element in the right segment (including the minimum) is \`<= nums[r]\`.

- If \`nums[mid] > nums[r]\`, \`mid\` is in the left segment, so the minimum is strictly to the right: \`l = mid + 1\`.
- Otherwise \`mid\` is in the right segment, so keep \`mid\` as a candidate: \`r = mid\`.
- When \`l == r\`, we have converged on the exact minimum.`,
    tests: [
      { args: [[3, 4, 5, 1, 2]], expected: 1 },
      { args: [[4, 5, 6, 7, 0, 1, 2]], expected: 0 },
      { args: [[11, 13, 15, 17]], expected: 11 },
      { args: [[1]], expected: 1 },
      { args: [[2, 1]], expected: 1 },
      { args: [[1, 2]], expected: 1 },
      { args: [[2, 3, 4, 5, 1]], expected: 1 },
      { args: [[-1, 0, 3, -5, -3, -2]], expected: -5 },
      { args: [[5, 1, 2, 3, 4]], expected: 1 }
    ]
  },

  {
    id: "drill-softmax-cross-entropy",
    lc: null,
    lcSlug: null,
    day: 9,
    week: 2,
    category: "AI / ML",
    topic: "Deep Learning Math",
    diff: "Medium",
    title: "Drill: Numerically Stable Softmax & Cross-Entropy",
    statement: `Implement \`stable_softmax_cross_entropy(logits, targets)\` in pure Python (using \`math\`) to compute the **mean cross-entropy loss** over a batch of predictions without numerical overflow or underflow.

- \`logits\`: 2D list of shape \`[batch_size][num_classes]\` containing raw unnormalized scores.
- \`targets\`: 1D list of length \`batch_size\` where \`targets[i]\` is the integer ground-truth class index for sample \`i\`.
- Return a single \`float\`: the mean cross-entropy loss across the batch.

Your implementation **must handle extreme logits** such as \`[[1000.0, 1001.0]]\` or \`[[-1000.0, -1001.0]]\` without raising \`OverflowError\` or returning \`NaN\`/\`inf\`.

**Example:**
\`logits = [[0.0, 0.0]], targets = [0]\` → \`0.69314718\` (\`ln(2)\`)`,
    hints: [
      "Subtract `m = max(row)` from every logit in a row before calling `math.exp`: `exp(x - m)` is always in `(0, 1]` and never overflows.",
      "Avoid computing `log(softmax(z))` via `math.log(exp(...) / sum)` directly — instead use the fused log-sum-exp identity: `loss = (m + log(sum(exp(z_j - m)))) - z_y`.",
      "The fused log-sum-exp formula prevents `log(0)` underflow when the target class has very low probability."
    ],
    complexity: "Time: O(B · C) · Space: O(1) auxiliary",
    fn: "stable_softmax_cross_entropy",
    kind: "func",
    cmp: "approx",
    adapter: null,
    starter: `import math

def stable_softmax_cross_entropy(logits: list[list[float]], targets: list[int]) -> float:
    # Compute mean cross-entropy loss across the batch using log-sum-exp trick
    pass
`,
    solution: `import math

def stable_softmax_cross_entropy(logits: list[list[float]], targets: list[int]) -> float:
    total_loss = 0.0
    for row, y in zip(logits, targets):
        m = max(row)
        log_sum_exp = m + math.log(sum(math.exp(x - m) for x in row))
        total_loss += log_sum_exp - row[y]
    return total_loss / len(logits)
`,
    explanation: `### Why Naive Softmax + Cross-Entropy Fails
Naive \`-log(exp(z_y) / sum(exp(z_j)))\` breaks in two ways:
1. **Overflow**: \`math.exp(1000.0)\` raises \`OverflowError\` in IEEE-754 float64 (limit is ~709.78).
2. **Underflow**: \`math.exp(-1000.0)\` underflows to \`0.0\`, causing \`0 / 0\` or \`log(0)\`.

### The Log-Sum-Exp Identity (What PyTorch \`F.cross_entropy\` Does)
For any constant \`m\` (choosing \`m = max(z)\`):
\`-log(softmax(z)_y) = log(sum_j exp(z_j)) - z_y = m + log(sum_j exp(z_j - m)) - z_y\`

- Every exponent \`z_j - m <= 0\`, so \`exp(z_j - m) ∈ [0, 1]\` and at least one term equals \`1.0\`.
- Thus the sum is in \`[1, C]\`, its \`log\` is always finite, and we never call \`log(0)\`.`,
    tests: [
      { args: [[[0.0, 0.0]], [0]], expected: 0.69314718 },
      { args: [[[0.0, 0.0, 0.0]], [2]], expected: 1.09861229 },
      { args: [[[1000.0, 1001.0]], [1]], expected: 0.31326169 },
      { args: [[[1000.0, 1001.0]], [0]], expected: 1.31326169 },
      { args: [[[-1000.0, -1001.0]], [0]], expected: 0.31326169 },
      { args: [[[2.0, 1.0, 0.1], [0.5, 2.5, 0.3]], [0, 1]], expected: 0.31853977 },
      { args: [[[10.0, 0.0, 0.0], [0.0, 10.0, 0.0]], [0, 1]], expected: 0.0000908 },
      { args: [[[10.0, 0.0]], [1]], expected: 10.0000454 },
      { args: [[[5.0]], [0]], expected: 0.0 },
      { args: [[[1.0, 2.0, 3.0, 4.0], [4.0, 3.0, 2.0, 1.0], [-1.0, 0.0, 1.0, 2.0]], [3, 0, 2]], expected: 0.77352303 }
    ]
  },

  /* ==================== DAY 10 ==================== */
  {
    id: "lc-206-reverse-linked-list",
    lc: 206,
    lcSlug: "reverse-linked-list",
    day: 10,
    week: 2,
    category: "LeetCode",
    topic: "Linked List",
    diff: "Easy",
    title: "206. Reverse Linked List",
    statement: `Given the \`head\` of a singly linked list (\`ListNode\` with \`val\` and \`next\`), reverse the list in-place and return the new head.

The test harness converts input lists using \`build_list(arr)\` and converts your returned \`ListNode\` back using \`list_to_arr(head)\`.

**Example:**
\`head = [1, 2, 3, 4, 5]\` → \`[5, 4, 3, 2, 1]\``,
    hints: [
      "Maintain two pointers: `prev = None` and `curr = head`.",
      "Before reversing `curr.next = prev`, save `nxt = curr.next` so you don't lose the rest of the list.",
      "When `curr` becomes `None`, `prev` is the new head."
    ],
    complexity: "Time: O(n) · Space: O(1)",
    fn: "reverse_list",
    kind: "func",
    cmp: "exact",
    adapter: "list_out",
    starter: `from typing import Optional

def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    # Reverse the singly linked list and return the new head
    pass
`,
    solution: `from typing import Optional

def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev
`,
    explanation: `### Pattern: Iterative Three-Pointer Reversal
At each step, save \`curr.next\`, redirect \`curr.next\` to \`prev\`, and advance \`prev\` and \`curr\` forward by one node.

### Why Iterative Over Recursive?
Both run in \`O(n)\` time, but the iterative approach uses \`O(1)\` space instead of \`O(n)\` call-stack frames and cannot hit Python's recursion limit on long lists.`,
    tests: [
      { args: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1] },
      { args: [[1, 2]], expected: [2, 1] },
      { args: [[]], expected: [] },
      { args: [[42]], expected: [42] },
      { args: [[-3, -1, 0, 2]], expected: [2, 0, -1, -3] },
      { args: [[1, 1, 1]], expected: [1, 1, 1] },
      { args: [[1, 2, 3, 2, 1]], expected: [1, 2, 3, 2, 1] },
      { args: [[10, 20, 30, 40, 50, 60]], expected: [60, 50, 40, 30, 20, 10] }
    ]
  },

  {
    id: "lc-141-linked-list-cycle",
    lc: 141,
    lcSlug: "linked-list-cycle",
    day: 10,
    week: 2,
    category: "LeetCode",
    topic: "Linked List",
    diff: "Easy",
    title: "141. Linked List Cycle",
    statement: `Given \`head\`, the head of a singly linked list (\`ListNode\`), determine if the linked list has a cycle in it.

Return \`True\` if there is a cycle in the linked list, otherwise return \`False\`. Can you solve it using \`O(1)\` (constant) memory?

**Example:**
\`head = [3, 2, 0, -4]\` with tail connected to index \`1\` → \`True\``,
    hints: [
      "Use Floyd's Tortoise and Hare (fast and slow pointers), both starting at `head`.",
      "Advance `slow` by 1 step and `fast` by 2 steps in a loop while `fast and fast.next`.",
      "If there is a cycle, `fast` is guaranteed to lap and meet `slow` (`slow is fast`). If `fast` reaches `None`, there is no cycle."
    ],
    complexity: "Time: O(n) · Space: O(1)",
    fn: "has_cycle",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter: `from typing import Optional

def has_cycle(head: Optional[ListNode]) -> bool:
    # Return True if the linked list contains a cycle, else False
    pass
`,
    solution: `from typing import Optional

def has_cycle(head: Optional[ListNode]) -> bool:
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False
`,
    explanation: `### Pattern: Floyd's Fast & Slow Pointers
If a cycle exists, once both pointers enter the cycle, the distance between \`fast\` and \`slow\` decreases by 1 on every iteration, so they must collide in at most \`cycle_length\` steps.

- Always check \`while fast and fast.next:\` before dereferencing \`fast.next.next\`.
- Use identity comparison (\`slow is fast\`) rather than value comparison (\`slow.val == fast.val\`), since distinct nodes can share the same value.`,
    tests: [
      {
        name: "Cycle at pos 1",
        inputDisplay: "head = [3, 2, 0, -4], pos = 1",
        code: `nodes = [ListNode(v) for v in [3, 2, 0, -4]]
for i in range(len(nodes) - 1):
    nodes[i].next = nodes[i + 1]
nodes[-1].next = nodes[1]
return has_cycle(nodes[0])`,
        expected: true
      },
      {
        name: "Two-node cycle at pos 0",
        inputDisplay: "head = [1, 2], pos = 0",
        code: `nodes = [ListNode(1), ListNode(2)]
nodes[0].next = nodes[1]
nodes[1].next = nodes[0]
return has_cycle(nodes[0])`,
        expected: true
      },
      {
        name: "Single node, no cycle",
        inputDisplay: "head = [1], pos = -1",
        code: `return has_cycle(ListNode(1))`,
        expected: false
      },
      {
        name: "Empty list",
        inputDisplay: "head = [], pos = -1",
        code: `return has_cycle(None)`,
        expected: false
      },
      {
        name: "Single node self-cycle",
        inputDisplay: "head = [1], pos = 0",
        code: `n = ListNode(1)
n.next = n
return has_cycle(n)`,
        expected: true
      },
      {
        name: "Acyclic list with duplicate values",
        inputDisplay: "head = [1, 2, 1, 2, 1], pos = -1",
        code: `return has_cycle(build_list([1, 2, 1, 2, 1]))`,
        expected: false
      },
      {
        name: "Cycle back to tail (self-loop at end)",
        inputDisplay: "head = [1, 2, 3, 4], pos = 3",
        code: `nodes = [ListNode(v) for v in [1, 2, 3, 4]]
for i in range(len(nodes) - 1):
    nodes[i].next = nodes[i + 1]
nodes[-1].next = nodes[3]
return has_cycle(nodes[0])`,
        expected: true
      },
      {
        name: "Longer list cycling back to head",
        inputDisplay: "head = [10, 20, 30, 40, 50], pos = 0",
        code: `nodes = [ListNode(v) for v in [10, 20, 30, 40, 50]]
for i in range(len(nodes) - 1):
    nodes[i].next = nodes[i + 1]
nodes[-1].next = nodes[0]
return has_cycle(nodes[0])`,
        expected: true
      }
    ]
  },

  {
    id: "lc-19-remove-nth-from-end",
    lc: 19,
    lcSlug: "remove-nth-node-from-end-of-list",
    day: 10,
    week: 2,
    category: "LeetCode",
    topic: "Linked List",
    diff: "Medium",
    title: "19. Remove Nth Node From End of List",
    statement: `Given the \`head\` of a singly linked list (\`ListNode\`), remove the \`n\`-th node from the **end** of the list and return its head.

Try to do this in **one pass**.

**Example:**
\`head = [1, 2, 3, 4, 5], n = 2\` → \`[1, 2, 3, 5]\``,
    hints: [
      "Prepend a sentinel `dummy = ListNode(0, head)` so removing the original head requires no special-case code.",
      "Advance a `fast` pointer `n` steps ahead of `slow` (both starting at `dummy`).",
      "Move `slow` and `fast` together until `fast.next` is `None`; then `slow.next` is the exact node to delete (`slow.next = slow.next.next`)."
    ],
    complexity: "Time: O(L) · Space: O(1)",
    fn: "remove_nth_from_end",
    kind: "func",
    cmp: "exact",
    adapter: "list_out",
    starter: `from typing import Optional

def remove_nth_from_end(head: Optional[ListNode], n: int) -> Optional[ListNode]:
    # Remove the n-th node from the end in one pass and return the new head
    pass
`,
    solution: `from typing import Optional

def remove_nth_from_end(head: Optional[ListNode], n: int) -> Optional[ListNode]:
    dummy = ListNode(0, head)
    slow = fast = dummy
    for _ in range(n):
        fast = fast.next
    while fast.next:
        slow = slow.next
        fast = fast.next
    slow.next = slow.next.next
    return dummy.next
`,
    explanation: `### Pattern: Dummy Head + Fixed-Gap Two Pointers
Maintaining a gap of \`n\` nodes between \`slow\` and \`fast\` ensures that when \`fast\` reaches the tail (\`fast.next is None\`), \`slow\` sits directly **before** the \`n\`-th node from the end.

- Using \`dummy = ListNode(0, head)\` handles deleting the first node (\`n == length\`) and single-node lists cleanly.
- Returning \`dummy.next\` always gives the updated head.`,
    tests: [
      { args: [[1, 2, 3, 4, 5], 2], expected: [1, 2, 3, 5] },
      { args: [[1], 1], expected: [] },
      { args: [[1, 2], 1], expected: [1] },
      { args: [[1, 2], 2], expected: [2] },
      { args: [[1, 2, 3, 4, 5], 5], expected: [2, 3, 4, 5] },
      { args: [[1, 2, 3, 4, 5], 1], expected: [1, 2, 3, 4] },
      { args: [[10, 20, 30], 2], expected: [10, 30] },
      { args: [[7, 7, 7, 7], 3], expected: [7, 7, 7] }
    ]
  },

  /* ==================== DAY 11 ==================== */
  {
    id: "lc-146-lru-cache",
    lc: 146,
    lcSlug: "lru-cache",
    day: 11,
    week: 2,
    category: "LeetCode",
    topic: "Design / Linked List",
    diff: "Medium",
    title: "146. LRU Cache",
    statement: `Design a data structure that follows the constraints of a **Least Recently Used (LRU) cache**.

Implement the \`LRUCache\` class:
- \`LRUCache(capacity: int)\`: Initialize the LRU cache with positive size \`capacity\`.
- \`get(key: int) -> int\`: Return the value of \`key\` if it exists, otherwise return \`-1\`. Marks \`key\` as most recently used.
- \`put(key: int, value: int) -> None\`: Update the value of \`key\` if it exists, or insert the key-value pair. If the number of keys exceeds \`capacity\`, evict the **least recently used** key.

Both \`get\` and \`put\` must run in **\`O(1)\` average time complexity**.`,
    hints: [
      "Combine a hash map (`key -> node`) for O(1) lookup with a doubly linked list for O(1) move-to-front and tail eviction.",
      "Use sentinel `head` and `tail` dummy nodes in your doubly linked list to eliminate `None` edge cases during removal and insertion.",
      "In Python, `collections.OrderedDict` implements this exact hash-map + doubly-linked-list structure (`move_to_end`, `popitem(last=False)`), though interviewers often ask you to know the manual DLL version too."
    ],
    complexity: "Time: O(1) get & put · Space: O(capacity)",
    fn: "LRUCache",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter: `class LRUCache:
    def __init__(self, capacity: int) -> None:
        pass

    def get(self, key: int) -> int:
        pass

    def put(self, key: int, value: int) -> None:
        pass
`,
    solution: `class _Node:
    __slots__ = ("key", "val", "prev", "next")

    def __init__(self, key: int = 0, val: int = 0) -> None:
        self.key = key
        self.val = val
        self.prev = None
        self.next = None


class LRUCache:
    def __init__(self, capacity: int) -> None:
        self.cap = capacity
        self.cache: dict[int, _Node] = {}
        self.head = _Node()
        self.tail = _Node()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node: _Node) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_front(self, node: _Node) -> None:
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.cache.get(key)
        if not node:
            return -1
        self._remove(node)
        self._add_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            node = self.cache[key]
            node.val = value
            self._remove(node)
            self._add_front(node)
            return
        if len(self.cache) == self.cap:
            lru = self.tail.prev
            self._remove(lru)
            del self.cache[lru.key]
        node = _Node(key, value)
        self.cache[key] = node
        self._add_front(node)
`,
    explanation: `### Pattern: Hash Map + Doubly Linked List with Sentinels
- The hash map \`cache[key] -> _Node\` gives \`O(1)\` access to any node.
- The doubly linked list maintains recency order: \`head.next\` is the **most recently used** (MRU), and \`tail.prev\` is the **least recently used** (LRU).
- Storing \`key\` inside each \`_Node\` is essential so that when we evict \`tail.prev\`, we know which key to delete from \`self.cache\`.
- Note: \`OrderedDict\` is a clean Pythonic alternative, but writing the two 2-line helpers \`_remove\` and \`_add_front\` demonstrates full mastery in interviews.`,
    tests: [
      {
        init: [2],
        ops: [
          ["put", 1, 1],
          ["put", 2, 2],
          ["get", 1],
          ["put", 3, 3],
          ["get", 2],
          ["put", 4, 4],
          ["get", 1],
          ["get", 3],
          ["get", 4]
        ],
        expected: [null, null, 1, null, -1, null, -1, 3, 4]
      },
      {
        init: [1],
        ops: [
          ["put", 1, 10],
          ["get", 1],
          ["put", 2, 20],
          ["get", 1],
          ["get", 2]
        ],
        expected: [null, 10, null, -1, 20]
      },
      {
        init: [2],
        ops: [
          ["put", 1, 1],
          ["put", 2, 2],
          ["put", 1, 10],
          ["put", 3, 3],
          ["get", 2],
          ["get", 1],
          ["get", 3]
        ],
        expected: [null, null, null, null, -1, 10, 3]
      },
      {
        init: [2],
        ops: [
          ["get", 99],
          ["put", 1, 1],
          ["get", 99],
          ["get", 1]
        ],
        expected: [-1, null, -1, 1]
      },
      {
        init: [3],
        ops: [
          ["put", 1, 1],
          ["put", 2, 2],
          ["put", 3, 3],
          ["get", 1],
          ["put", 4, 4],
          ["get", 2],
          ["get", 3],
          ["get", 4],
          ["get", 1]
        ],
        expected: [null, null, null, 1, null, -1, 3, 4, 1]
      },
      {
        init: [2],
        ops: [
          ["put", 2, 1],
          ["put", 1, 1],
          ["put", 2, 3],
          ["put", 4, 1],
          ["get", 1],
          ["get", 2]
        ],
        expected: [null, null, null, null, -1, 3]
      },
      {
        init: [2],
        ops: [
          ["put", 1, 100],
          ["put", 2, 200],
          ["put", 3, 300],
          ["put", 1, 101],
          ["get", 2],
          ["get", 3],
          ["get", 1]
        ],
        expected: [null, null, null, null, -1, 300, 101]
      },
      {
        init: [2],
        ops: [
          ["put", 1, 0],
          ["get", 1],
          ["put", 2, 0],
          ["get", 2]
        ],
        expected: [null, 0, null, 0]
      }
    ]
  },

  {
    id: "lc-23-merge-k-sorted-lists",
    lc: 23,
    lcSlug: "merge-k-sorted-lists",
    day: 11,
    week: 2,
    category: "LeetCode",
    topic: "Heap / Linked List",
    diff: "Hard",
    title: "23. Merge k Sorted Lists",
    statement: `You are given an array of \`k\` linked-lists \`lists\`, where each linked-list is sorted in ascending order.

Merge all the linked-lists into one sorted linked-list and return its head.

The test harness converts each inner array via \`build_list\` and converts your returned \`ListNode\` back via \`list_to_arr\`.

**Example:**
\`lists = [[1, 4, 5], [1, 3, 4], [2, 6]]\` → \`[1, 1, 2, 3, 4, 4, 5, 6]\``,
    hints: [
      "Push the head of every non-empty list into a min-heap.",
      "Because `ListNode` does not define `<`, store tuples `(node.val, idx, node)` in `heapq` where `idx` is a unique tie-breaker (such as the list index).",
      "Repeatedly pop the smallest node, attach it to your result tail, and push `node.next` if it exists."
    ],
    complexity: "Time: O(N log k) · Space: O(k)",
    fn: "merge_k_lists",
    kind: "func",
    cmp: "exact",
    adapter: "lists_out",
    starter: `from typing import Optional

def merge_k_lists(lists: list[Optional[ListNode]]) -> Optional[ListNode]:
    # Merge k sorted linked lists using a min-heap
    pass
`,
    solution: `import heapq
from typing import Optional


def merge_k_lists(lists: list[Optional[ListNode]]) -> Optional[ListNode]:
    heap: list[tuple[int, int, ListNode]] = []
    for i, node in enumerate(lists):
        if node:
            heapq.heappush(heap, (node.val, i, node))

    dummy = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    tail.next = None
    return dummy.next
`,
    explanation: `### Pattern: K-Way Merge with Min-Heap
At any moment, the next globally smallest node must be one of the at most \`k\` current frontier heads.

- A min-heap of size \`<= k\` selects the minimum frontier node in \`O(log k)\` time.
- Including the list index \`i\` in \`(node.val, i, node)\` guarantees Python never tries to compare two \`ListNode\` objects when values tie, because at most one node from list \`i\` is ever in the heap at once.
- Total work across all \`N\` nodes is \`O(N log k)\` with \`O(k)\` auxiliary space.`,
    tests: [
      { args: [[[1, 4, 5], [1, 3, 4], [2, 6]]], expected: [1, 1, 2, 3, 4, 4, 5, 6] },
      { args: [[]], expected: [] },
      { args: [[[]]], expected: [] },
      { args: [[[], [1]]], expected: [1] },
      { args: [[[], [], []]], expected: [] },
      { args: [[[-5, -1, 3], [-2, 0, 4], [-5, 2]]], expected: [-5, -5, -2, -1, 0, 2, 3, 4] },
      { args: [[[1, 2, 3]]], expected: [1, 2, 3] },
      { args: [[[5], [1], [3], [2], [4]]], expected: [1, 2, 3, 4, 5] },
      { args: [[[1, 1, 1], [1, 1], [2, 2]]], expected: [1, 1, 1, 1, 1, 2, 2] }
    ]
  },

  /* ==================== DAY 12 ==================== */
  {
    id: "lc-102-level-order",
    lc: 102,
    lcSlug: "binary-tree-level-order-traversal",
    day: 12,
    week: 2,
    category: "LeetCode",
    topic: "Trees / BFS",
    diff: "Medium",
    title: "102. Binary Tree Level Order Traversal",
    statement: `Given the \`root\` of a binary tree (\`TreeNode\` with \`val\`, \`left\`, \`right\`), return the **level order traversal** of its nodes' values (i.e., from left to right, level by level).

**Example:**
\`root = [3, 9, 20, None, None, 15, 7]\` → \`[[3], [9, 20], [15, 7]]\``,
    hints: [
      "Use a `collections.deque` initialized with `[root]` (if `root` is not `None`).",
      "At the start of each iteration, snapshot `level_size = len(q)` so you process exactly one level before moving to the next.",
      "Append non-`None` left and right children to `q` as you pop each node."
    ],
    complexity: "Time: O(n) · Space: O(w) ≤ O(n)",
    fn: "level_order",
    kind: "func",
    cmp: "exact",
    adapter: "tree",
    starter: `from typing import Optional

def level_order(root: Optional[TreeNode]) -> list[list[int]]:
    # Return node values grouped level by level from left to right
    pass
`,
    solution: `from collections import deque
from typing import Optional


def level_order(root: Optional[TreeNode]) -> list[list[int]]:
    if not root:
        return []
    res: list[list[int]] = []
    q = deque([root])
    while q:
        level: list[int] = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        res.append(level)
    return res
`,
    explanation: `### Pattern: Level-By-Level BFS
Snapshotting \`len(q)\` before the inner loop cleanly separates each depth level without storing \`(node, depth)\` tuples.

- Always guard \`if not root: return []\` up front.
- Space is proportional to the maximum width \`w\` of the tree (up to \`n/2\` for a complete binary tree).`,
    tests: [
      { args: [[3, 9, 20, null, null, 15, 7]], expected: [[3], [9, 20], [15, 7]] },
      { args: [[1]], expected: [[1]] },
      { args: [[]], expected: [] },
      { args: [[1, 2, null, 3, null, 4]], expected: [[1], [2], [3], [4]] },
      { args: [[1, null, 2, null, 3, null, 4]], expected: [[1], [2], [3], [4]] },
      { args: [[1, 2, 3, 4, 5, 6, 7]], expected: [[1], [2, 3], [4, 5, 6, 7]] },
      { args: [[0, -1, 1, -2, null, null, 2]], expected: [[0], [-1, 1], [-2, 2]] },
      { args: [[1, 2, 3, 4, null, null, 5]], expected: [[1], [2, 3], [4, 5]] }
    ]
  },

  {
    id: "lc-98-validate-bst",
    lc: 98,
    lcSlug: "validate-binary-search-tree",
    day: 12,
    week: 2,
    category: "LeetCode",
    topic: "Trees / BST",
    diff: "Medium",
    title: "98. Validate Binary Search Tree",
    statement: `Given the \`root\` of a binary tree (\`TreeNode\`), determine if it is a **valid binary search tree (BST)**.

A valid BST is defined as follows:
- The left subtree of a node contains only nodes with keys **strictly less** than the node's key.
- The right subtree of a node contains only nodes with keys **strictly greater** than the node's key.
- Both the left and right subtrees must also be binary search trees.

**Example:**
\`root = [2, 1, 3]\` → \`True\`; \`root = [5, 1, 4, None, None, 3, 6]\` → \`False\``,
    hints: [
      "Checking only `node.left.val < node.val < node.right.val` is NOT enough — a deep node in a right subtree could still be smaller than an ancestor!",
      "Pass an allowed open interval `(lo, hi)` down the recursion: `lo < node.val < hi`.",
      "Going left tightens the upper bound to `node.val`; going right tightens the lower bound to `node.val`."
    ],
    complexity: "Time: O(n) · Space: O(h)",
    fn: "is_valid_bst",
    kind: "func",
    cmp: "exact",
    adapter: "tree",
    starter: `from typing import Optional

def is_valid_bst(root: Optional[TreeNode]) -> bool:
    # Return True if root is a valid Binary Search Tree
    pass
`,
    solution: `from typing import Optional

def is_valid_bst(root: Optional[TreeNode]) -> bool:
    def dfs(node: Optional[TreeNode], lo: float, hi: float) -> bool:
        if not node:
            return True
        if not (lo < node.val < hi):
            return False
        return dfs(node.left, lo, node.val) and dfs(node.right, node.val, hi)

    return dfs(root, float("-inf"), float("inf"))
`,
    explanation: `### Pattern: Top-Down Range Propagation (DFS)
Every ancestor constrains all descendants in its left or right subtree. Passing \`(lo, hi)\` down the call stack enforces the full global BST invariant at every node.

- Strict inequalities (\`lo < node.val < hi\`) reject duplicate keys.
- Using \`float("-inf")\` and \`float("inf")\` works safely even for 32-bit or 64-bit integer boundary values like \`-2**31\` and \`2**31 - 1\`.
- Alternative: an inorder traversal must yield a strictly increasing sequence.`,
    tests: [
      { args: [[2, 1, 3]], expected: true },
      { args: [[5, 1, 4, null, null, 3, 6]], expected: false },
      { args: [[]], expected: true },
      { args: [[1]], expected: true },
      { args: [[2, 2, 2]], expected: false },
      { args: [[5, 4, 6, null, null, 3, 7]], expected: false },
      { args: [[10, 5, 15, null, null, 6, 20]], expected: false },
      { args: [[-2147483648, null, 2147483647]], expected: true },
      { args: [[8, 3, 10, 1, 6, null, 14, null, null, 4, 7, 13]], expected: true }
    ]
  },

  {
    id: "lc-235-lca-bst",
    lc: 235,
    lcSlug: "lowest-common-ancestor-of-a-binary-search-tree",
    day: 12,
    week: 2,
    category: "LeetCode",
    topic: "Trees / BST",
    diff: "Medium",
    title: "235. Lowest Common Ancestor of a BST",
    statement: `Given a binary search tree (BST) \`root\` and two nodes \`p\` and \`q\` in the BST (all node values are unique), return the **lowest common ancestor (LCA)** \`TreeNode\` of \`p\` and \`q\`.

A node is allowed to be a descendant of itself.

**Example:**
\`root = [6, 2, 8, 0, 4, 7, 9, None, None, 3, 5], p = 2, q = 8\` → node \`6\``,
    hints: [
      "Use the BST ordering property: if both `p.val` and `q.val` are smaller than `curr.val`, the LCA must be in the left subtree.",
      "If both `p.val` and `q.val` are greater than `curr.val`, the LCA must be in the right subtree.",
      "The first node where `p` and `q` split (or where `curr` equals `p` or `q`) is the LCA!"
    ],
    complexity: "Time: O(h) · Space: O(1)",
    fn: "lowest_common_ancestor",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter: `def lowest_common_ancestor(root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
    # Return the lowest common ancestor TreeNode of p and q in the BST
    pass
`,
    solution: `def lowest_common_ancestor(root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
    curr = root
    while curr:
        if p.val < curr.val and q.val < curr.val:
            curr = curr.left
        elif p.val > curr.val and q.val > curr.val:
            curr = curr.right
        else:
            return curr
    return root
`,
    explanation: `### Pattern: Iterative BST Walk to the Split Point
Unlike a general binary tree (which needs \`O(n)\` DFS), a BST lets us decide at each node whether both targets lie strictly left or strictly right:
- Both \`< curr.val\` → walk left.
- Both \`> curr.val\` → walk right.
- Otherwise, \`curr\` is either between \`p\` and \`q\` or equal to one of them, making \`curr\` the lowest common ancestor.

This runs in \`O(h)\` time and \`O(1)\` space.`,
    tests: [
      {
        name: "Split at root (2 and 8 -> 6)",
        inputDisplay: "root = [6,2,8,0,4,7,9,None,None,3,5], p = 2, q = 8",
        code: `root = build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5])
def find(n, v):
    while n and n.val != v:
        n = n.left if v < n.val else n.right
    return n
return lowest_common_ancestor(root, find(root, 2), find(root, 8)).val`,
        expected: 6
      },
      {
        name: "One node is ancestor of the other (2 and 4 -> 2)",
        inputDisplay: "root = [6,2,8,0,4,7,9,None,None,3,5], p = 2, q = 4",
        code: `root = build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5])
def find(n, v):
    while n and n.val != v:
        n = n.left if v < n.val else n.right
    return n
return lowest_common_ancestor(root, find(root, 2), find(root, 4)).val`,
        expected: 2
      },
      {
        name: "Swapped p and q order (8 and 2 -> 6)",
        inputDisplay: "root = [6,2,8,0,4,7,9,None,None,3,5], p = 8, q = 2",
        code: `root = build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5])
def find(n, v):
    while n and n.val != v:
        n = n.left if v < n.val else n.right
    return n
return lowest_common_ancestor(root, find(root, 8), find(root, 2)).val`,
        expected: 6
      },
      {
        name: "Deep subtree split (3 and 5 -> 4)",
        inputDisplay: "root = [6,2,8,0,4,7,9,None,None,3,5], p = 3, q = 5",
        code: `root = build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5])
def find(n, v):
    while n and n.val != v:
        n = n.left if v < n.val else n.right
    return n
return lowest_common_ancestor(root, find(root, 3), find(root, 5)).val`,
        expected: 4
      },
      {
        name: "Right subtree split (7 and 9 -> 8)",
        inputDisplay: "root = [6,2,8,0,4,7,9,None,None,3,5], p = 7, q = 9",
        code: `root = build_tree([6, 2, 8, 0, 4, 7, 9, None, None, 3, 5])
def find(n, v):
    while n and n.val != v:
        n = n.left if v < n.val else n.right
    return n
return lowest_common_ancestor(root, find(root, 7), find(root, 9)).val`,
        expected: 8
      },
      {
        name: "Two-node tree",
        inputDisplay: "root = [2, 1], p = 2, q = 1",
        code: `root = build_tree([2, 1])
return lowest_common_ancestor(root, root, root.left).val`,
        expected: 2
      },
      {
        name: "Left-skewed BST",
        inputDisplay: "root = [5, 4, None, 3, None, 2], p = 2, q = 4",
        code: `root = build_tree([5, 4, None, 3, None, 2])
def find(n, v):
    while n and n.val != v:
        n = n.left if v < n.val else n.right
    return n
return lowest_common_ancestor(root, find(root, 2), find(root, 4)).val`,
        expected: 4
      },
      {
        name: "Negative values in BST",
        inputDisplay: "root = [0, -5, 5, -10, -2, 2, 10], p = -10, q = -2",
        code: `root = build_tree([0, -5, 5, -10, -2, 2, 10])
def find(n, v):
    while n and n.val != v:
        n = n.left if v < n.val else n.right
    return n
return lowest_common_ancestor(root, find(root, -10), find(root, -2)).val`,
        expected: -5
      }
    ]
  },

  {
    id: "drill-mha-attention",
    lc: null,
    lcSlug: null,
    day: 12,
    week: 2,
    category: "AI / ML",
    topic: "Transformers",
    diff: "Hard",
    title: "Drill: Scaled Dot-Product & Multi-Head Attention (Causal Mask)",
    statement: `Implement \`causal_multi_head_attention(Q, K, V, num_heads)\` in pure Python (using \`math\`).

- \`Q\`, \`K\`, \`V\`: 2D lists of floats of shape \`[seq_len][d_model]\` (assume already projected into query, key, and value spaces, with \`d_model % num_heads == 0\`).
- \`num_heads\`: number of attention heads \`H\`, so each head has dimension \`d_k = d_model // num_heads\`.

For each head \`h ∈ [0, H - 1]\` operating on slice \`[h * d_k : (h + 1) * d_k]\`:
1. For each query position \`i\`, compute scaled dot-product scores only for causal key positions \`j <= i\` (masking future positions \`j > i\` to \`-inf\`):
   \`score(i, j) = dot(Q_h[i], K_h[j]) / sqrt(d_k)\`
2. Apply **numerically stable softmax** over \`j ∈ [0, i]\` (subtract the max score before \`math.exp\`).
3. Compute the weighted sum of \`V_h[j]\` for \`j ∈ [0, i]\`.
4. Concatenate all \`H\` head outputs along the last dimension and return the \`[seq_len][d_model]\` matrix.`,
    hints: [
      "Slice head `h` using columns `c0 = h * d_k` to `c1 = c0 + d_k`.",
      "Enforcing the causal mask in pure Python is even simpler than adding `-inf`: only iterate `j` from `0` to `i` inclusive!",
      "Always subtract `m = max(scores)` before `math.exp(s - m)` so large dot products don't overflow. Note that position `i = 0` always outputs `V[0]`."
    ],
    complexity: "Time: O(T² · d_model) · Space: O(T · d_model)",
    fn: "causal_multi_head_attention",
    kind: "func",
    cmp: "approx",
    adapter: null,
    starter: `import math

def causal_multi_head_attention(
    Q: list[list[float]],
    K: list[list[float]],
    V: list[list[float]],
    num_heads: int,
) -> list[list[float]]:
    # Return causal multi-head scaled dot-product attention output [seq_len][d_model]
    pass
`,
    solution: `import math

def causal_multi_head_attention(
    Q: list[list[float]],
    K: list[list[float]],
    V: list[list[float]],
    num_heads: int,
) -> list[list[float]]:
    seq_len = len(Q)
    d_model = len(Q[0])
    d_k = d_model // num_heads
    scale = math.sqrt(d_k)
    out = [[0.0] * d_model for _ in range(seq_len)]

    for h in range(num_heads):
        c0 = h * d_k
        c1 = c0 + d_k
        for i in range(seq_len):
            qi = Q[i][c0:c1]
            scores = [
                sum(qi[d] * K[j][c0 + d] for d in range(d_k)) / scale
                for j in range(i + 1)
            ]
            m = max(scores)
            exps = [math.exp(s - m) for s in scores]
            denom = sum(exps)
            weights = [e / denom for e in exps]
            for d in range(d_k):
                out[i][c0 + d] = sum(weights[j] * V[j][c0 + d] for j in range(i + 1))

    return out
`,
    explanation: `### Anatomy of Causal Multi-Head Attention
1. **Head splitting**: Each head \`h\` attends independently in a \`d_k = d_model // H\` subspace, allowing different heads to focus on different past positions simultaneously.
2. **Scaling by \`1 / sqrt(d_k)\`**: Prevents dot-product variance from growing linearly with \`d_k\`, which would otherwise saturate softmax and vanish gradients.
3. **Causal masking**: Position \`i\` can only attend to \`j <= i\`, preventing future tokens from leaking during autoregressive decoding.
4. **Stability**: Subtracting \`max(scores)\` ensures \`exp(s - m) ∈ (0, 1]\` even for extreme dot products.`,
    tests: [
      {
        args: [
          [[1.0, 2.0, 3.0, 4.0]],
          [[0.5, -0.5, 1.0, 0.0]],
          [[10.0, 20.0, 30.0, 40.0]],
          2
        ],
        expected: [[10.0, 20.0, 30.0, 40.0]]
      },
      {
        args: [
          [[0.0, 0.0], [0.0, 0.0], [0.0, 0.0]],
          [[0.0, 0.0], [0.0, 0.0], [0.0, 0.0]],
          [[2.0, 4.0], [4.0, 8.0], [6.0, 12.0]],
          1
        ],
        expected: [[2.0, 4.0], [3.0, 6.0], [4.0, 8.0]]
      },
      {
        args: [
          [[1.0, 0.0, 0.0, 1.0], [0.0, 1.0, 1.0, 0.0]],
          [[1.0, 0.0, 1.0, 0.0], [0.0, 1.0, 0.0, 1.0]],
          [[1.0, 2.0, 10.0, 20.0], [3.0, 4.0, 30.0, 40.0]],
          2
        ],
        expected: [[1.0, 2.0, 10.0, 20.0], [2.3395231, 3.3395231, 16.60476901, 26.60476901]]
      },
      {
        args: [
          [[100.0, 0.0], [100.0, 0.0]],
          [[100.0, 0.0], [0.0, 100.0]],
          [[5.0, 6.0], [99.0, 88.0]],
          1
        ],
        expected: [[5.0, 6.0], [5.0, 6.0]]
      },
      {
        args: [
          [[1.0, 1.0], [1.0, 1.0], [1.0, 1.0]],
          [[0.0, 0.0], [0.0, 0.0], [100.0, 100.0]],
          [[1.0, 2.0], [3.0, 4.0], [1000.0, 2000.0]],
          1
        ],
        expected: [[1.0, 2.0], [2.0, 3.0], [1000.0, 2000.0]]
      },
      {
        args: [
          [[0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0]],
          [[0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0], [0.0, 0.0, 0.0, 0.0]],
          [[1.0, 2.0, 3.0, 4.0], [5.0, 6.0, 7.0, 8.0], [9.0, 10.0, 11.0, 12.0]],
          2
        ],
        expected: [[1.0, 2.0, 3.0, 4.0], [3.0, 4.0, 5.0, 6.0], [5.0, 6.0, 7.0, 8.0]]
      },
      {
        args: [
          [[1.0, -1.0, 0.5, 0.5, -1.0, 0.0], [0.0, 1.0, -0.5, 1.0, 1.0, -1.0], [-1.0, 0.0, 1.0, -1.0, 0.5, 0.5]],
          [[1.0, 0.0, 0.5, -0.5, 0.0, 1.0], [-1.0, 1.0, 1.0, 0.0, 1.0, 0.0], [0.0, -1.0, 0.0, 1.0, -1.0, 1.0]],
          [[1.0, 0.0, 2.0, 1.0, -1.0, 3.0], [0.0, 2.0, -1.0, 0.5, 2.0, -1.0], [3.0, -1.0, 0.0, 2.0, 1.0, 0.0]],
          3
        ],
        expected: [
          [1.0, 0.0, 2.0, 1.0, -1.0, 3.0],
          [0.33023845, 1.3395231, 0.36776167, 0.72796028, 1.41328905, -0.21771873],
          [0.99201547, 0.86795528, 0.44580827, 0.88547931, 0.62992959, 0.74014082]
        ]
      },
      {
        args: [
          [[1.0, -1.0, 2.0, 0.0], [0.5, 1.0, -1.0, 2.0], [-1.0, 0.5, 0.0, -1.0], [2.0, 0.0, 1.0, 1.0]],
          [[1.0, 1.0, -1.0, 0.5], [-1.0, 0.5, 1.0, 1.0], [0.5, -1.0, 2.0, -0.5], [1.0, 2.0, 0.0, 1.0]],
          [[1.0, 2.0, 3.0, 4.0], [2.0, 1.0, 0.0, -1.0], [-1.0, 0.0, 2.0, 1.0], [4.0, 3.0, 2.0, 1.0]],
          4
        ],
        expected: [
          [1.0, 2.0, 3.0, 4.0],
          [1.26894142, 1.62245933, 2.64239123, 0.34470711],
          [1.40762147, 1.29446424, 1.66666667, 1.41318293],
          [1.95656754, 1.5, 1.55829297, 0.93624394]
        ]
      }
    ]
  },

  /* ==================== DAY 13 ==================== */
  {
    id: "lc-230-kth-smallest-bst",
    lc: 230,
    lcSlug: "kth-smallest-element-in-a-bst",
    day: 13,
    week: 2,
    category: "LeetCode",
    topic: "Trees / BST",
    diff: "Medium",
    title: "230. Kth Smallest Element in a BST",
    statement: `Given the \`root\` of a binary search tree (\`TreeNode\`) and an integer \`k\` (1-indexed), return the \`k\`-th smallest value of all the values of the nodes in the tree.

**Example:**
\`root = [3, 1, 4, None, 2], k = 1\` → \`1\``,
    hints: [
      "An inorder traversal (left → node → right) of a BST visits nodes in ascending sorted order.",
      "Use an iterative stack-based inorder traversal so you can stop immediately on the `k`-th visited node in `O(h + k)` time.",
      "Follow-up: if the BST is modified frequently, augment each node with its subtree size to answer queries in `O(h)`."
    ],
    complexity: "Time: O(h + k) · Space: O(h)",
    fn: "kth_smallest",
    kind: "func",
    cmp: "exact",
    adapter: "tree",
    starter: `from typing import Optional

def kth_smallest(root: Optional[TreeNode], k: int) -> int:
    # Return the k-th smallest (1-indexed) value in the BST
    pass
`,
    solution: `from typing import Optional

def kth_smallest(root: Optional[TreeNode], k: int) -> int:
    stack: list[TreeNode] = []
    curr = root
    while curr or stack:
        while curr:
            stack.append(curr)
            curr = curr.left
        curr = stack.pop()
        k -= 1
        if k == 0:
            return curr.val
        curr = curr.right
    return -1
`,
    explanation: `### Pattern: Iterative Inorder Traversal with Early Exit
Inorder traversal of a BST yields values in strictly ascending order. Using an explicit stack avoids visiting the entire tree when \`k\` is small:
- Push the left spine onto \`stack\`.
- Pop the next smallest node and decrement \`k\`.
- Return immediately once \`k == 0\`; otherwise move to \`curr.right\`.

This achieves \`O(h + k)\` time and \`O(h)\` space.`,
    tests: [
      { args: [[3, 1, 4, null, 2], 1], expected: 1 },
      { args: [[5, 3, 6, 2, 4, null, null, 1], 3], expected: 3 },
      { args: [[42], 1], expected: 42 },
      { args: [[3, 1, 4, null, 2], 4], expected: 4 },
      { args: [[5, 4, null, 3, null, 2, null, 1], 2], expected: 2 },
      { args: [[1, null, 2, null, 3, null, 4], 3], expected: 3 },
      { args: [[0, -5, 5, -10, -2, 2, 10], 4], expected: 0 },
      { args: [[4, 2, 6, 1, 3, 5, 7], 5], expected: 5 }
    ]
  },

  {
    id: "lc-124-tree-max-path-sum",
    lc: 124,
    lcSlug: "binary-tree-maximum-path-sum",
    day: 13,
    week: 2,
    category: "LeetCode",
    topic: "Trees / DFS",
    diff: "Hard",
    title: "124. Binary Tree Maximum Path Sum",
    statement: `A **path** in a binary tree is a sequence of nodes where each pair of adjacent nodes has an edge connecting them. A node can appear in the sequence **at most once**, and the path does not need to pass through the root.

Given the \`root\` of a non-empty binary tree (\`TreeNode\`), return the **maximum path sum** of any non-empty path.

**Example:**
\`root = [-10, 9, 20, None, None, 15, 7]\` → \`42\` (path \`15 → 20 → 7\`)`,
    hints: [
      "Separate two quantities at every node: (1) the best **arch** path that splits at this node (`left_gain + node.val + right_gain`), and (2) the best **single-branch** gain returned to the parent (`node.val + max(left_gain, right_gain)`).",
      "Clamp negative child gains to `0` (`max(dfs(child), 0)`) since taking a negative subtree only lowers the sum.",
      "Initialize the global `best` to `float('-inf')` (or `root.val`), NOT `0`, so all-negative trees return their largest single node."
    ],
    complexity: "Time: O(n) · Space: O(h)",
    fn: "max_path_sum",
    kind: "func",
    cmp: "exact",
    adapter: "tree",
    starter: `from typing import Optional

def max_path_sum(root: Optional[TreeNode]) -> int:
    # Return the maximum path sum of any non-empty path in the binary tree
    pass
`,
    solution: `from typing import Optional

def max_path_sum(root: Optional[TreeNode]) -> int:
    best = float("-inf")

    def max_gain(node: Optional[TreeNode]) -> int:
        nonlocal best
        if not node:
            return 0
        left_gain = max(max_gain(node.left), 0)
        right_gain = max(max_gain(node.right), 0)
        best = max(best, node.val + left_gain + right_gain)
        return node.val + max(left_gain, right_gain)

    max_gain(root)
    return int(best)
`,
    explanation: `### Pattern: Post-Order Tree DP (Arch vs. Single-Branch Gain)
Every valid path has a unique highest node (its LCA / "turning point"). During post-order DFS:
1. Compute \`left_gain = max(max_gain(node.left), 0)\` and \`right_gain = max(max_gain(node.right), 0)\` — dropping any negative branch.
2. Update \`best\` with the arch through \`node\`: \`node.val + left_gain + right_gain\`.
3. Return \`node.val + max(left_gain, right_gain)\` to the parent, because a path continuing upward can only pick **one** child branch.`,
    tests: [
      { args: [[1, 2, 3]], expected: 6 },
      { args: [[-10, 9, 20, null, null, 15, 7]], expected: 42 },
      { args: [[-3]], expected: -3 },
      { args: [[-2, -1, -3]], expected: -1 },
      { args: [[5]], expected: 5 },
      { args: [[2, -1]], expected: 2 },
      { args: [[1, -2, -3, 1, 3, -2, null, -1]], expected: 3 },
      { args: [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1]], expected: 48 },
      { args: [[9, 6, -3, null, null, -6, 2, null, null, 2, null, -6, -6, -6]], expected: 16 }
    ]
  },

  /* ==================== DAY 14 ==================== */
  {
    id: "lc-208-implement-trie",
    lc: 208,
    lcSlug: "implement-trie-prefix-tree",
    day: 14,
    week: 2,
    category: "LeetCode",
    topic: "Trie",
    diff: "Medium",
    title: "208. Implement Trie (Prefix Tree)",
    statement: `A **trie** (pronounced "try") or **prefix tree** is a tree data structure used to efficiently store and retrieve keys in a dataset of strings.

Implement the \`Trie\` class:
- \`Trie()\`: Initializes the trie object.
- \`insert(word: str) -> None\`: Inserts the string \`word\` into the trie.
- \`search(word: str) -> bool\`: Returns \`True\` if \`word\` is in the trie (was inserted), and \`False\` otherwise.
- \`starts_with(prefix: str) -> bool\`: Returns \`True\` if there is a previously inserted string that has the prefix \`prefix\`, and \`False\` otherwise.`,
    hints: [
      "Represent each node with a dictionary `children: dict[str, TrieNode]` and a boolean `is_end = False`.",
      "Share a helper `_traverse(s)` that walks down the trie for a string and returns the final node or `None`.",
      "`starts_with(prefix)` returns `node is not None`, while `search(word)` returns `node is not None and node.is_end`."
    ],
    complexity: "Time: O(L) per op · Space: O(total chars)",
    fn: "Trie",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter: `class Trie:
    def __init__(self) -> None:
        pass

    def insert(self, word: str) -> None:
        pass

    def search(self, word: str) -> bool:
        pass

    def starts_with(self, prefix: str) -> bool:
        pass
`,
    solution: `from typing import Optional


class _TrieNode:
    __slots__ = ("children", "is_end")

    def __init__(self) -> None:
        self.children: dict[str, _TrieNode] = {}
        self.is_end = False


class Trie:
    def __init__(self) -> None:
        self.root = _TrieNode()

    def insert(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = _TrieNode()
            node = node.children[ch]
        node.is_end = True

    def _find(self, s: str) -> Optional[_TrieNode]:
        node = self.root
        for ch in s:
            node = node.children.get(ch)
            if node is None:
                return None
        return node

    def search(self, word: str) -> bool:
        node = self._find(word)
        return node is not None and node.is_end

    def starts_with(self, prefix: str) -> bool:
        return self._find(prefix) is not None
`,
    explanation: `### Pattern: Prefix Tree with \`is_end\` Sentinel
Each edge is labeled by a character. A shared \`_find\` helper cleanly separates prefix presence (\`node is not None\`) from exact word membership (\`node.is_end\`).

- Using \`__slots__\` on \`_TrieNode\` significantly cuts per-node memory overhead in Python.
- Every operation takes \`O(L)\` time where \`L\` is the length of the word or prefix.`,
    tests: [
      {
        init: [],
        ops: [
          ["insert", "apple"],
          ["search", "apple"],
          ["search", "app"],
          ["starts_with", "app"],
          ["insert", "app"],
          ["search", "app"]
        ],
        expected: [null, true, false, true, null, true]
      },
      {
        init: [],
        ops: [
          ["search", "a"],
          ["starts_with", "a"],
          ["insert", "a"],
          ["search", "a"],
          ["starts_with", "a"]
        ],
        expected: [false, false, null, true, true]
      },
      {
        init: [],
        ops: [
          ["insert", "cat"],
          ["insert", "car"],
          ["insert", "cart"],
          ["search", "ca"],
          ["starts_with", "ca"],
          ["search", "car"],
          ["search", "cart"],
          ["search", "carts"]
        ],
        expected: [null, null, null, false, true, true, true, false]
      },
      {
        init: [],
        ops: [
          ["insert", "hello"],
          ["insert", "hello"],
          ["search", "hello"],
          ["starts_with", "hell"],
          ["search", "hell"]
        ],
        expected: [null, null, true, true, false]
      },
      {
        init: [],
        ops: [
          ["insert", "dog"],
          ["starts_with", "d"],
          ["starts_with", "do"],
          ["starts_with", "dog"],
          ["starts_with", "dogs"]
        ],
        expected: [null, true, true, true, false]
      },
      {
        init: [],
        ops: [
          ["insert", "ai"],
          ["insert", "aim"],
          ["insert", "air"],
          ["search", "ai"],
          ["search", "aim"],
          ["search", "air"],
          ["search", "aid"],
          ["starts_with", "ai"]
        ],
        expected: [null, null, null, true, true, true, false, true]
      },
      {
        init: [],
        ops: [
          ["insert", "xyz"],
          ["search", "xy"],
          ["search", "yz"],
          ["starts_with", "yz"],
          ["starts_with", "xy"]
        ],
        expected: [null, false, false, false, true]
      },
      {
        init: [],
        ops: [
          ["insert", "a"],
          ["insert", "ab"],
          ["insert", "abc"],
          ["search", "a"],
          ["search", "ab"],
          ["search", "abc"],
          ["search", "abcd"],
          ["starts_with", "abc"]
        ],
        expected: [null, null, null, true, true, true, false, true]
      }
    ]
  },

  {
    id: "lc-211-word-dictionary",
    lc: 211,
    lcSlug: "design-add-and-search-words-data-structure",
    day: 14,
    week: 2,
    category: "LeetCode",
    topic: "Trie / Backtracking",
    diff: "Medium",
    title: "211. Design Add and Search Words Data Structure",
    statement: `Design a data structure \`WordDictionary\` that supports adding new words and finding if a string matches any previously added string.

Implement the \`WordDictionary\` class:
- \`WordDictionary()\`: Initializes the object.
- \`add_word(word: str) -> None\`: Adds \`word\` to the data structure (lowercase English letters).
- \`search(word: str) -> bool\`: Returns \`True\` if any added string matches \`word\`. \`word\` may contain dots \`'.'\` where each dot can match **any single letter**.`,
    hints: [
      "Store words in a Trie just like LC 208 (`add_word` is identical to `Trie.insert`).",
      "For `search(word)`, use recursive DFS `(index, node)`: for a normal character follow `node.children.get(ch)`; for `'.'`, try all `child` nodes in `node.children.values()`.",
      "Base case: when `index == len(word)`, return `node.is_end`."
    ],
    complexity: "Time: O(L) add, O(26^d · L) worst-case search (d = dots) · Space: O(total chars)",
    fn: "WordDictionary",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter: `class WordDictionary:
    def __init__(self) -> None:
        pass

    def add_word(self, word: str) -> None:
        pass

    def search(self, word: str) -> bool:
        pass
`,
    solution: `class _WDNode:
    __slots__ = ("children", "is_end")

    def __init__(self) -> None:
        self.children: dict[str, _WDNode] = {}
        self.is_end = False


class WordDictionary:
    def __init__(self) -> None:
        self.root = _WDNode()

    def add_word(self, word: str) -> None:
        node = self.root
        for ch in word:
            if ch not in node.children:
                node.children[ch] = _WDNode()
            node = node.children[ch]
        node.is_end = True

    def search(self, word: str) -> bool:
        def dfs(idx: int, node: _WDNode) -> bool:
            if idx == len(word):
                return node.is_end
            ch = word[idx]
            if ch == ".":
                return any(dfs(idx + 1, child) for child in node.children.values())
            nxt = node.children.get(ch)
            return dfs(idx + 1, nxt) if nxt is not None else False

        return dfs(0, self.root)
`,
    explanation: `### Pattern: Trie + Backtracking DFS for Wildcards
A Trie handles exact character transitions in \`O(1)\` per character, while DFS naturally branches across all existing children whenever \`word[idx] == "."\`.

- Short-circuiting with \`any(...)\` stops immediately on the first matching path.
- Checking \`node.is_end\` only when \`idx == len(word)\` ensures a prefix like \`"ba"\` or \`".."\` does not falsely match \`"bad"\`.`,
    tests: [
      {
        init: [],
        ops: [
          ["add_word", "bad"],
          ["add_word", "dad"],
          ["add_word", "mad"],
          ["search", "pad"],
          ["search", "bad"],
          ["search", ".ad"],
          ["search", "b.."]
        ],
        expected: [null, null, null, false, true, true, true]
      },
      {
        init: [],
        ops: [
          ["search", "a"],
          ["search", "."],
          ["add_word", "a"],
          ["search", "a"],
          ["search", "."],
          ["search", ".."]
        ],
        expected: [false, false, null, true, true, false]
      },
      {
        init: [],
        ops: [
          ["add_word", "bad"],
          ["search", "..."],
          ["search", ".."],
          ["search", "...."]
        ],
        expected: [null, true, false, false]
      },
      {
        init: [],
        ops: [
          ["add_word", "at"],
          ["add_word", "and"],
          ["add_word", "an"],
          ["add_word", "add"],
          ["search", "a"],
          ["search", ".at"],
          ["add_word", "bat"],
          ["search", ".at"],
          ["search", "an."],
          ["search", "a.d."],
          ["search", "b."],
          ["search", "a.d"],
          ["search", "."]
        ],
        expected: [null, null, null, null, false, false, null, true, true, false, false, true, false]
      },
      {
        init: [],
        ops: [
          ["add_word", "abcde"],
          ["add_word", "axcye"],
          ["search", "a.c.e"],
          ["search", "a.c.z"],
          ["search", "....."],
          ["search", ".x.y."]
        ],
        expected: [null, null, true, false, true, true]
      },
      {
        init: [],
        ops: [
          ["add_word", "apple"],
          ["search", "app"],
          ["search", "app.."],
          ["add_word", "app"],
          ["search", "app"],
          ["search", "a.p"]
        ],
        expected: [null, false, true, null, true, true]
      },
      {
        init: [],
        ops: [
          ["add_word", "cat"],
          ["add_word", "cat"],
          ["search", "cat"],
          ["search", "c.t"],
          ["search", "c.r"]
        ],
        expected: [null, null, true, true, false]
      },
      {
        init: [],
        ops: [
          ["add_word", "ran"],
          ["add_word", "rune"],
          ["add_word", "runner"],
          ["add_word", "runs"],
          ["add_word", "add"],
          ["add_word", "adds"],
          ["search", "r.n"],
          ["search", "ru.n.e"],
          ["search", "add"],
          ["search", "add."],
          ["search", "....e."],
          ["search", "...s"]
        ],
        expected: [null, null, null, null, null, null, true, false, true, true, true, true]
      }
    ]
  }
]);
