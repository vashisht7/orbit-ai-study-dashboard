/* Week 1 (Days 1-7): Hash Maps, Two Pointers, Sliding Window, Stacks & SQL */
window.PREP30_PROBLEMS = (window.PREP30_PROBLEMS || []).concat([
  {
    id: "lc-1-two-sum",
    lc: 1,
    lcSlug: "two-sum",
    day: 1,
    week: 1,
    category: "LeetCode",
    topic: "Hash Map",
    diff: "Easy",
    title: "1. Two Sum",
    statement: `Given an array of integers \`nums\` and an integer \`target\`, return the indices \`[i, j]\` (\`i < j\`) of the two numbers such that they add up to \`target\`.

You may assume that each input has **exactly one solution**, and you may not use the same element twice.

**Example 1:**
\`\`\`
Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
Explanation: nums[0] + nums[1] == 9.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [3, 2, 4], target = 6
Output: [1, 2]
\`\`\`

**Constraints:**
- \`2 <= len(nums) <= 10^4\`
- \`-10^9 <= nums[i], target <= 10^9\`
- Only one valid answer exists.`,
    hints: [
      "A brute-force nested loop checks all pairs in O(n^2) time. What value do you need to find for each nums[i]?",
      "For each x = nums[i], you need complement = target - x. Checking whether complement appeared earlier takes O(1) average time with a dictionary.",
      "Store value -> index in a hash map as you iterate. Check for target - x BEFORE inserting x so you never reuse the same index."
    ],
    complexity: "Time: O(n) · Space: O(n)",
    fn: "two_sum",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def two_sum(nums: list[int], target: int) -> list[int]:
    # Write your solution here
    pass
`,
    solution: `def two_sum(nums: list[int], target: int) -> list[int]:
    seen: dict[int, int] = {}
    for i, num in enumerate(nums):
        comp = target - num
        if comp in seen:
            return [seen[comp], i]
        seen[num] = i
    return []
`,
    explanation: `### Pattern: Complement Hash Map (Single Pass)

Instead of checking every pair \`(i, j)\` in \`O(n^2)\`, record each visited number's index in a dictionary \`seen[num] = i\`.

1. At index \`i\`, compute \`comp = target - nums[i]\`.
2. If \`comp\` is already in \`seen\`, return \`[seen[comp], i]\` immediately (which guarantees \`seen[comp] < i\`).
3. Otherwise insert \`seen[nums[i]] = i\`.

**Key Pitfalls:**
- Inserting \`nums[i]\` before checking \`comp\` breaks inputs like \`nums = [3, 2, 4], target = 6\` where \`3 + 3 = 6\`.
- Using \`nums.index(comp)\` inside the loop degrades time complexity back to \`O(n^2)\`.`,
    tests: [
      { name: "Basic example", args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { name: "Non-zero start indices", args: [[3, 2, 4], 6], expected: [1, 2] },
      { name: "Duplicate values summing to target", args: [[3, 3], 6], expected: [0, 1] },
      { name: "Negative numbers", args: [[-3, 4, 3, 90], 0], expected: [0, 2] },
      { name: "Negative target", args: [[-10, -20, -35, -40, -50], -70], expected: [1, 4] },
      { name: "Zeros in array", args: [[0, 4, 3, 0], 0], expected: [0, 3] },
      { name: "Pair at last two positions", args: [[1, 5, 11, 13, 2, 8], 10], expected: [4, 5] },
      { name: "Large integers", args: [[1000000000, -1000000000, 500000000, 500000000], 1000000000], expected: [2, 3] }
    ]
  },

  {
    id: "lc-49-group-anagrams",
    lc: 49,
    lcSlug: "group-anagrams",
    day: 1,
    week: 1,
    category: "LeetCode",
    topic: "Hash Map",
    diff: "Medium",
    title: "49. Group Anagrams",
    statement: `Given an array of strings \`strs\`, group the **anagrams** together. You can return the answer in any order.

An anagram is a word or phrase formed by rearranging the letters of a different word or phrase, using all the original letters exactly once.

**Example 1:**
\`\`\`
Input: strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
Output: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]]
\`\`\`

**Example 2:**
\`\`\`
Input: strs = [""]
Output: [[""]]
\`\`\`

**Constraints:**
- \`1 <= len(strs) <= 10^4\`
- \`0 <= len(strs[i]) <= 100\`
- \`strs[i]\` consists of lowercase English letters.`,
    hints: [
      "Two strings are anagrams if and only if they have the exact same character frequencies.",
      "What immutable Python object can serve as a dictionary key representing a string's canonical form?",
      "Either tuple(sorted(s)) in O(k log k) per word, or a 26-element character count tuple in O(k) per word."
    ],
    complexity: "Time: O(n · k) · Space: O(n · k)",
    fn: "group_anagrams",
    kind: "func",
    cmp: "sorted2",
    adapter: null,
    starter: `def group_anagrams(strs: list[str]) -> list[list[str]]:
    # Write your solution here
    pass
`,
    solution: `from collections import defaultdict

def group_anagrams(strs: list[str]) -> list[list[str]]:
    groups: dict[tuple[int, ...], list[str]] = defaultdict(list)
    for word in strs:
        counts = [0] * 26
        for ch in word:
            counts[ord(ch) - ord("a")] += 1
        groups[tuple(counts)].append(word)
    return list(groups.values())
`,
    explanation: `### Pattern: Canonical Signature Hash Map

Every anagram shares an identical frequency signature across the 26 lowercase letters.

1. For each string \`word\`, build a 26-slot frequency list \`counts\` and convert it to a \`tuple(counts)\` so it is hashable.
2. Append \`word\` to \`groups[tuple(counts)]\`.
3. Return \`list(groups.values())\`.

**Complexity Tradeoff:**
- Counting tuple: \`O(n · k)\` time where \`k\` is max word length.
- Sorting each word (\`"".join(sorted(word))\`): \`O(n · k log k)\`, often slightly faster in Python for short words because \`sorted()\` runs in C, and generalizes cleanly to Unicode.`,
    tests: [
      { name: "Classic example", args: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]] },
      { name: "Single empty string", args: [[""]], expected: [[""]] },
      { name: "Single character", args: [["a"]], expected: [["a"]] },
      { name: "Multiple empty strings", args: [["", "", ""]], expected: [["", "", ""]] },
      { name: "All distinct no anagrams", args: [["abc", "def", "ghi"]], expected: [["abc"], ["def"], ["ghi"]] },
      { name: "All words are anagrams", args: [["abc", "bca", "cab", "cba"]], expected: [["abc", "bca", "cab", "cba"]] },
      { name: "Duplicate identical words", args: [["ab", "ba", "ab", "cd"]], expected: [["ab", "ba", "ab"], ["cd"]] },
      { name: "Repeated characters frequency check", args: [["aab", "aba", "abb", "bba", "bab"]], expected: [["aab", "aba"], ["abb", "bba", "bab"]] }
    ]
  },

  {
    id: "lc-347-top-k-frequent",
    lc: 347,
    lcSlug: "top-k-frequent-elements",
    day: 1,
    week: 1,
    category: "LeetCode",
    topic: "Hash Map / Heap",
    diff: "Medium",
    title: "347. Top K Frequent Elements",
    statement: `Given an integer array \`nums\` and an integer \`k\`, return the \`k\` most frequent elements. You may return the answer in any order.

**Example 1:**
\`\`\`
Input: nums = [1, 1, 1, 2, 2, 3], k = 2
Output: [1, 2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1], k = 1
Output: [1]
\`\`\`

**Constraints:**
- \`1 <= len(nums) <= 10^5\`
- \`-10^4 <= nums[i] <= 10^4\`
- \`k\` is in the range \`[1, number of unique elements]\`
- It is guaranteed that the answer is unique.

**Follow-up:** Your algorithm's time complexity must be better than \`O(n log n)\`.`,
    hints: [
      "First count frequencies with collections.Counter(nums) in O(n) time.",
      "A min-heap of size k achieves O(n log k), which is already better than O(n log n) when k << n.",
      "Can you reach strict O(n) time? Notice that no element's frequency can exceed len(nums), so you can use bucket sort indexed by frequency."
    ],
    complexity: "Time: O(n) · Space: O(n)",
    fn: "top_k_frequent",
    kind: "func",
    cmp: "sorted",
    adapter: null,
    starter: `def top_k_frequent(nums: list[int], k: int) -> list[int]:
    # Write your solution here
    pass
`,
    solution: `from collections import Counter

def top_k_frequent(nums: list[int], k: int) -> list[int]:
    counts = Counter(nums)
    buckets: list[list[int]] = [[] for _ in range(len(nums) + 1)]
    for num, freq in counts.items():
        buckets[freq].append(num)

    res: list[int] = []
    for freq in range(len(buckets) - 1, 0, -1):
        for num in buckets[freq]:
            res.append(num)
            if len(res) == k:
                return res
    return res
`,
    explanation: `### Pattern: Frequency Bucket Sort

Because an element can appear at most \`n = len(nums)\` times, frequencies are bounded integers in \`[1, n]\`.

1. Count occurrences with \`Counter(nums)\` in \`O(n)\`.
2. Create \`n + 1\` buckets where \`buckets[freq]\` holds all numbers appearing \`freq\` times.
3. Scan \`buckets\` from \`n\` down to \`1\`, collecting numbers until \`len(res) == k\`.

**Interview Talking Point:**
- Bucket sort is optimal \`O(n)\` time and \`O(n)\` space.
- If the input were an unbounded stream where \`n\` is huge and \`k\` is tiny, a size-\`k\` min-heap (\`heapq.nlargest(k, counts, key=counts.get)\`) uses \`O(u + k)\` space and \`O(u log k)\` time where \`u\` is unique keys.`,
    tests: [
      { name: "Classic example", args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] },
      { name: "Single element", args: [[1], 1], expected: [1] },
      { name: "Negative numbers", args: [[-1, -1, -2, -2, -2, 3], 2], expected: [-2, -1] },
      { name: "All unique elements k equals n", args: [[4, 1, 9, 2], 4], expected: [1, 2, 4, 9] },
      { name: "Top 1 clear winner", args: [[5, 3, 5, 2, 5, 1, 3], 1], expected: [5] },
      { name: "Zeros and negatives", args: [[0, 0, 0, -5, -5, 7], 2], expected: [-5, 0] },
      { name: "All identical elements", args: [[8, 8, 8, 8], 1], expected: [8] },
      { name: "Top 3 across varied frequencies", args: [[10, 20, 20, 30, 30, 30, 40, 40, 40, 40, 50], 3], expected: [20, 30, 40] }
    ]
  },

  {
    id: "lc-238-product-except-self",
    lc: 238,
    lcSlug: "product-of-array-except-self",
    day: 2,
    week: 1,
    category: "LeetCode",
    topic: "Prefix / Suffix",
    diff: "Medium",
    title: "238. Product of Array Except Self",
    statement: `Given an integer array \`nums\`, return an array \`answer\` such that \`answer[i]\` is equal to the product of all the elements of \`nums\` except \`nums[i]\`.

You must write an algorithm that runs in **\`O(n)\` time** and **without using the division operation**.

**Example 1:**
\`\`\`
Input: nums = [1, 2, 3, 4]
Output: [24, 12, 8, 6]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [-1, 1, 0, -3, 3]
Output: [0, 0, 9, 0, 0]
\`\`\`

**Constraints:**
- \`2 <= len(nums) <= 10^5\`
- \`-30 <= nums[i] <= 30\`
- The product of any prefix or suffix fits in a 32-bit integer.`,
    hints: [
      "The product of all elements except nums[i] equals (product of elements strictly left of i) * (product of elements strictly right of i).",
      "First pass left-to-right: store the running prefix product into answer[i].",
      "Second pass right-to-left: maintain a single scalar suffix product and multiply it into answer[i] in place for O(1) extra space."
    ],
    complexity: "Time: O(n) · Space: O(1) extra",
    fn: "product_except_self",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def product_except_self(nums: list[int]) -> list[int]:
    # Write your solution here
    pass
`,
    solution: `def product_except_self(nums: list[int]) -> list[int]:
    n = len(nums)
    ans = [1] * n

    prefix = 1
    for i in range(n):
        ans[i] = prefix
        prefix *= nums[i]

    suffix = 1
    for i in range(n - 1, -1, -1):
        ans[i] *= suffix
        suffix *= nums[i]

    return ans
`,
    explanation: `### Pattern: Prefix & Suffix Accumulation

Every position \`i\` needs \`(nums[0] * ... * nums[i-1]) * (nums[i+1] * ... * nums[n-1])\`.

1. **Left pass:** write the running product of all elements strictly before \`i\` into \`ans[i]\`, then update \`prefix *= nums[i]\`.
2. **Right pass:** walk backward, multiplying \`ans[i]\` by the running \`suffix\` product of all elements strictly after \`i\`, then update \`suffix *= nums[i]\`.

**Why this beats division:**
- Zeroes require zero special-casing: one zero naturally yields non-zero only at the zero's index; two or more zeroes naturally yield all zeroes.
- Extra space excluding the output array is strictly \`O(1)\`.`,
    tests: [
      { name: "Classic positive example", args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { name: "Single zero in middle", args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
      { name: "Two zeros", args: [[0, 0, 2, 3]], expected: [0, 0, 0, 0] },
      { name: "Minimum length two", args: [[5, 7]], expected: [7, 5] },
      { name: "All ones", args: [[1, 1, 1, 1]], expected: [1, 1, 1, 1] },
      { name: "All negatives odd length", args: [[-2, -3, -4]], expected: [12, 8, 6] },
      { name: "All negatives even length", args: [[-1, -2, -3, -4]], expected: [-24, -12, -8, -6] },
      { name: "Zero at boundary", args: [[0, 2, 3, 4]], expected: [24, 0, 0, 0] }
    ]
  },

  {
    id: "lc-128-longest-consecutive",
    lc: 128,
    lcSlug: "longest-consecutive-sequence",
    day: 2,
    week: 1,
    category: "LeetCode",
    topic: "Hash Set",
    diff: "Medium",
    title: "128. Longest Consecutive Sequence",
    statement: `Given an unsorted array of integers \`nums\`, return the length of the longest consecutive elements sequence.

You must write an algorithm that runs in **\`O(n)\` time**.

**Example 1:**
\`\`\`
Input: nums = [100, 4, 200, 1, 3, 2]
Output: 4
Explanation: The longest consecutive elements sequence is [1, 2, 3, 4], length 4.
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]
Output: 9
\`\`\`

**Constraints:**
- \`0 <= len(nums) <= 10^5\`
- \`-10^9 <= nums[i] <= 10^9\``,
    hints: [
      "Sorting takes O(n log n). Put all numbers into a set for O(1) membership lookups.",
      "How do you avoid recounting the same sequence starting from every element inside it?",
      "Only start counting forward (x, x+1, x+2, ...) when (x - 1) is NOT in the set — that guarantees x is the start of a maximal consecutive run."
    ],
    complexity: "Time: O(n) · Space: O(n)",
    fn: "longest_consecutive",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def longest_consecutive(nums: list[int]) -> int:
    # Write your solution here
    pass
`,
    solution: `def longest_consecutive(nums: list[int]) -> int:
    num_set = set(nums)
    best = 0
    for num in num_set:
        if num - 1 not in num_set:
            curr = num
            while curr + 1 in num_set:
                curr += 1
            best = max(best, curr - num + 1)
    return best
`,
    explanation: `### Pattern: Sequence-Start Filtering with Hash Set

1. Convert \`nums\` into a \`set\` to deduplicate and enable \`O(1)\` lookups.
2. Iterate over \`num_set\` (not \`nums\`, to avoid repeating work on duplicates).
3. Only expand forward when \`num - 1 not in num_set\`. That guarantees \`num\` is the true left endpoint of a consecutive streak.
4. Count upward with \`while curr + 1 in num_set\` and track the maximum streak length.

**Why it is \`O(n)\` despite the nested \`while\` loop:**
Each unique integer is visited at most twice — once in the outer \`for\` loop and at most once inside the inner \`while\` loop.`,
    tests: [
      { name: "Classic example", args: [[100, 4, 200, 1, 3, 2]], expected: 4 },
      { name: "Long sequence with duplicate zero", args: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9 },
      { name: "Empty array", args: [[]], expected: 0 },
      { name: "Single element", args: [[42]], expected: 1 },
      { name: "All duplicates", args: [[5, 5, 5, 5]], expected: 1 },
      { name: "Negative consecutive run", args: [[-3, -2, -1, 0, 1]], expected: 5 },
      { name: "No consecutive elements", args: [[10, 30, 50, 70]], expected: 1 },
      { name: "Multiple runs second is longer", args: [[1, 2, 10, 11, 12, 13, 14]], expected: 5 },
      { name: "Reverse sorted input", args: [[9, 8, 7, 6, 5]], expected: 5 }
    ]
  },

  {
    id: "drill-cosine-topk",
    lc: null,
    lcSlug: null,
    day: 2,
    week: 1,
    category: "AI / ML",
    topic: "Vector Search",
    diff: "Medium",
    title: "Drill: Cosine Similarity & Top-K Vector Search",
    statement: `Implement a pure-Python **Top-K dense vector retriever** using **cosine similarity** (no external libraries required — use standard \`math\` only).

Given:
- \`query: list[float]\` — the query embedding vector of dimension \`d\`
- \`docs: list[list]\` — a list of \`[doc_id, vector]\` pairs where \`doc_id\` is a \`str\` and \`vector\` is a \`list[float]\` of dimension \`d\`
- \`k: int\` — maximum number of top results to return

Return a list of \`[doc_id, score]\` pairs:
1. Compute \`cosine_similarity(query, vec) = dot(query, vec) / (||query||_2 * ||vec||_2)\`.
2. **Zero-vector safety:** If \`||query||_2 == 0\` or \`||vec||_2 == 0\`, define the similarity as \`0.0\` (never raise \`ZeroDivisionError\`).
3. Sort results by **descending similarity score**, breaking ties by **ascending \`doc_id\`**.
4. Return the top \`min(k, len(docs))\` results (or \`[]\` if \`k <= 0\` or \`docs\` is empty).

**Example:**
\`\`\`
Input:
  query = [1.0, 0.0]
  docs  = [["d1", [1.0, 0.0]], ["d2", [0.0, 1.0]], ["d3", [1.0, 1.0]]]
  k     = 2
Output:
  [["d1", 1.0], ["d3", 0.707107]]
\`\`\``,
    hints: [
      "Precompute query_norm = math.hypot(*query) (or math.sqrt(sum(x*x for x in query))) once before looping over documents.",
      "For each document, compute dot = sum(a * b for a, b in zip(query, vec)) and doc_norm = math.sqrt(sum(b * b for b in vec)). Guard against query_norm == 0 or doc_norm == 0.",
      "Sort with key=lambda item: (-item[1], item[0]) and slice [:k]. In production with NumPy, you would L2-normalize the matrix once and compute a single matrix-vector product docs @ query."
    ],
    complexity: "Time: O(n · d + n log n) · Space: O(n)",
    fn: "cosine_top_k",
    kind: "func",
    cmp: "approx",
    adapter: null,
    starter: `import math

def cosine_top_k(query: list[float], docs: list[list], k: int) -> list[list]:
    # Write your solution here
    pass
`,
    solution: `import math

def cosine_top_k(query: list[float], docs: list[list], k: int) -> list[list]:
    if k <= 0 or not docs:
        return []

    q_norm = math.sqrt(sum(x * x for x in query))
    scored: list[list] = []

    for doc_id, vec in docs:
        if q_norm == 0.0:
            score = 0.0
        else:
            d_norm = math.sqrt(sum(y * y for y in vec))
            if d_norm == 0.0:
                score = 0.0
            else:
                dot = sum(x * y for x, y in zip(query, vec))
                score = dot / (q_norm * d_norm)
        scored.append([doc_id, round(score, 6)])

    scored.sort(key=lambda item: (-item[1], item[0]))
    return scored[:k]
`,
    explanation: `### Pattern: Dense Vector Retrieval & Normalization Safety

Cosine similarity measures the angle between two embeddings, making retrieval invariant to vector magnitude:

$$\\cos(q, d) = \\frac{q \\cdot d}{\\|q\\|_2 \\|d\\|_2}$$

1. **Compute \`q_norm\` once** before scanning documents.
2. **Guard zero norms:** In real embedding pipelines, empty or uninitialized vectors occur — returning \`0.0\` prevents \`ZeroDivisionError\` / \`NaN\` poisoning during sorting.
3. **Deterministic tie-breaking:** Sorting by \`(-score, doc_id)\` guarantees reproducible rankings when two documents have identical scores.

**Production Scaling (NumPy / FAISS):**
When indexing millions of embeddings, L2-normalize all document vectors offline (\`D_norm = D / np.maximum(np.linalg.norm(D, axis=1, keepdims=True), 1e-12)\`), then at query time compute \`scores = D_norm @ q_norm\` and use \`np.argpartition\` for \`O(n)\` Top-K selection.`,
    tests: [
      {
        name: "Basic 2D retrieval",
        args: [[1.0, 0.0], [["d1", [1.0, 0.0]], ["d2", [0.0, 1.0]], ["d3", [1.0, 1.0]]], 2],
        expected: [["d1", 1.0], ["d3", 0.707107]]
      },
      {
        name: "Scale invariance",
        args: [[1.0, 2.0], [["small", [0.5, 1.0]], ["huge", [100.0, 200.0]], ["ortho", [-2.0, 1.0]]], 3],
        expected: [["huge", 1.0], ["small", 1.0], ["ortho", 0.0]]
      },
      {
        name: "Negative and opposite vectors",
        args: [[1.0, 0.0], [["opp", [-1.0, 0.0]], ["pos", [2.0, 0.0]], ["neg_diag", [-1.0, 1.0]]], 3],
        expected: [["pos", 1.0], ["neg_diag", -0.707107], ["opp", -1.0]]
      },
      {
        name: "Zero query vector handled safely",
        args: [[0.0, 0.0, 0.0], [["b", [1.0, 2.0, 3.0]], ["a", [4.0, 5.0, 6.0]]], 2],
        expected: [["a", 0.0], ["b", 0.0]]
      },
      {
        name: "Zero document vector handled safely",
        args: [[3.0, 4.0], [["zero", [0.0, 0.0]], ["match", [6.0, 8.0]], ["neg", [-3.0, -4.0]]], 3],
        expected: [["match", 1.0], ["zero", 0.0], ["neg", -1.0]]
      },
      {
        name: "k greater than number of docs",
        args: [[0.0, 1.0], [["only", [0.0, 5.0]]], 5],
        expected: [["only", 1.0]]
      },
      {
        name: "k equals zero returns empty",
        args: [[1.0, 0.0], [["d1", [1.0, 0.0]]], 0],
        expected: []
      },
      {
        name: "Empty docs list",
        args: [[1.0, 0.0], [], 3],
        expected: []
      },
      {
        name: "Higher dimensional embeddings with tie break",
        args: [[1.0, 1.0, 0.0, 0.0], [["doc_b", [1.0, 0.0, 0.0, 0.0]], ["doc_a", [0.0, 1.0, 0.0, 0.0]], ["doc_c", [1.0, 1.0, 1.0, 1.0]]], 3],
        expected: [["doc_a", 0.707107], ["doc_b", 0.707107], ["doc_c", 0.707107]]
      }
    ]
  },

  {
    id: "lc-125-valid-palindrome",
    lc: 125,
    lcSlug: "valid-palindrome",
    day: 3,
    week: 1,
    category: "LeetCode",
    topic: "Two Pointers",
    diff: "Easy",
    title: "125. Valid Palindrome",
    statement: `A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string \`s\`, return \`True\` if it is a palindrome, or \`False\` otherwise.

**Example 1:**
\`\`\`
Input: s = "A man, a plan, a canal: Panama"
Output: True
Explanation: "amanaplanacanalpanama" is a palindrome.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "race a car"
Output: False
\`\`\`

**Constraints:**
- \`0 <= len(s) <= 2 * 10^5\`
- \`s\` consists only of printable ASCII characters.`,
    hints: [
      "You can solve this in O(1) extra space without allocating a filtered copy of the string.",
      "Place two pointers left = 0 and right = len(s) - 1, advancing each past any character where not ch.isalnum().",
      "Compare s[left].lower() with s[right].lower(); if they differ, return False immediately."
    ],
    complexity: "Time: O(n) · Space: O(1)",
    fn: "is_palindrome",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def is_palindrome(s: str) -> bool:
    # Write your solution here
    pass
`,
    solution: `def is_palindrome(s: str) -> bool:
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True
`,
    explanation: `### Pattern: Converging Two Pointers

1. Initialize \`left = 0\` and \`right = len(s) - 1\`.
2. Skip non-alphanumeric characters on both ends using \`str.isalnum()\` while maintaining \`left < right\`.
3. Compare \`s[left].lower()\` and \`s[right].lower()\`. Any mismatch returns \`False\`.
4. Move both pointers inward until they meet.

**Common Pitfall:**
Forgetting that digits count as alphanumeric — e.g., \`"0P"\` is **not** a palindrome because \`'0'\` is kept (\`"0p" != "p0"\`). Using \`isalnum()\` handles letters and digits accurately.`,
    tests: [
      { name: "Classic phrase", args: ["A man, a plan, a canal: Panama"], expected: true },
      { name: "Non-palindrome phrase", args: ["race a car"], expected: false },
      { name: "Single space", args: [" "], expected: true },
      { name: "Empty string", args: [""], expected: true },
      { name: "Punctuation only", args: [".,!@#$%^&*()"], expected: true },
      { name: "Digit and letter mismatch", args: ["0P"], expected: false },
      { name: "Alphanumeric palindrome with digits", args: ["1a2b2a1"], expected: true },
      { name: "Mixed case even length", args: ["AbBa"], expected: true },
      { name: "Single character", args: ["z"], expected: true }
    ]
  },

  {
    id: "lc-15-3sum",
    lc: 15,
    lcSlug: "3sum",
    day: 3,
    week: 1,
    category: "LeetCode",
    topic: "Two Pointers",
    diff: "Medium",
    title: "15. 3Sum",
    statement: `Given an integer array \`nums\`, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must **not contain duplicate triplets**.

**Example 1:**
\`\`\`
Input: nums = [-1, 0, 1, 2, -1, -4]
Output: [[-1, -1, 2], [-1, 0, 1]]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [0, 1, 1]
Output: []
\`\`\`

**Constraints:**
- \`0 <= len(nums) <= 3000\`
- \`-10^5 <= nums[i] <= 10^5\``,
    hints: [
      "Sort the array first. Fixing one element nums[i] reduces the problem to Two Sum II on the sorted suffix nums[i+1:].",
      "If nums[i] > 0 after sorting, no triplet starting at i can sum to 0 — you can break early.",
      "To avoid duplicate triplets without a set, skip duplicate values of nums[i] in the outer loop, and after recording a match, advance left past duplicate nums[left] values."
    ],
    complexity: "Time: O(n^2) · Space: O(1) extra (excluding output)",
    fn: "three_sum",
    kind: "func",
    cmp: "sorted2",
    adapter: null,
    starter: `def three_sum(nums: list[int]) -> list[list[int]]:
    # Write your solution here
    pass
`,
    solution: `def three_sum(nums: list[int]) -> list[list[int]]:
    nums.sort()
    n = len(nums)
    res: list[list[int]] = []

    for i in range(n - 2):
        if nums[i] > 0:
            break
        if i > 0 and nums[i] == nums[i - 1]:
            continue

        left, right = i + 1, n - 1
        while left < right:
            total = nums[i] + nums[left] + nums[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                res.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
                while left < right and nums[right] == nums[right + 1]:
                    right -= 1
    return res
`,
    explanation: `### Pattern: Sort + Fix-One + Two Pointers

Sorting \`nums\` in \`O(n log n)\` unlocks two huge advantages: monotonic two-pointer search in \`O(n)\` per anchor, and adjacent duplicate skipping.

1. For each anchor \`i\` from \`0\` to \`n - 3\`:
   - If \`nums[i] > 0\`, break (all remaining numbers are positive).
   - If \`i > 0 and nums[i] == nums[i - 1]\`, skip to prevent duplicate triplets.
2. Run converging two pointers \`left = i + 1\`, \`right = n - 1\`:
   - Sum \`< 0\` -> \`left += 1\`
   - Sum \`> 0\` -> \`right -= 1\`
   - Sum \`== 0\` -> append triplet, advance both pointers, and skip duplicate \`left\` and \`right\` values.`,
    tests: [
      { name: "Classic example", args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]] },
      { name: "No valid triplet", args: [[0, 1, 1]], expected: [] },
      { name: "All zeros exact three", args: [[0, 0, 0]], expected: [[0, 0, 0]] },
      { name: "Four zeros no duplicate triplet", args: [[0, 0, 0, 0]], expected: [[0, 0, 0]] },
      { name: "Fewer than three elements", args: [[1, -1]], expected: [] },
      { name: "All positive numbers", args: [[1, 2, 3, 4, 5]], expected: [] },
      { name: "All negative numbers", args: [[-5, -4, -3, -2, -1]], expected: [] },
      { name: "Duplicate pairs around zero", args: [[-2, 0, 0, 2, 2]], expected: [[-2, 0, 2]] },
      { name: "Multiple triplets with heavy duplicates", args: [[-2, -1, -1, 0, 1, 1, 2]], expected: [[-2, 0, 2], [-2, 1, 1], [-1, -1, 2], [-1, 0, 1]] }
    ]
  },

  {
    id: "lc-11-container-water",
    lc: 11,
    lcSlug: "container-with-most-water",
    day: 3,
    week: 1,
    category: "LeetCode",
    topic: "Two Pointers",
    diff: "Medium",
    title: "11. Container With Most Water",
    statement: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i\`-th line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the **maximum amount of water** a container can store.

**Example 1:**
\`\`\`
Input: height = [1, 8, 6, 2, 5, 4, 8, 3, 7]
Output: 49
Explanation: Lines at index 1 (height 8) and index 8 (height 7) hold min(8, 7) * (8 - 1) = 49.
\`\`\`

**Example 2:**
\`\`\`
Input: height = [1, 1]
Output: 1
\`\`\`

**Constraints:**
- \`2 <= len(height) <= 10^5\`
- \`0 <= height[i] <= 10^4\``,
    hints: [
      "Area between indices l and r is min(height[l], height[r]) * (r - l). Start with the widest container: l = 0, r = n - 1.",
      "When you shrink the width by 1, which pointer must you move to have any chance of finding a larger area?",
      "Always move the shorter wall inward. Moving the taller wall can only decrease width while the bottleneck height remains <= the shorter wall."
    ],
    complexity: "Time: O(n) · Space: O(1)",
    fn: "max_area",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def max_area(height: list[int]) -> int:
    # Write your solution here
    pass
`,
    solution: `def max_area(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        h = min(height[left], height[right])
        best = max(best, h * (right - left))
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best
`,
    explanation: `### Pattern: Greedy Shrinking Window (Two Pointers)

Start at the widest possible container \`(left = 0, right = n - 1)\`.

- The current area is \`min(height[left], height[right]) * (right - left)\`.
- Suppose \`height[left] <= height[right]\`. Any other container using \`left\` with some \`r' < right\` has **smaller width** AND height capped by \`height[left]\`, so it can never beat the current area.
- Therefore, we can safely discard \`left\` (\`left += 1\`) without missing the global optimum. Symmetric logic applies when \`height[right] < height[left]\`.`,
    tests: [
      { name: "Classic example", args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49 },
      { name: "Minimum length two", args: [[1, 1]], expected: 1 },
      { name: "All zeros", args: [[0, 0, 0, 0]], expected: 0 },
      { name: "Strictly increasing", args: [[1, 2, 3, 4, 5]], expected: 6 },
      { name: "Strictly decreasing", args: [[5, 4, 3, 2, 1]], expected: 6 },
      { name: "Tall adjacent center bars", args: [[1, 2, 100, 100, 2, 1]], expected: 100 },
      { name: "All equal heights", args: [[5, 5, 5, 5]], expected: 15 },
      { name: "Tall outer walls beat inner walls", args: [[4, 3, 2, 1, 4]], expected: 16 }
    ]
  },

  {
    id: "lc-3-longest-substring",
    lc: 3,
    lcSlug: "longest-substring-without-repeating-characters",
    day: 4,
    week: 1,
    category: "LeetCode",
    topic: "Sliding Window",
    diff: "Medium",
    title: "3. Longest Substring Without Repeating Characters",
    statement: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.

**Example 1:**
\`\`\`
Input: s = "abcabcbb"
Output: 3
Explanation: The answer is "abc", with length 3.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "bbbbb"
Output: 1
\`\`\`

**Constraints:**
- \`0 <= len(s) <= 5 * 10^4\`
- \`s\` consists of English letters, digits, symbols, and spaces.`,
    hints: [
      "Maintain a sliding window [left, right] whose characters are all unique.",
      "Store the most recent index of each character in a dict last_seen[ch].",
      "When s[right] is already in last_seen at an index >= left, jump left directly to last_seen[ch] + 1 (be careful never to move left backward!)."
    ],
    complexity: "Time: O(n) · Space: O(min(n, alphabet))",
    fn: "length_of_longest_substring",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def length_of_longest_substring(s: str) -> int:
    # Write your solution here
    pass
`,
    solution: `def length_of_longest_substring(s: str) -> int:
    last_seen: dict[str, int] = {}
    left = 0
    best = 0

    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)

    return best
`,
    explanation: `### Pattern: Variable Sliding Window with Last-Seen Index Jump

1. Track \`last_seen[ch]\` = most recent index where \`ch\` appeared.
2. As \`right\` expands, if \`ch\` was seen **inside the current window** (\`last_seen[ch] >= left\`), jump \`left = last_seen[ch] + 1\`.
3. Update \`last_seen[ch] = right\` and \`best = max(best, right - left + 1)\`.

**Classic Bug to Avoid:**
In \`s = "abba"\`, when \`right = 3\` (\`'a'\`), \`last_seen['a']\` is \`0\`, which is *behind* \`left = 2\`. Without checking \`last_seen[ch] >= left\` (or using \`left = max(left, last_seen[ch] + 1)\`), \`left\` would jump backward to \`1\` and include the duplicate \`'b'\`s.`,
    tests: [
      { name: "Classic repeating pattern", args: ["abcabcbb"], expected: 3 },
      { name: "All identical characters", args: ["bbbbb"], expected: 1 },
      { name: "Repeat in middle", args: ["pwwkew"], expected: 3 },
      { name: "Empty string", args: [""], expected: 0 },
      { name: "Single space", args: [" "], expected: 1 },
      { name: "Left pointer must not move backward", args: ["abba"], expected: 2 },
      { name: "Overlap reset dvdf", args: ["dvdf"], expected: 3 },
      { name: "All unique characters", args: ["abcdefg"], expected: 7 },
      { name: "Symbols digits and letters", args: ["a1!b2@a1!"], expected: 6 }
    ]
  },

  {
    id: "lc-424-char-replacement",
    lc: 424,
    lcSlug: "longest-repeating-character-replacement",
    day: 4,
    week: 1,
    category: "LeetCode",
    topic: "Sliding Window",
    diff: "Medium",
    title: "424. Longest Repeating Character Replacement",
    statement: `You are given a string \`s\` and an integer \`k\`. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most \`k\` times.

Return the length of the **longest substring** containing the same letter you can get after performing the above operations.

**Example 1:**
\`\`\`
Input: s = "ABAB", k = 2
Output: 4
Explanation: Replace the two 'A's with two 'B's or vice versa.
\`\`\`

**Example 2:**
\`\`\`
Input: s = "AABABBA", k = 1
Output: 4
Explanation: Replace the one 'A' in the middle with 'B' -> "AABBBBA".
\`\`\`

**Constraints:**
- \`1 <= len(s) <= 10^5\`
- \`s\` consists of only uppercase English letters.
- \`0 <= k <= len(s)\``,
    hints: [
      "A window [left, right] can be turned into all one character in <= k edits iff (window_len - max_freq_in_window) <= k.",
      "Maintain a frequency counter of characters in the current window and track max_freq.",
      "You don't even need to recompute max_freq when shrinking left: only a window with a strictly larger max_freq can beat the best length seen so far."
    ],
    complexity: "Time: O(n) · Space: O(1) (26 letters)",
    fn: "character_replacement",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def character_replacement(s: str, k: int) -> int:
    # Write your solution here
    pass
`,
    solution: `from collections import defaultdict

def character_replacement(s: str, k: int) -> int:
    counts: dict[str, int] = defaultdict(int)
    left = 0
    max_freq = 0
    best = 0

    for right, ch in enumerate(s):
        counts[ch] += 1
        if counts[ch] > max_freq:
            max_freq = counts[ch]

        while (right - left + 1) - max_freq > k:
            counts[s[left]] -= 1
            left += 1

        best = max(best, right - left + 1)

    return best
`,
    explanation: `### Pattern: Sliding Window with Dominant-Frequency Invariant

To convert a window of length \`L\` into a single repeated letter using the fewest replacements, keep its most frequent letter (occurring \`max_freq\` times) and replace the other \`L - max_freq\` characters.

- Valid window condition: \`(right - left + 1) - max_freq <= k\`.
- Whenever this exceeds \`k\`, decrement \`counts[s[left]]\` and advance \`left\`.

**Why we don't decrement \`max_freq\` on shrink:**
We only care about finding a **longer** valid window than \`best\`. A longer valid window requires \`max_freq\` to strictly increase beyond its historical peak, so keeping the monotonic \`max_freq\` preserves correctness while keeping each step strictly \`O(1)\`.`,
    tests: [
      { name: "Classic ABAB k=2", args: ["ABAB", 2], expected: 4 },
      { name: "Classic AABABBA k=1", args: ["AABABBA", 1], expected: 4 },
      { name: "Zero replacements all same", args: ["AAAA", 0], expected: 4 },
      { name: "Zero replacements all distinct", args: ["ABCDE", 0], expected: 1 },
      { name: "k covers entire string", args: ["ABCDE", 4], expected: 5 },
      { name: "Single character", args: ["A", 0], expected: 1 },
      { name: "Bridge around run", args: ["BAAAB", 2], expected: 5 },
      { name: "Replacements at start", args: ["ABBB", 2], expected: 4 },
      { name: "Long mixed string", args: ["ABAAABBBBAACCCC", 2], expected: 6 }
    ]
  },

  {
    id: "lc-76-min-window-substring",
    lc: 76,
    lcSlug: "minimum-window-substring",
    day: 5,
    week: 1,
    category: "LeetCode",
    topic: "Sliding Window",
    diff: "Hard",
    title: "76. Minimum Window Substring",
    statement: `Given two strings \`s\` and \`t\`, return the **minimum window substring** of \`s\` such that every character in \`t\` (including duplicates) is included in the window. If there is no such substring, return the empty string \`""\`.

The test cases are generated such that the answer is **unique**.

**Example 1:**
\`\`\`
Input: s = "ADOBECODEBANC", t = "ABC"
Output: "BANC"
\`\`\`

**Example 2:**
\`\`\`
Input: s = "a", t = "aa"
Output: ""
\`\`\`

**Constraints:**
- \`0 <= len(s), len(t) <= 10^5\`
- \`s\` and \`t\` consist of uppercase and lowercase English letters.`,
    hints: [
      "Count required character frequencies with need = Counter(t) and track required = len(need) distinct characters to satisfy.",
      "Expand right to add s[right] into window. Increment formed when window[ch] == need[ch] (exact equality, not >=).",
      "While formed == required, record the window if it's shorter than best, then shrink from left (decrementing formed if window[s[left]] drops below need[s[left]])."
    ],
    complexity: "Time: O(|s| + |t|) · Space: O(|s| + |t|)",
    fn: "min_window",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def min_window(s: str, t: str) -> str:
    # Write your solution here
    pass
`,
    solution: `from collections import Counter, defaultdict

def min_window(s: str, t: str) -> str:
    if not s or not t or len(t) > len(s):
        return ""

    need = Counter(t)
    window: dict[str, int] = defaultdict(int)
    required = len(need)
    formed = 0

    best_len = float("inf")
    best_l = 0
    left = 0

    for right, ch in enumerate(s):
        window[ch] += 1
        if ch in need and window[ch] == need[ch]:
            formed += 1

        while formed == required:
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_l = left

            left_ch = s[left]
            window[left_ch] -= 1
            if left_ch in need and window[left_ch] < need[left_ch]:
                formed -= 1
            left += 1

    return "" if best_len == float("inf") else s[best_l : best_l + best_len]
`,
    explanation: `### Pattern: Expand-Until-Valid, Shrink-While-Valid Sliding Window

Comparing two dictionaries on every step would cost \`O(|alphabet|)\`. Instead, maintain a single integer \`formed\` counting how many **distinct** characters in \`t\` have met their target frequency:

1. **Expand \`right\`:** increment \`window[ch]\`. When \`window[ch] == need[ch]\`, increment \`formed\`.
2. **Shrink \`left\` while \`formed == required\`:**
   - Update \`(best_len, best_l)\` if the current window is smaller.
   - Decrement \`window[s[left]]\`; if it drops strictly below \`need[s[left]]\`, decrement \`formed\`.
   - Advance \`left += 1\`.
3. Slice \`s[best_l : best_l + best_len]\` only once at the end so slicing doesn't add \`O(n^2)\` overhead.`,
    tests: [
      { name: "Classic example", args: ["ADOBECODEBANC", "ABC"], expected: "BANC" },
      { name: "Exact single char match", args: ["a", "a"], expected: "a" },
      { name: "Insufficient duplicates", args: ["a", "aa"], expected: "" },
      { name: "Target at end", args: ["ab", "b"], expected: "b" },
      { name: "Exact duplicate match", args: ["aa", "aa"], expected: "aa" },
      { name: "No characters in common", args: ["abcdef", "xyz"], expected: "" },
      { name: "Empty source string", args: ["", "a"], expected: "" },
      { name: "Case sensitivity preserved", args: ["aAbBcC", "ABC"], expected: "AbBcC" },
      { name: "Tighter window after duplicate prefix", args: ["bba", "ab"], expected: "ba" }
    ]
  },

  {
    id: "lc-567-permutation-in-string",
    lc: 567,
    lcSlug: "permutation-in-string",
    day: 5,
    week: 1,
    category: "LeetCode",
    topic: "Sliding Window",
    diff: "Medium",
    title: "567. Permutation in String",
    statement: `Given two strings \`s1\` and \`s2\`, return \`True\` if \`s2\` contains a **permutation** of \`s1\`, or \`False\` otherwise.

In other words, return \`True\` if one of \`s1\`'s permutations is a substring of \`s2\`.

**Example 1:**
\`\`\`
Input: s1 = "ab", s2 = "eidbaooo"
Output: True
Explanation: s2 contains one permutation of s1 ("ba").
\`\`\`

**Example 2:**
\`\`\`
Input: s1 = "ab", s2 = "eidboaoo"
Output: False
\`\`\`

**Constraints:**
- \`1 <= len(s1), len(s2) <= 10^4\`
- \`s1\` and \`s2\` consist of lowercase English letters.`,
    hints: [
      "A permutation of s1 has the exact same length len(s1) and the exact same 26-letter frequency array as s1.",
      "Slide a fixed-size window of length len(s1) across s2, adding the incoming right character and removing the outgoing left character.",
      "Track matches (how many of the 26 letters currently have identical counts in both arrays) so each slide step is strictly O(1)."
    ],
    complexity: "Time: O(|s1| + |s2|) · Space: O(1) (26 letters)",
    fn: "check_inclusion",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def check_inclusion(s1: str, s2: str) -> bool:
    # Write your solution here
    pass
`,
    solution: `def check_inclusion(s1: str, s2: str) -> bool:
    n1, n2 = len(s1), len(s2)
    if n1 > n2:
        return False

    c1 = [0] * 26
    c2 = [0] * 26
    base = ord("a")

    for i in range(n1):
        c1[ord(s1[i]) - base] += 1
        c2[ord(s2[i]) - base] += 1

    matches = sum(1 for i in range(26) if c1[i] == c2[i])
    if matches == 26:
        return True

    for right in range(n1, n2):
        idx_in = ord(s2[right]) - base
        c2[idx_in] += 1
        if c2[idx_in] == c1[idx_in]:
            matches += 1
        elif c2[idx_in] == c1[idx_in] + 1:
            matches -= 1

        idx_out = ord(s2[right - n1]) - base
        c2[idx_out] -= 1
        if c2[idx_out] == c1[idx_out]:
            matches += 1
        elif c2[idx_out] == c1[idx_out] - 1:
            matches -= 1

        if matches == 26:
            return True

    return False
`,
    explanation: `### Pattern: Fixed-Size Sliding Window with \`O(1)\` Match Counter

Because any permutation of \`s1\` has exact length \`n1 = len(s1)\`, we only inspect fixed windows of size \`n1\` in \`s2\`.

1. Build 26-element count arrays \`c1\` (for \`s1\`) and \`c2\` (for the first \`n1\` chars of \`s2\`).
2. Count \`matches\`: how many of the 26 alphabet slots satisfy \`c1[i] == c2[i]\`.
3. Slide the window one character at a time:
   - Increment \`c2[idx_in]\`: if it just became equal to \`c1[idx_in]\`, \`matches += 1\`; if it was equal before (\`c1[idx_in] + 1\`), \`matches -= 1\`.
   - Decrement \`c2[idx_out]\`: symmetric update.
   - Return \`True\` as soon as \`matches == 26\`.`,
    tests: [
      { name: "Classic true example", args: ["ab", "eidbaooo"], expected: true },
      { name: "Classic false example", args: ["ab", "eidboaoo"], expected: false },
      { name: "Permutation with extra adjacent char", args: ["adc", "dcda"], expected: true },
      { name: "Letters present but not contiguous", args: ["hello", "ooolleoooleh"], expected: false },
      { name: "s1 longer than s2", args: ["abcd", "ab"], expected: false },
      { name: "Exact equal length permutation", args: ["abc", "bca"], expected: true },
      { name: "Permutation at very start", args: ["ab", "baxyz"], expected: true },
      { name: "Permutation at very end", args: ["xyz", "abczyx"], expected: true },
      { name: "Repeated characters in s1", args: ["aab", "cbbaa"], expected: true }
    ]
  },

  {
    id: "drill-rag-chunker",
    lc: null,
    lcSlug: null,
    day: 5,
    week: 1,
    category: "RAG",
    topic: "RAG Chunking",
    diff: "Medium",
    title: "Drill: Token-Aware Recursive Text Chunker with Overlap",
    statement: `Implement a **token-aware recursive text chunker** for RAG ingestion pipelines (similar to LangChain's \`RecursiveCharacterTextSplitter\`, but budgeted by **whitespace token count** \`len(s.split())\`).

Given \`text: str\`, \`max_tokens: int\`, and \`overlap: int = 0\`:

1. If \`text\` is empty or whitespace-only, return \`[]\`.
2. **Recursive splitting** using separators in priority order \`["\\n\\n", "\\n", ". ", " "]\`:
   - If a segment has \`<= max_tokens\` tokens, keep it as an atomic piece (stripped).
   - Otherwise split it by the highest-priority separator that produces \`> 1\` non-empty piece. When splitting on \`". "\`, keep the trailing period on each sentence piece that didn't already end with \`"."\` (except the last piece, which keeps its original ending).
   - Recursively split any piece that still exceeds \`max_tokens\` using the next separator in the hierarchy. If no separators remain, slice the token list into fixed windows of size \`max_tokens\`.
3. **Greedy packing with token overlap**:
   - Pack consecutive atomic pieces into the current chunk (joined by \`" "\`) as long as total tokens \`<= max_tokens\`.
   - When the next piece would exceed \`max_tokens\`, emit the current chunk.
   - Start the next chunk by carrying over the last \`eff_overlap = min(max(overlap, 0), max_tokens - 1)\` tokens from the emitted chunk, trimmed further if needed so \`len(carry) + len(piece_tokens) <= max_tokens\`, followed by the next piece.
4. Every returned chunk must have \`1 <= len(chunk.split()) <= max_tokens\`.

**Example:**
\`\`\`
Input: text = "one two three. four five six.", max_tokens = 4, overlap = 1
Output: ["one two three.", "three. four five six."]
\`\`\``,
    hints: [
      "Separate the problem into two clean phases: (1) recursive_split(seg, sep_idx) -> list[str] of atomic pieces each <= max_tokens, and (2) pack_with_overlap(pieces, max_tokens, overlap) -> list[str].",
      "When splitting on '. ', re-attach '.' to all parts except the last so sentence punctuation isn't lost, and strip whitespace from every piece.",
      "In the packing phase, clamp eff_overlap = min(max(overlap, 0), max_tokens - 1). Before prepending carry to a new piece, cap carry to at most max_tokens - len(piece_tokens) trailing tokens so no chunk ever exceeds max_tokens."
    ],
    complexity: "Time: O(n) · Space: O(n)",
    fn: "recursive_chunk",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def recursive_chunk(text: str, max_tokens: int, overlap: int = 0) -> list[str]:
    # Write your solution here
    pass
`,
    solution: `def recursive_chunk(text: str, max_tokens: int, overlap: int = 0) -> list[str]:
    if not text or not text.strip() or max_tokens <= 0:
        return []

    separators = ["\\n\\n", "\\n", ". ", " "]

    def split_recursive(seg: str, sep_idx: int) -> list[str]:
        seg = seg.strip()
        if not seg:
            return []
        tokens = seg.split()
        if len(tokens) <= max_tokens:
            return [" ".join(tokens)]
        if sep_idx >= len(separators):
            return [
                " ".join(tokens[i : i + max_tokens])
                for i in range(0, len(tokens), max_tokens)
            ]

        sep = separators[sep_idx]
        raw_parts = seg.split(sep)
        parts: list[str] = []
        for idx, part in enumerate(raw_parts):
            cleaned = part.strip()
            if not cleaned:
                continue
            if sep == ". " and idx < len(raw_parts) - 1 and not cleaned.endswith("."):
                cleaned += "."
            parts.append(cleaned)

        if len(parts) <= 1:
            return split_recursive(seg, sep_idx + 1)

        out: list[str] = []
        for part in parts:
            if len(part.split()) <= max_tokens:
                out.append(" ".join(part.split()))
            else:
                out.extend(split_recursive(part, sep_idx + 1))
        return out

    pieces = split_recursive(text, 0)
    eff_overlap = min(max(overlap, 0), max_tokens - 1)

    chunks: list[str] = []
    curr_tokens: list[str] = []

    for piece in pieces:
        p_tokens = piece.split()
        if not curr_tokens:
            curr_tokens = list(p_tokens)
        elif len(curr_tokens) + len(p_tokens) <= max_tokens:
            curr_tokens.extend(p_tokens)
        else:
            chunks.append(" ".join(curr_tokens))
            fit = max_tokens - len(p_tokens)
            take = min(eff_overlap, fit)
            carry = curr_tokens[-take:] if take > 0 else []
            curr_tokens = carry + p_tokens

    if curr_tokens:
        chunks.append(" ".join(curr_tokens))

    return chunks
`,
    explanation: `### Pattern: Two-Stage Hierarchical Splitting + Bounded Overlap Packing

Naive fixed-width chunking slices right through paragraphs and sentences, degrading retrieval recall. Recursive chunking preserves the coarsest semantic boundaries that fit inside \`max_tokens\`.

1. **Stage 1 — Recursive Split:** Try splitting by paragraph (\`\\n\\n\`), then line (\`\\n\`), then sentence (\`. \`), then word (\` \`). Only descend to finer separators for pieces that still exceed \`max_tokens\`.
2. **Stage 2 — Greedy Merge with Overlap:** Combine small adjacent pieces up to \`max_tokens\`. On flush, carry over \`min(eff_overlap, max_tokens - len(next_piece))\` trailing tokens so context bridges chunk boundaries without ever violating the token budget.

**Production Note:**
Swap \`seg.split()\` for \`tiktoken.get_encoding("cl100k_base").encode(seg)\` to budget by exact BPE tokens instead of whitespace tokens.`,
    tests: [
      { name: "Empty string", args: ["", 10, 2], expected: [] },
      { name: "Whitespace only", args: ["   \n\n  \t  ", 10, 0], expected: [] },
      { name: "Fits in single chunk", args: ["hello world rag", 5, 1], expected: ["hello world rag"] },
      { name: "Paragraph splitting without overlap", args: ["alpha beta gamma\n\ndelta epsilon zeta", 3, 0], expected: ["alpha beta gamma", "delta epsilon zeta"] },
      { name: "Sentence splitting with overlap", args: ["one two three. four five six.", 4, 1], expected: ["one two three.", "three. four five six."] },
      { name: "Newline splitting packs small lines together", args: ["a b\nc d\ne f\ng h", 4, 0], expected: ["a b c d", "e f g h"] },
      { name: "Long sentence falls back to word split", args: ["w1 w2 w3 w4 w5 w6 w7", 3, 1], expected: ["w1 w2 w3", "w3 w4 w5", "w5 w6 w7"] },
      { name: "Overlap clamped safely below max_tokens", args: ["a b c d e", 3, 10], expected: ["a b c", "b c d", "c d e"] },
      { name: "Multi-level paragraph and sentence document", args: ["p1a p1b.\n\np2a p2b p2c. p2d p2e.", 4, 1], expected: ["p1a p1b.", "p1b. p2a p2b p2c.", "p2c. p2d p2e."] }
    ]
  },

  {
    id: "lc-20-valid-parentheses",
    lc: 20,
    lcSlug: "valid-parentheses",
    day: 6,
    week: 1,
    category: "LeetCode",
    topic: "Stack",
    diff: "Easy",
    title: "20. Valid Parentheses",
    statement: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\`, and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

**Example 1:**
\`\`\`
Input: s = "()[]{}"
Output: True
\`\`\`

**Example 2:**
\`\`\`
Input: s = "([)]"
Output: False
\`\`\`

**Constraints:**
- \`0 <= len(s) <= 10^4\`
- \`s\` consists of parentheses characters \`'()[]{}'\`.`,
    hints: [
      "The most recently opened bracket must be the first one closed — that is LIFO (a stack).",
      "Map each closing bracket to its expected opening bracket: pairs = {')': '(', ']': '[', '}': '{'}.",
      "At the end of the string, the stack must be empty (no unclosed opening brackets)."
    ],
    complexity: "Time: O(n) · Space: O(n)",
    fn: "is_valid",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def is_valid(s: str) -> bool:
    # Write your solution here
    pass
`,
    solution: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack: list[str] = []

    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)

    return not stack
`,
    explanation: `### Pattern: LIFO Stack Matching

1. Push every opening bracket onto \`stack\`.
2. When encountering a closing bracket \`ch\`, check that \`stack\` is non-empty and its top matches \`pairs[ch]\`. If not, return \`False\`.
3. After scanning the full string, return \`not stack\` to ensure no unclosed brackets remain.

**Edge Cases:**
- Closing bracket when stack is empty (\`"]"\`, \`"()())"\`).
- Leftover open brackets at the end (\`"((("\`).`,
    tests: [
      { name: "Single pair", args: ["()"], expected: true },
      { name: "All three bracket types", args: ["()[]{}"], expected: true },
      { name: "Mismatched pair", args: ["(]"], expected: false },
      { name: "Interleaved invalid nesting", args: ["([)]"], expected: false },
      { name: "Properly nested brackets", args: ["{[]}"], expected: true },
      { name: "Empty string", args: [""], expected: true },
      { name: "Unclosed opening bracket", args: ["("], expected: false },
      { name: "Unmatched closing bracket", args: ["]"], expected: false },
      { name: "Deep valid nesting", args: ["((({{[]}})))"], expected: true },
      { name: "Extra trailing closing bracket", args: ["()())"], expected: false }
    ]
  },

  {
    id: "lc-155-min-stack",
    lc: 155,
    lcSlug: "min-stack",
    day: 6,
    week: 1,
    category: "LeetCode",
    topic: "Stack",
    diff: "Medium",
    title: "155. Min Stack",
    statement: `Design a stack that supports \`push\`, \`pop\`, \`top\`, and retrieving the minimum element in **constant \`O(1)\` time**.

Implement the \`MinStack\` class:
- \`MinStack()\` initializes the stack object.
- \`push(val: int) -> None\` pushes the element \`val\` onto the stack.
- \`pop() -> None\` removes the element on the top of the stack.
- \`top() -> int\` gets the top element of the stack.
- \`getMin() -> int\` retrieves the minimum element in the stack.

**Example:**
\`\`\`
ops: ["push", -2], ["push", 0], ["push", -3], ["getMin"], ["pop"], ["top"], ["getMin"]
out: [None, None, None, -3, None, 0, -2]
\`\`\`

**Constraints:**
- \`-2^31 <= val <= 2^31 - 1\`
- Methods \`pop\`, \`top\`, and \`getMin\` will always be called on non-empty stacks.`,
    hints: [
      "Tracking a single global min variable fails as soon as you pop the current minimum.",
      "Each stack state has its own historical minimum. Store a parallel stack min_stack (or push tuples (val, current_min)).",
      "If using a compressed min_stack, be sure to push when val <= min_stack[-1] (not strictly <) so duplicate minimums don't break on pop."
    ],
    complexity: "Time: O(1) per op · Space: O(n)",
    fn: "MinStack",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter: `class MinStack:
    def __init__(self) -> None:
        pass

    def push(self, val: int) -> None:
        pass

    def pop(self) -> None:
        pass

    def top(self) -> int:
        pass

    def getMin(self) -> int:
        pass
`,
    solution: `class MinStack:
    def __init__(self) -> None:
        self._stack: list[int] = []
        self._mins: list[int] = []

    def push(self, val: int) -> None:
        self._stack.append(val)
        curr_min = val if not self._mins else min(val, self._mins[-1])
        self._mins.append(curr_min)

    def pop(self) -> None:
        self._stack.pop()
        self._mins.pop()

    def top(self) -> int:
        return self._stack[-1]

    def getMin(self) -> int:
        return self._mins[-1]
`,
    explanation: `### Pattern: Auxiliary Monotonic / Prefix-Min Stack

Because elements are only added and removed at the top, the minimum of \`stack[0..i]\` never changes until index \`i\` itself is popped.

- Maintain two parallel stacks: \`_stack\` holds values, and \`_mins[i]\` holds \`min(_stack[0..i])\`.
- \`push(val)\`: append \`val\` to \`_stack\` and \`min(val, _mins[-1])\` to \`_mins\`.
- \`pop()\`: pop from both stacks.
- \`top()\` / \`getMin()\`: return \`_stack[-1]\` / \`_mins[-1]\` in \`O(1)\`.

**Space Optimization Note:**
You can save space on non-decreasing workloads by pushing to \`_mins\` only when \`val <= _mins[-1]\`, and popping from \`_mins\` when the popped value equals \`_mins[-1]\`.`,
    tests: [
      {
        name: "LeetCode canonical example",
        init: [],
        ops: [["push", -2], ["push", 0], ["push", -3], ["getMin"], ["pop"], ["top"], ["getMin"]],
        expected: [null, null, null, -3, null, 0, -2]
      },
      {
        name: "Duplicate minimums survive pop",
        init: [],
        ops: [["push", 2], ["push", 0], ["push", 0], ["getMin"], ["pop"], ["getMin"], ["pop"], ["getMin"]],
        expected: [null, null, null, 0, null, 0, null, 2]
      },
      {
        name: "Strictly decreasing sequence",
        init: [],
        ops: [["push", 5], ["push", 4], ["push", 3], ["getMin"], ["pop"], ["getMin"], ["pop"], ["getMin"]],
        expected: [null, null, null, 3, null, 4, null, 5]
      },
      {
        name: "Strictly increasing sequence",
        init: [],
        ops: [["push", 1], ["push", 2], ["push", 3], ["getMin"], ["top"], ["pop"], ["getMin"], ["top"]],
        expected: [null, null, null, 1, 3, null, 1, 2]
      },
      {
        name: "Single element lifecycle",
        init: [],
        ops: [["push", 42], ["top"], ["getMin"], ["pop"]],
        expected: [null, 42, 42, null]
      },
      {
        name: "Empty then refill stack",
        init: [],
        ops: [["push", -10], ["pop"], ["push", 7], ["getMin"], ["push", -5], ["getMin"], ["top"]],
        expected: [null, null, null, 7, null, -5, -5]
      },
      {
        name: "Extreme 32-bit boundary values",
        init: [],
        ops: [["push", 2147483647], ["push", -2147483648], ["getMin"], ["pop"], ["getMin"], ["top"]],
        expected: [null, null, -2147483648, null, 2147483647, 2147483647]
      },
      {
        name: "Interleaved pushes and pops",
        init: [],
        ops: [["push", 3], ["push", 1], ["getMin"], ["push", 2], ["pop"], ["pop"], ["getMin"], ["push", -1], ["getMin"]],
        expected: [null, null, 1, null, null, null, 3, null, -1]
      }
    ]
  },

  {
    id: "lc-739-daily-temperatures",
    lc: 739,
    lcSlug: "daily-temperatures",
    day: 6,
    week: 1,
    category: "LeetCode",
    topic: "Monotonic Stack",
    diff: "Medium",
    title: "739. Daily Temperatures",
    statement: `Given an array of integers \`temperatures\` representing the daily temperatures, return an array \`answer\` such that \`answer[i]\` is the number of days you have to wait after the \`i\`-th day to get a warmer temperature. If there is no future day for which this is possible, keep \`answer[i] == 0\`.

**Example 1:**
\`\`\`
Input: temperatures = [73, 74, 75, 71, 69, 72, 76, 73]
Output: [1, 1, 4, 2, 1, 1, 0, 0]
\`\`\`

**Example 2:**
\`\`\`
Input: temperatures = [30, 40, 50, 60]
Output: [1, 1, 1, 0]
\`\`\`

**Constraints:**
- \`1 <= len(temperatures) <= 10^5\`
- \`30 <= temperatures[i] <= 100\``,
    hints: [
      "This is the classic 'Next Greater Element' problem.",
      "Maintain a monotonic decreasing stack of indices whose warmer day has not yet been found.",
      "When day i is strictly warmer than temperatures[stack[-1]], pop prev = stack.pop() and set answer[prev] = i - prev."
    ],
    complexity: "Time: O(n) · Space: O(n)",
    fn: "daily_temperatures",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    # Write your solution here
    pass
`,
    solution: `def daily_temperatures(temperatures: list[int]) -> list[int]:
    ans = [0] * len(temperatures)
    stack: list[int] = []  # indices with monotonically decreasing temperatures

    for i, temp in enumerate(temperatures):
        while stack and temp > temperatures[stack[-1]]:
            prev = stack.pop()
            ans[prev] = i - prev
        stack.append(i)

    return ans
`,
    explanation: `### Pattern: Monotonic Decreasing Stack (Next Greater Element)

Keep a stack of **unresolved day indices** in non-increasing order of temperature.

1. For each day \`i\` with temperature \`temp\`:
   - While \`stack\` is non-empty and \`temp > temperatures[stack[-1]]\`, day \`i\` is the **first warmer day** for \`prev = stack.pop()\`. Record \`ans[prev] = i - prev\`.
   - Push \`i\` onto \`stack\`.
2. Any indices still on the stack at the end have no warmer future day and naturally remain \`0\`.

**Why \`O(n)\` time:** Each index is pushed once and popped at most once.`,
    tests: [
      { name: "Classic example", args: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0] },
      { name: "Strictly increasing", args: [[30, 40, 50, 60]], expected: [1, 1, 1, 0] },
      { name: "Three increasing days", args: [[30, 60, 90]], expected: [1, 1, 0] },
      { name: "Strictly decreasing", args: [[90, 80, 70, 60]], expected: [0, 0, 0, 0] },
      { name: "All equal temperatures", args: [[70, 70, 70, 70]], expected: [0, 0, 0, 0] },
      { name: "Single day", args: [[75]], expected: [0] },
      { name: "Duplicate peaks and plateaus", args: [[70, 70, 75, 70, 75]], expected: [2, 1, 0, 1, 0] },
      { name: "Deep valley followed by spike", args: [[80, 60, 50, 40, 90]], expected: [4, 3, 2, 1, 0] }
    ]
  },

  {
    id: "lc-176-second-highest-salary",
    lc: 176,
    lcSlug: "second-highest-salary",
    day: 7,
    week: 1,
    category: "SQL",
    topic: "SQL",
    diff: "Medium",
    title: "176. Second Highest Salary (SQL)",
    statement: `Table: \`Employee\`
\`\`\`
+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| salary      | int  |
+-------------+------+
id is the primary key for this table.
\`\`\`

Write a SQL query to report the **second highest distinct salary** from the \`Employee\` table. If there is no second highest salary, the query should report \`NULL\`.

**Example 1:**
\`\`\`
Employee: (1, 100), (2, 200), (3, 300)
Output: [[200]]
\`\`\`

**Example 2:**
\`\`\`
Employee: (1, 100)
Output: [[null]]
\`\`\``,
    hints: [
      "Use SELECT DISTINCT salary ... ORDER BY salary DESC LIMIT 1 OFFSET 1 to fetch the second highest distinct salary.",
      "If fewer than two distinct salaries exist, a plain LIMIT 1 OFFSET 1 query returns 0 rows instead of a single NULL row.",
      "Wrap the subquery inside an outer SELECT (...) AS SecondHighestSalary — a scalar subquery that yields 0 rows evaluates to NULL."
    ],
    complexity: "Time: O(n log n) · Space: O(n)",
    fn: null,
    kind: "sql",
    cmp: "exact",
    adapter: null,
    starter: `-- Write your SQLite-compatible SQL query below
SELECT
    NULL AS SecondHighestSalary;
`,
    solution: `SELECT (
    SELECT DISTINCT salary
    FROM Employee
    ORDER BY salary DESC
    LIMIT 1 OFFSET 1
) AS SecondHighestSalary;
`,
    explanation: `### Pattern: Scalar Subquery NULL Fallback + \`DISTINCT\` Offset

1. The inner query \`SELECT DISTINCT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 1\` finds the second highest distinct salary.
2. Wrapping it in \`SELECT (...) AS SecondHighestSalary\` guarantees **always returning exactly one row**: if the inner query returns empty (0 or 1 distinct salaries), SQL evaluates the scalar subquery as \`NULL\`.

**Alternative (also clean):**
\`SELECT MAX(salary) AS SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);\` — works without \`OFFSET\` and also naturally returns \`NULL\` when no second distinct salary exists.`,
    tests: [
      {
        name: "Three distinct salaries",
        setup: "CREATE TABLE Employee (id INT PRIMARY KEY, salary INT); INSERT INTO Employee VALUES (1, 100), (2, 200), (3, 300);",
        expected: [[200]]
      },
      {
        name: "Single employee returns NULL",
        setup: "CREATE TABLE Employee (id INT PRIMARY KEY, salary INT); INSERT INTO Employee VALUES (1, 100);",
        expected: [[null]]
      },
      {
        name: "All tied salaries return NULL",
        setup: "CREATE TABLE Employee (id INT PRIMARY KEY, salary INT); INSERT INTO Employee VALUES (1, 500), (2, 500), (3, 500);",
        expected: [[null]]
      },
      {
        name: "Duplicate highest salary ignored",
        setup: "CREATE TABLE Employee (id INT PRIMARY KEY, salary INT); INSERT INTO Employee VALUES (1, 100), (2, 300), (3, 300), (4, 200);",
        expected: [[200]]
      },
      {
        name: "Empty table returns NULL",
        setup: "CREATE TABLE Employee (id INT PRIMARY KEY, salary INT);",
        expected: [[null]]
      },
      {
        name: "Two distinct salaries",
        setup: "CREATE TABLE Employee (id INT PRIMARY KEY, salary INT); INSERT INTO Employee VALUES (1, 50), (2, 90);",
        expected: [[50]]
      },
      {
        name: "Duplicate second highest salary",
        setup: "CREATE TABLE Employee (id INT PRIMARY KEY, salary INT); INSERT INTO Employee VALUES (1, 400), (2, 250), (3, 250), (4, 100);",
        expected: [[250]]
      },
      {
        name: "Zero as second highest salary",
        setup: "CREATE TABLE Employee (id INT PRIMARY KEY, salary INT); INSERT INTO Employee VALUES (1, 0), (2, 100);",
        expected: [[0]]
      }
    ]
  },

  {
    id: "lc-185-dept-top-three-salaries",
    lc: 185,
    lcSlug: "department-top-three-salaries",
    day: 7,
    week: 1,
    category: "SQL",
    topic: "SQL",
    diff: "Hard",
    title: "185. Department Top Three Salaries (SQL)",
    statement: `Tables:
\`\`\`
Employee(id INT, name TEXT, salary INT, departmentId INT)
Department(id INT, name TEXT)
\`\`\`

A company's executives are interested in seeing who earns the most money in each of the company's departments. A **high earner** in a department is an employee who has a salary in the **top three unique salaries** for that department.

Write a SQL query to find the employees who are high earners in each of the departments. Return columns \`Department, Employee, Salary\` in any order.

**Example:**
\`\`\`
IT salaries: 90000 (Max), 85000 (Joe, Randy), 70000 (Will), 69000 (Janet)
Top 3 unique in IT: 90000, 85000, 70000 -> Max, Joe, Randy, Will (Janet excluded)
\`\`\``,
    hints: [
      "You need top 3 UNIQUE salaries per department — not top 3 rows.",
      "Compare ROW_NUMBER(), RANK(), and DENSE_RANK(): DENSE_RANK() assigns 1, 2, 2, 3 so ties don't skip the 3rd unique salary.",
      "Partition by e.departmentId, order by e.salary DESC inside a CTE, then filter WHERE rnk <= 3."
    ],
    complexity: "Time: O(n log n) · Space: O(n)",
    fn: null,
    kind: "sql",
    cmp: "unordered_rows",
    adapter: null,
    starter: `-- Write your SQLite-compatible SQL query below
-- Return columns: Department, Employee, Salary
SELECT
    d.name AS Department,
    e.name AS Employee,
    e.salary AS Salary
FROM Employee e
JOIN Department d ON e.departmentId = d.id;
`,
    solution: `WITH Ranked AS (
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
FROM Ranked
WHERE rnk <= 3;
`,
    explanation: `### Pattern: Window Function \`DENSE_RANK() OVER (PARTITION BY ... ORDER BY ...)\`

Understanding the three SQL ranking functions is essential for data & AI engineering interviews:
- \`ROW_NUMBER()\`: \`1, 2, 3, 4\` (arbitrary tie-break — wrong for "top 3 unique salaries")
- \`RANK()\`: \`1, 2, 2, 4\` (skips rank 3 after a tie — wrong!)
- \`DENSE_RANK()\`: \`1, 2, 2, 3\` (counts distinct values without gaps — exact match!)

1. Join \`Employee\` to \`Department\` on \`e.departmentId = d.id\`.
2. Compute \`DENSE_RANK() OVER (PARTITION BY e.departmentId ORDER BY e.salary DESC)\` inside a CTE.
3. Filter \`WHERE rnk <= 3\`.`,
    tests: [
      {
        name: "LeetCode canonical example",
        setup: "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT); CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT); INSERT INTO Department VALUES (1, 'IT'), (2, 'Sales'); INSERT INTO Employee VALUES (1, 'Joe', 85000, 1), (2, 'Henry', 80000, 2), (3, 'Sam', 60000, 2), (4, 'Max', 90000, 1), (5, 'Janet', 69000, 1), (6, 'Randy', 85000, 1), (7, 'Will', 70000, 1);",
        expected: [
          ["IT", "Max", 90000],
          ["IT", "Joe", 85000],
          ["IT", "Randy", 85000],
          ["IT", "Will", 70000],
          ["Sales", "Henry", 80000],
          ["Sales", "Sam", 60000]
        ]
      },
      {
        name: "Department with fewer than three employees",
        setup: "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT); CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT); INSERT INTO Department VALUES (1, 'ML'); INSERT INTO Employee VALUES (1, 'Ada', 150000, 1), (2, 'Alan', 140000, 1);",
        expected: [
          ["ML", "Ada", 150000],
          ["ML", "Alan", 140000]
        ]
      },
      {
        name: "All employees tied at same salary",
        setup: "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT); CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT); INSERT INTO Department VALUES (1, 'Core'); INSERT INTO Employee VALUES (1, 'A', 100, 1), (2, 'B', 100, 1), (3, 'C', 100, 1), (4, 'D', 100, 1);",
        expected: [
          ["Core", "A", 100],
          ["Core", "B", 100],
          ["Core", "C", 100],
          ["Core", "D", 100]
        ]
      },
      {
        name: "Tie at third unique salary includes all tied",
        setup: "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT); CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT); INSERT INTO Department VALUES (1, 'Eng'); INSERT INTO Employee VALUES (1, 'E1', 300, 1), (2, 'E2', 200, 1), (3, 'E3', 100, 1), (4, 'E4', 100, 1), (5, 'E5', 50, 1);",
        expected: [
          ["Eng", "E1", 300],
          ["Eng", "E2", 200],
          ["Eng", "E3", 100],
          ["Eng", "E4", 100]
        ]
      },
      {
        name: "Empty employee table",
        setup: "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT); CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT); INSERT INTO Department VALUES (1, 'IT');",
        expected: []
      },
      {
        name: "Department with zero employees excluded",
        setup: "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT); CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT); INSERT INTO Department VALUES (1, 'AI'), (2, 'EmptyDept'); INSERT INTO Employee VALUES (1, 'Lin', 200, 1);",
        expected: [["AI", "Lin", 200]]
      },
      {
        name: "Five distinct salaries keeps top three only",
        setup: "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT); CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT); INSERT INTO Department VALUES (1, 'Data'); INSERT INTO Employee VALUES (1, 'A', 10, 1), (2, 'B', 20, 1), (3, 'C', 30, 1), (4, 'D', 40, 1), (5, 'E', 50, 1);",
        expected: [
          ["Data", "E", 50],
          ["Data", "D", 40],
          ["Data", "C", 30]
        ]
      },
      {
        name: "Multiple departments independent ranking",
        setup: "CREATE TABLE Department (id INT PRIMARY KEY, name TEXT); CREATE TABLE Employee (id INT PRIMARY KEY, name TEXT, salary INT, departmentId INT); INSERT INTO Department VALUES (1, 'Research'), (2, 'Infra'); INSERT INTO Employee VALUES (1, 'R1', 500, 1), (2, 'R2', 400, 1), (3, 'R3', 300, 1), (4, 'R4', 200, 1), (5, 'I1', 100, 2), (6, 'I2', 90, 2), (7, 'I3', 80, 2), (8, 'I4', 70, 2);",
        expected: [
          ["Research", "R1", 500],
          ["Research", "R2", 400],
          ["Research", "R3", 300],
          ["Infra", "I1", 100],
          ["Infra", "I2", 90],
          ["Infra", "I3", 80]
        ]
      }
    ]
  }
]);
