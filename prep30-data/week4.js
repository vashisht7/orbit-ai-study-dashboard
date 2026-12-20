/* 30-Day AI Engineer Coding Checklist — Week 4 Problems (Days 22–28, 20 problems) */
window.PREP30_PROBLEMS = (window.PREP30_PROBLEMS || []).concat([
  // =========================================================================
  // DAY 22: Backtracking
  // =========================================================================
  {
    id: "lc-78-subsets",
    lc: 78,
    lcSlug: "subsets",
    day: 22,
    week: 4,
    category: "LeetCode",
    topic: "Backtracking",
    diff: "Medium",
    title: "78. Subsets",
    statement:
      "Given an integer array `nums` of **unique** elements, return all possible subsets (the power set).\n\nThe solution set must not contain duplicate subsets. You may return the subsets in any order.\n\n**Constraints:**\n- `0 <= len(nums) <= 10`\n- `-10 <= nums[i] <= 10`\n- All numbers in `nums` are unique.",
    hints: [
      "At each index `i`, you have a binary choice: include `nums[i]` in the current subset or skip it.",
      "Alternatively, in a backtracking loop `for j in range(start, len(nums))`, append a copy of `path` at every recursion node before branching to `j + 1`.",
      "Remember to copy `path[:]` (or `list(path)`) when recording a subset so later mutations do not overwrite earlier results."
    ],
    complexity: "Time: O(n · 2^n), Space: O(n) recursion stack (O(n · 2^n) output)",
    fn: "subsets",
    kind: "func",
    cmp: "sorted2",
    adapter: null,
    starter:
`def subsets(nums: list[int]) -> list[list[int]]:
    # Return all subsets (power set) of unique integers in nums.
    pass
`,
    solution:
`def subsets(nums: list[int]) -> list[list[int]]:
    res: list[list[int]] = []
    path: list[int] = []

    def dfs(start: int) -> None:
        res.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            dfs(i + 1)
            path.pop()

    dfs(0)
    return res
`,
    explanation:
      "Each element can either be included or excluded, yielding `2^n` subsets. Using DFS backtracking with a `start` index guarantees every subset is generated once in lexicographic index order. Copying `path[:]` at every call records all subset sizes from `0` to `n`.",
    tests: [
      { name: "Three elements", args: [[1, 2, 3]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]] },
      { name: "Single element", args: [[0]], expected: [[], [0]] },
      { name: "Empty input", args: [[]], expected: [[]] },
      { name: "Two elements", args: [[5, 9]], expected: [[], [5], [9], [5, 9]] },
      { name: "Negative numbers", args: [[-1, -2]], expected: [[], [-1], [-2], [-1, -2]] },
      { name: "Mixed signs", args: [[-3, 0, 4]], expected: [[], [-3], [0], [4], [-3, 0], [-3, 4], [0, 4], [-3, 0, 4]] },
      { name: "Unsorted input", args: [[3, 1, 2]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]] },
      {
        name: "Four elements (16 subsets)",
        args: [[1, 2, 3, 4]],
        expected: [
          [], [1], [2], [3], [4],
          [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4],
          [1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4], [1, 2, 3, 4]
        ]
      }
    ]
  },

  {
    id: "lc-39-combination-sum",
    lc: 39,
    lcSlug: "combination-sum",
    day: 22,
    week: 4,
    category: "LeetCode",
    topic: "Backtracking",
    diff: "Medium",
    title: "39. Combination Sum",
    statement:
      "Given an array of **distinct** positive integers `candidates` and a target integer `target`, return a list of all **unique combinations** of `candidates` where the chosen numbers sum to `target`. You may return the combinations in any order.\n\nThe **same** number may be chosen from `candidates` an **unlimited number of times**. Two combinations are unique if the frequency of at least one of the chosen numbers is different.",
    hints: [
      "Sort `candidates` first so you can prune the search as soon as `candidates[i] > remaining`.",
      "To allow reusing the same element while avoiding duplicate permutations like `[2, 3]` and `[3, 2]`, recurse with index `i` (not `i + 1`) when picking `candidates[i]`.",
      "Stop immediately when `remaining == 0` and append `path[:]`."
    ],
    complexity: "Time: O(N^(T/M + 1)) worst-case where T = target, M = min(candidates); Space: O(T/M) recursion depth",
    fn: "combination_sum",
    kind: "func",
    cmp: "sorted2",
    adapter: null,
    starter:
`def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    # Return all unique combinations summing to target (unlimited reuse).
    pass
`,
    solution:
`def combination_sum(candidates: list[int], target: int) -> list[list[int]]:
    candidates = sorted(candidates)
    res: list[list[int]] = []
    path: list[int] = []

    def dfs(start: int, rem: int) -> None:
        if rem == 0:
            res.append(path[:])
            return
        for i in range(start, len(candidates)):
            c = candidates[i]
            if c > rem:
                break
            path.append(c)
            dfs(i, rem - c)
            path.pop()

    dfs(0, target)
    return res
`,
    explanation:
      "Sorting `candidates` enables early pruning whenever `candidates[i] > rem`. Passing `i` (instead of `0`) as the next `start` prevents duplicate permutations while still allowing unlimited reuse of `candidates[i]`.",
    tests: [
      { name: "Classic example 1", args: [[2, 3, 6, 7], 7], expected: [[2, 2, 3], [7]] },
      { name: "Classic example 2", args: [[2, 3, 5], 8], expected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]] },
      { name: "No solution", args: [[2], 1], expected: [] },
      { name: "Single exact match", args: [[5], 5], expected: [[5]] },
      { name: "Single repeated match", args: [[3], 9], expected: [[3, 3, 3]] },
      { name: "Unsorted candidates", args: [[7, 3, 2], 7], expected: [[2, 2, 3], [7]] },
      { name: "Target zero", args: [[2, 3], 0], expected: [[]] },
      { name: "Multiple small coins", args: [[1, 2, 3], 4], expected: [[1, 1, 1, 1], [1, 1, 2], [1, 3], [2, 2]] }
    ]
  },

  {
    id: "lc-79-word-search",
    lc: 79,
    lcSlug: "word-search",
    day: 22,
    week: 4,
    category: "LeetCode",
    topic: "Backtracking / Grid",
    diff: "Medium",
    title: "79. Word Search",
    statement:
      "Given an `m x n` grid of characters `board` and a string `word`, return `True` if `word` exists in the grid.\n\nThe word can be constructed from letters of sequentially adjacent cells, where adjacent cells are horizontally or vertically neighboring. The same letter cell may **not** be used more than once.",
    hints: [
      "Start a DFS from every cell `(r, c)` matching `word[0]`.",
      "Mark the current cell as visited in-place (e.g. temporarily set `board[r][c] = '#'` and restore it on backtrack) to avoid allocating a separate visited set per path.",
      "Optional pruning: if the board doesn't have enough of any character in `word`, return `False` immediately."
    ],
    complexity: "Time: O(m · n · 3^L) where L = len(word), Space: O(L) recursion stack",
    fn: "exist",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter:
`def exist(board: list[list[str]], word: str) -> bool:
    # Return True if word can be formed by adjacent cells without reuse.
    pass
`,
    solution:
`from collections import Counter

def exist(board: list[list[str]], word: str) -> bool:
    if not board or not board[0]:
        return False
    rows, cols = len(board), len(board[0])
    board_counts = Counter(ch for row in board for ch in row)
    word_counts = Counter(word)
    if any(word_counts[ch] > board_counts[ch] for ch in word_counts):
        return False
    if board_counts[word[0]] > board_counts[word[-1]]:
        word = word[::-1]

    def dfs(r: int, c: int, idx: int) -> bool:
        if idx == len(word):
            return True
        if r < 0 or r >= rows or c < 0 or c >= cols or board[r][c] != word[idx]:
            return False
        tmp = board[r][c]
        board[r][c] = "#"
        found = (
            dfs(r + 1, c, idx + 1)
            or dfs(r - 1, c, idx + 1)
            or dfs(r, c + 1, idx + 1)
            or dfs(r, c - 1, idx + 1)
        )
        board[r][c] = tmp
        return found

    for r in range(rows):
        for c in range(cols):
            if dfs(r, c, 0):
                return True
    return False
`,
    explanation:
      "We run DFS backtracking from each cell, temporarily mutating `board[r][c]` to `'#'` to prevent revisiting a cell in the same path and restoring it on return. Pre-checking character counts and reversing `word` when the ending letter is rarer drastically prunes worst-case grids.",
    tests: [
      { name: "Found snake path", args: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCCED"], expected: true },
      { name: "Found short vertical", args: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "SEE"], expected: true },
      { name: "Cannot reuse cell", args: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCB"], expected: false },
      { name: "Single cell match", args: [[["A"]], "A"], expected: true },
      { name: "Single cell mismatch", args: [[["A"]], "B"], expected: false },
      { name: "Word longer than grid", args: [[["A", "B"], ["C", "D"]], "ABCDA"], expected: false },
      { name: "Full Hamiltonian path", args: [[["A", "B"], ["D", "C"]], "ABCD"], expected: true },
      { name: "Backtracking branch recovery", args: [[["C", "A", "A"], ["A", "A", "A"], ["B", "C", "D"]], "AAB"], expected: true }
    ]
  },

  // =========================================================================
  // DAY 23: 1D Dynamic Programming
  // =========================================================================
  {
    id: "lc-198-house-robber",
    lc: 198,
    lcSlug: "house-robber",
    day: 23,
    week: 4,
    category: "LeetCode",
    topic: "1D DP",
    diff: "Medium",
    title: "198. House Robber",
    statement:
      "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed (`nums[i]`), and adjacent houses have connected security systems that will alert the police if two adjacent houses are robbed on the same night.\n\nReturn the maximum amount of money you can rob without alerting the police.",
    hints: [
      "At house `i`, you either skip it (keeping `dp[i-1]`) or rob it (taking `dp[i-2] + nums[i]`).",
      "Because `dp[i]` only depends on the previous two states, you can compress the DP array into two variables: `prev2` and `prev1`.",
      "Handle empty and single-element arrays cleanly."
    ],
    complexity: "Time: O(n), Space: O(1)",
    fn: "rob",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter:
`def rob(nums: list[int]) -> int:
    # Return max sum with no two adjacent elements chosen.
    pass
`,
    solution:
`def rob(nums: list[int]) -> int:
    prev2, prev1 = 0, 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1
`,
    explanation:
      "The recurrence is `dp[i] = max(dp[i-1], dp[i-2] + nums[i])`. Tracking only the last two states (`prev2`, `prev1`) yields `O(n)` time and `O(1)` space.",
    tests: [
      { name: "Classic example 1", args: [[1, 2, 3, 1]], expected: 4 },
      { name: "Classic example 2", args: [[2, 7, 9, 3, 1]], expected: 12 },
      { name: "Skip two in a row", args: [[2, 1, 1, 2]], expected: 4 },
      { name: "Single house", args: [[9]], expected: 9 },
      { name: "Empty street", args: [[]], expected: 0 },
      { name: "Two houses", args: [[5, 10]], expected: 10 },
      { name: "All zeros", args: [[0, 0, 0, 0]], expected: 0 },
      { name: "Alternating large values", args: [[10, 1, 10, 1, 10]], expected: 30 }
    ]
  },

  {
    id: "lc-322-coin-change",
    lc: 322,
    lcSlug: "coin-change",
    day: 23,
    week: 4,
    category: "LeetCode",
    topic: "1D DP",
    diff: "Medium",
    title: "322. Coin Change",
    statement:
      "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money.\n\nReturn the **fewest number of coins** that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return `-1`.\n\nYou may assume that you have an infinite number of each kind of coin.",
    hints: [
      "Define `dp[a]` as the minimum number of coins needed to form amount `a`, initialized to `amount + 1` (infinity sentinel) with `dp[0] = 0`.",
      "For each amount `a` from `1` to `amount`, update `dp[a] = min(dp[a], dp[a - c] + 1)` for every coin `c <= a`.",
      "Greedy (always taking the largest coin) fails for cases like `coins = [1, 3, 4], amount = 6` where optimal is `3 + 3` (2 coins), not `4 + 1 + 1` (3 coins)."
    ],
    complexity: "Time: O(amount · len(coins)), Space: O(amount)",
    fn: "coin_change",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter:
`def coin_change(coins: list[int], amount: int) -> int:
    # Return fewest coins to make amount, or -1 if impossible.
    pass
`,
    solution:
`def coin_change(coins: list[int], amount: int) -> int:
    inf = amount + 1
    dp = [inf] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for a in range(coin, amount + 1):
            if dp[a - coin] + 1 < dp[a]:
                dp[a] = dp[a - coin] + 1
    return -1 if dp[amount] == inf else dp[amount]
`,
    explanation:
      "This is unbounded knapsack minimization. Iterating over each coin and sweeping `a` forward from `coin` to `amount` allows unlimited reuse of each coin while computing `dp[a] = min(dp[a], dp[a - coin] + 1)`.",
    tests: [
      { name: "Standard example", args: [[1, 2, 5], 11], expected: 3 },
      { name: "Impossible amount", args: [[2], 3], expected: -1 },
      { name: "Zero amount", args: [[1], 0], expected: 0 },
      { name: "Greedy trap [1,3,4] -> 6", args: [[1, 3, 4], 6], expected: 2 },
      { name: "Single exact coin", args: [[7], 7], expected: 1 },
      { name: "Coin larger than amount", args: [[5, 10], 3], expected: -1 },
      { name: "Larger target", args: [[1, 5, 10, 25], 63], expected: 6 },
      { name: "Non-coprime impossible", args: [[4, 6], 9], expected: -1 }
    ]
  },

  {
    id: "lc-300-lis",
    lc: 300,
    lcSlug: "longest-increasing-subsequence",
    day: 23,
    week: 4,
    category: "LeetCode",
    topic: "1D DP / Binary Search",
    diff: "Medium",
    title: "300. Longest Increasing Subsequence",
    statement:
      "Given an integer array `nums`, return the length of the longest **strictly increasing** subsequence.\n\nA subsequence is derived from an array by deleting some or no elements without changing the order of the remaining elements.",
    hints: [
      "The `O(n^2)` DP sets `dp[i] = 1 + max(dp[j] for j < i if nums[j] < nums[i])`.",
      "For `O(n log n)` (patience sorting), maintain an array `tails` where `tails[k]` is the smallest possible tail value of an increasing subsequence of length `k + 1`.",
      "For each `x` in `nums`, find the leftmost index `i = bisect_left(tails, x)`. If `i == len(tails)`, append `x`; otherwise replace `tails[i] = x`."
    ],
    complexity: "Time: O(n log n), Space: O(n)",
    fn: "length_of_lis",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter:
`def length_of_lis(nums: list[int]) -> int:
    # Return the length of the longest strictly increasing subsequence.
    pass
`,
    solution:
`from bisect import bisect_left

def length_of_lis(nums: list[int]) -> int:
    tails: list[int] = []
    for x in nums:
        idx = bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return len(tails)
`,
    explanation:
      "`tails` stays strictly sorted, so `bisect_left` finds the first element `>= x` in `O(log n)`. Replacing `tails[idx]` with a smaller value `x` never changes the length achieved so far, while making it easier to extend future subsequences.",
    tests: [
      { name: "Classic example 1", args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 },
      { name: "Classic example 2", args: [[0, 1, 0, 3, 2, 3]], expected: 4 },
      { name: "All identical", args: [[7, 7, 7, 7, 7]], expected: 1 },
      { name: "Strictly decreasing", args: [[5, 4, 3, 2, 1]], expected: 1 },
      { name: "Strictly increasing", args: [[1, 2, 3, 4, 5]], expected: 5 },
      { name: "Single element", args: [[42]], expected: 1 },
      { name: "Empty array", args: [[]], expected: 0 },
      { name: "Negative numbers", args: [[-5, -2, -3, 0, -1, 2]], expected: 4 }
    ]
  },

  // =========================================================================
  // DAY 24: DP + Async Concurrent LLM Client
  // =========================================================================
  {
    id: "lc-139-word-break",
    lc: 139,
    lcSlug: "word-break",
    day: 24,
    week: 4,
    category: "LeetCode",
    topic: "1D DP",
    diff: "Medium",
    title: "139. Word Break",
    statement:
      "Given a string `s` and a dictionary of strings `word_dict`, return `True` if `s` can be segmented into a space-separated sequence of one or more dictionary words.\n\nNote that the same word in the dictionary may be reused multiple times in the segmentation.",
    hints: [
      "Let `dp[i]` be `True` if the prefix `s[:i]` can be segmented using words in `word_dict`, with base case `dp[0] = True`.",
      "Convert `word_dict` into a `set` for `O(1)` lookup and track `max_len` so you only inspect suffixes up to `max_len` characters long.",
      "For each `i` from `1` to `len(s)`, check if there is a `j` with `dp[j]` and `s[j:i] in word_set`."
    ],
    complexity: "Time: O(n · L^2) where L = max word length (or O(n · |word_dict| · L)), Space: O(n + |word_dict|)",
    fn: "word_break",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter:
`def word_break(s: str, word_dict: list[str]) -> bool:
    # Return True if s can be segmented into words from word_dict.
    pass
`,
    solution:
`def word_break(s: str, word_dict: list[str]) -> bool:
    if not s:
        return True
    word_set = set(word_dict)
    if not word_set:
        return False
    max_len = max(len(w) for w in word_set)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        start = max(0, i - max_len)
        for j in range(start, i):
            if dp[j] and s[j:i] in word_set:
                dp[i] = True
                break
    return dp[n]
`,
    explanation:
      "`dp[i]` represents whether `s[:i]` is segmentable. Bounding the inner loop to `max_len` avoids scanning arbitrarily long prefixes when dictionary words are short.",
    tests: [
      { name: "Simple two words", args: ["leetcode", ["leet", "code"]], expected: true },
      { name: "Word reuse", args: ["applepenapple", ["apple", "pen"]], expected: true },
      { name: "Overlapping dead end", args: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: false },
      { name: "Overlapping valid split", args: ["catsanddog", ["cats", "dog", "sand", "and", "cat"]], expected: true },
      { name: "Single char match", args: ["a", ["a"]], expected: true },
      { name: "Empty dictionary", args: ["abc", []], expected: false },
      { name: "Prefix trap", args: ["aaaaaaa", ["aaaa", "aaa"]], expected: true },
      { name: "Backtracking worst case (false)", args: ["aaaaaaaaab", ["a", "aa", "aaa", "aaaa"]], expected: false }
    ]
  },

  {
    id: "lc-1143-lcs",
    lc: 1143,
    lcSlug: "longest-common-subsequence",
    day: 24,
    week: 4,
    category: "LeetCode",
    topic: "2D DP",
    diff: "Medium",
    title: "1143. Longest Common Subsequence",
    statement:
      "Given two strings `text1` and `text2`, return the length of their **longest common subsequence**. If there is no common subsequence, return `0`.\n\nA subsequence of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.",
    hints: [
      "If `text1[i] == text2[j]`, then `dp[i][j] = 1 + dp[i+1][j+1]`.",
      "Otherwise, `dp[i][j] = max(dp[i+1][j], dp[i][j+1])`.",
      "You can optimize space from `O(m · n)` to `O(min(m, n))` by keeping only the previous and current row."
    ],
    complexity: "Time: O(m · n), Space: O(min(m, n))",
    fn: "longest_common_subsequence",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter:
`def longest_common_subsequence(text1: str, text2: str) -> int:
    # Return length of the longest common subsequence of text1 and text2.
    pass
`,
    solution:
`def longest_common_subsequence(text1: str, text2: str) -> int:
    if len(text1) < len(text2):
        text1, text2 = text2, text1
    prev = [0] * (len(text2) + 1)
    for c1 in text1:
        curr = [0] * (len(text2) + 1)
        for j, c2 in enumerate(text2, 1):
            if c1 == c2:
                curr[j] = prev[j - 1] + 1
            else:
                curr[j] = prev[j] if prev[j] >= curr[j - 1] else curr[j - 1]
        prev = curr
    return prev[-1]
`,
    explanation:
      "Each DP cell compares characters `c1` and `c2`. Matching characters extend the diagonal `prev[j-1] + 1`; mismatches take the best of skipping either character (`prev[j]` or `curr[j-1]`). Swapping so `text2` is shorter keeps memory at `O(min(m, n))`.",
    tests: [
      { name: "Classic example 1", args: ["abcde", "ace"], expected: 3 },
      { name: "Identical strings", args: ["abc", "abc"], expected: 3 },
      { name: "No common chars", args: ["abc", "def"], expected: 0 },
      { name: "Empty string", args: ["", "abc"], expected: 0 },
      { name: "Repeated characters", args: ["aab", "azb"], expected: 2 },
      { name: "Reversed strings", args: ["abcd", "dcba"], expected: 1 },
      { name: "Interleaved subsequence", args: ["oxcpqrsvwf", "shmtulqrypy"], expected: 2 },
      { name: "Longer DNA strings", args: ["AGGTAB", "GXTXAYB"], expected: 4 }
    ]
  },

  {
    id: "drill-async-llm-client",
    lc: null,
    lcSlug: null,
    day: 24,
    week: 4,
    category: "System Design",
    topic: "Async Python",
    diff: "Medium",
    title: "Drill: Concurrent Async LLM Client (Semaphore + Backoff)",
    statement:
      "Implement an async batch LLM caller:\n\n```python\nasync def batch_call_llm(\n    prompts: list[str],\n    call_fn,\n    max_concurrency: int = 3,\n    max_retries: int = 3,\n    base_delay: float = 0.001,\n) -> list\n```\n\n**Requirements:**\n1. Call `await call_fn(prompt)` concurrently for every prompt in `prompts`, returning a list of results in the **exact input order**.\n2. Never allow more than `max_concurrency` calls to `call_fn` to be in flight simultaneously (use `asyncio.Semaphore`).\n3. If `call_fn(prompt)` raises an exception, retry up to `max_retries` additional times (i.e. up to `1 + max_retries` total attempts) with exponential backoff `await asyncio.sleep(base_delay * (2 ** attempt))` before the next retry (release the semaphore while sleeping or keep retry loop clean—releasing during backoff is best practice so other prompts are not blocked).\n4. If all attempts fail, re-raise the last exception.\n5. For an empty `prompts` list, return `[]`.",
    hints: [
      "Create `sem = asyncio.Semaphore(max_concurrency)` and wrap each prompt's execution in a helper coroutine `run_one(prompt)`.",
      "Acquire `async with sem:` around `await call_fn(prompt)` so the semaphore is released while sleeping during exponential backoff.",
      "Use `await asyncio.gather(*(run_one(p) for p in prompts))` — `asyncio.gather` naturally preserves input order."
    ],
    complexity: "Time: O(N / max_concurrency) wall-clock batches, Space: O(N) tasks",
    fn: "batch_call_llm",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter:
`import asyncio

async def batch_call_llm(
    prompts: list[str],
    call_fn,
    max_concurrency: int = 3,
    max_retries: int = 3,
    base_delay: float = 0.001,
) -> list:
    # Call call_fn concurrently with Semaphore + exponential backoff, preserving order.
    pass
`,
    solution:
`import asyncio

async def batch_call_llm(
    prompts: list[str],
    call_fn,
    max_concurrency: int = 3,
    max_retries: int = 3,
    base_delay: float = 0.001,
) -> list:
    if not prompts:
        return []
    sem = asyncio.Semaphore(max_concurrency)

    async def run_one(prompt: str):
        last_exc = None
        for attempt in range(max_retries + 1):
            try:
                async with sem:
                    return await call_fn(prompt)
            except Exception as exc:
                last_exc = exc
                if attempt < max_retries:
                    await asyncio.sleep(base_delay * (2 ** attempt))
        raise last_exc

    return list(await asyncio.gather(*(run_one(p) for p in prompts)))
`,
    explanation:
      "Using `asyncio.Semaphore` strictly bounds active in-flight requests to `max_concurrency`. Placing `async with sem:` inside the retry loop (and `asyncio.sleep` outside it) ensures sleeping requests do not starve healthy requests of concurrency slots. `asyncio.gather` executes all coroutines concurrently and returns results in the exact order of `prompts`.",
    tests: [
      {
        name: "Empty prompts list",
        inputDisplay: "prompts=[]",
        code:
`async def fn(p):
    return p
return await batch_call_llm([], fn)`,
        expected: []
      },
      {
        name: "Preserves input order despite varying latency",
        inputDisplay: "prompts=['slow','med','fast'], latencies=[0.015, 0.008, 0.001]",
        code:
`delays = {"slow": 0.015, "med": 0.008, "fast": 0.001}
async def fn(p):
    await asyncio.sleep(delays[p])
    return f"ok:{p}"
return await batch_call_llm(["slow", "med", "fast"], fn, max_concurrency=3)`,
        expected: ["ok:slow", "ok:med", "ok:fast"]
      },
      {
        name: "Respects max_concurrency limit",
        inputDisplay: "8 prompts, max_concurrency=2",
        code:
`in_flight = 0
peak = 0
async def fn(p):
    nonlocal in_flight, peak
    in_flight += 1
    peak = max(peak, in_flight)
    await asyncio.sleep(0.005)
    in_flight -= 1
    return p
res = await batch_call_llm([f"p{i}" for i in range(8)], fn, max_concurrency=2)
return [len(res), peak <= 2, peak >= 2]`,
        expected: [8, true, true]
      },
      {
        name: "Retries transient failures and succeeds",
        inputDisplay: "p1 fails twice then succeeds (max_retries=3)",
        code:
`counts = {}
async def fn(p):
    counts[p] = counts.get(p, 0) + 1
    if p == "p1" and counts[p] <= 2:
        raise RuntimeError("429 rate limit")
    return f"{p}@{counts[p]}"
return await batch_call_llm(["p0", "p1", "p2"], fn, max_concurrency=2, max_retries=3, base_delay=0.001)`,
        expected: ["p0@1", "p1@3", "p2@1"]
      },
      {
        name: "Raises after exhausting max_retries",
        inputDisplay: "always fails, max_retries=2 -> 3 attempts then raises",
        code:
`attempts = 0
async def fn(p):
    nonlocal attempts
    attempts += 1
    raise ValueError("persistent error")
try:
    await batch_call_llm(["x"], fn, max_concurrency=1, max_retries=2, base_delay=0.001)
    return "no_error"
except ValueError:
    return attempts`,
        expected: 3
      },
      {
        name: "Zero retries fails on first error",
        inputDisplay: "max_retries=0 -> 1 attempt",
        code:
`attempts = 0
async def fn(p):
    nonlocal attempts
    attempts += 1
    raise RuntimeError("boom")
try:
    await batch_call_llm(["a"], fn, max_concurrency=2, max_retries=0, base_delay=0.001)
    return "no_error"
except RuntimeError:
    return attempts`,
        expected: 1
      },
      {
        name: "max_concurrency=1 serializes calls",
        inputDisplay: "5 prompts, max_concurrency=1",
        code:
`in_flight = 0
peak = 0
async def fn(p):
    nonlocal in_flight, peak
    in_flight += 1
    peak = max(peak, in_flight)
    await asyncio.sleep(0.002)
    in_flight -= 1
    return p.upper()
res = await batch_call_llm(["a", "b", "c", "d", "e"], fn, max_concurrency=1)
return [res, peak]`,
        expected: [["A", "B", "C", "D", "E"], 1]
      },
      {
        name: "Concurrent execution with mixed retries",
        inputDisplay: "6 prompts, even indices fail once",
        code:
`seen = {}
async def fn(p):
    seen[p] = seen.get(p, 0) + 1
    idx = int(p[1:])
    if idx % 2 == 0 and seen[p] == 1:
        raise TimeoutError("transient")
    await asyncio.sleep(0.002)
    return idx * 10
return await batch_call_llm([f"p{i}" for i in range(6)], fn, max_concurrency=3, max_retries=2, base_delay=0.001)`,
        expected: [0, 10, 20, 30, 40, 50]
      }
    ]
  },

  // =========================================================================
  // DAY 25: 2D Dynamic Programming
  // =========================================================================
  {
    id: "lc-62-unique-paths",
    lc: 62,
    lcSlug: "unique-paths",
    day: 25,
    week: 4,
    category: "LeetCode",
    topic: "2D DP",
    diff: "Medium",
    title: "62. Unique Paths",
    statement:
      "There is a robot on an `m x n` grid initially located at the top-left corner `(0, 0)`. The robot tries to move to the bottom-right corner `(m - 1, n - 1)`. The robot can only move either **down** or **right** at any point in time.\n\nGiven the two integers `m` and `n`, return the number of possible unique paths that the robot can take to reach the bottom-right corner.",
    hints: [
      "Every cell `(r, c)` can only be reached from `(r - 1, c)` or `(r, c - 1)`, so `dp[r][c] = dp[r - 1][c] + dp[r][c - 1]`.",
      "You only need a single 1D row `dp = [1] * n` updated in-place: `dp[c] += dp[c - 1]` for `m - 1` rows.",
      "Combinatorial shortcut: you make `m - 1` down moves and `n - 1` right moves, so the answer is `C(m + n - 2, m - 1)`."
    ],
    complexity: "Time: O(m · n) DP (or O(min(m, n)) combinatorics), Space: O(n) DP",
    fn: "unique_paths",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter:
`def unique_paths(m: int, n: int) -> int:
    # Return number of unique right/down paths in an m x n grid.
    pass
`,
    solution:
`def unique_paths(m: int, n: int) -> int:
    dp = [1] * n
    for _ in range(1, m):
        for c in range(1, n):
            dp[c] += dp[c - 1]
    return dp[-1]
`,
    explanation:
      "The first row and first column all have exactly 1 path. Rolling a 1D array `dp` of length `n` across `m - 1` rows computes `dp[c] = dp[c] (from above) + dp[c-1] (from left)` in `O(n)` space.",
    tests: [
      { name: "3x7 grid", args: [3, 7], expected: 28 },
      { name: "3x2 grid", args: [3, 2], expected: 3 },
      { name: "1x1 grid", args: [1, 1], expected: 1 },
      { name: "1x5 single row", args: [1, 5], expected: 1 },
      { name: "5x1 single col", args: [5, 1], expected: 1 },
      { name: "2x2 grid", args: [2, 2], expected: 2 },
      { name: "4x4 grid", args: [4, 4], expected: 20 },
      { name: "10x10 grid", args: [10, 10], expected: 48620 }
    ]
  },

  {
    id: "lc-72-edit-distance",
    lc: 72,
    lcSlug: "edit-distance",
    day: 25,
    week: 4,
    category: "LeetCode",
    topic: "2D DP",
    diff: "Medium",
    title: "72. Edit Distance",
    statement:
      "Given two strings `word1` and `word2`, return the minimum number of operations required to convert `word1` to `word2`.\n\nYou have the following three operations permitted on a word:\n- Insert a character\n- Delete a character\n- Replace a character",
    hints: [
      "Let `dp[i][j]` be the edit distance between `word1[:i]` and `word2[:j]`.",
      "Base cases: `dp[i][0] = i` (delete all) and `dp[0][j] = j` (insert all).",
      "If `word1[i-1] == word2[j-1]`, `dp[i][j] = dp[i-1][j-1]`; else `1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])`."
    ],
    complexity: "Time: O(m · n), Space: O(min(m, n))",
    fn: "min_distance",
    kind: "func",
    cmp: "exact",
    adapter: null,
    starter:
`def min_distance(word1: str, word2: str) -> int:
    # Return minimum insert/delete/replace operations to convert word1 -> word2.
    pass
`,
    solution:
`def min_distance(word1: str, word2: str) -> int:
    if len(word1) < len(word2):
        word1, word2 = word2, word1
    n = len(word2)
    prev = list(range(n + 1))
    for i, c1 in enumerate(word1, 1):
        curr = [i] + [0] * n
        for j, c2 in enumerate(word2, 1):
            if c1 == c2:
                curr[j] = prev[j - 1]
            else:
                curr[j] = 1 + min(prev[j], curr[j - 1], prev[j - 1])
        prev = curr
    return prev[n]
`,
    explanation:
      "Levenshtein distance compares prefixes of `word1` and `word2`. Matching characters incur zero cost from `prev[j-1]`, while mismatches take `1 + min(delete=prev[j], insert=curr[j-1], replace=prev[j-1])`. Rolling two rows keeps space at `O(min(m, n))`.",
    tests: [
      { name: "horse -> ros", args: ["horse", "ros"], expected: 3 },
      { name: "intention -> execution", args: ["intention", "execution"], expected: 5 },
      { name: "Both empty", args: ["", ""], expected: 0 },
      { name: "Insert all", args: ["", "abc"], expected: 3 },
      { name: "Delete all", args: ["abcd", ""], expected: 4 },
      { name: "Identical strings", args: ["python", "python"], expected: 0 },
      { name: "Single replacement", args: ["cat", "cut"], expected: 1 },
      { name: "Completely different", args: ["abc", "xyz"], expected: 3 }
    ]
  },

  // =========================================================================
  // DAY 26: System Data Structures + Rate Limiter
  // =========================================================================
  {
    id: "lc-380-insert-delete-getrandom",
    lc: 380,
    lcSlug: "insert-delete-getrandom-o1",
    day: 26,
    week: 4,
    category: "LeetCode",
    topic: "Design / Hash Map",
    diff: "Medium",
    title: "380. Insert Delete GetRandom O(1)",
    statement:
      "Implement the `RandomizedSet` class:\n- `RandomizedSet()` initializes the object.\n- `insert(val: int) -> bool`: Inserts `val` if not present. Returns `True` if inserted, `False` if already present.\n- `remove(val: int) -> bool`: Removes `val` if present. Returns `True` if removed, `False` otherwise.\n- `getRandom() -> int`: Returns a random element from the current set (each element must have the **same probability** of being returned).\n\nAll operations must run in **average `O(1)` time**.",
    hints: [
      "A Python `list` supports `O(1)` random indexing (`random.choice`), while a `dict` supports `O(1)` membership lookup.",
      "Store `val -> index_in_list` in a dict. On `remove(val)`, swap `val` with the **last** element of the list, update the moved element's index in the dict, then `pop()` from the list in `O(1)`.",
      "Be careful when `val` is already the last element: update the dict before deleting `val` so you don't accidentally re-insert `val`."
    ],
    complexity: "Time: O(1) average per operation, Space: O(n)",
    fn: "RandomizedSet",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter:
`import random

class RandomizedSet:
    def __init__(self) -> None:
        pass

    def insert(self, val: int) -> bool:
        pass

    def remove(self, val: int) -> bool:
        pass

    def getRandom(self) -> int:
        pass
`,
    solution:
`import random

class RandomizedSet:
    def __init__(self) -> None:
        self.vals: list[int] = []
        self.pos: dict[int, int] = {}

    def insert(self, val: int) -> bool:
        if val in self.pos:
            return False
        self.pos[val] = len(self.vals)
        self.vals.append(val)
        return True

    def remove(self, val: int) -> bool:
        if val not in self.pos:
            return False
        idx = self.pos[val]
        last = self.vals[-1]
        self.vals[idx] = last
        self.pos[last] = idx
        self.vals.pop()
        del self.pos[val]
        return True

    def getRandom(self) -> int:
        return random.choice(self.vals)
`,
    explanation:
      "Combining a dense array (`self.vals`) with an index hash map (`self.pos`) gives `O(1)` `getRandom` via `random.choice` and `O(1)` `remove` via the swap-with-last trick.",
    tests: [
      {
        name: "Basic insert and duplicate insert",
        inputDisplay: "insert(1), insert(1), insert(2)",
        code:
`rs = RandomizedSet()
return [rs.insert(1), rs.insert(1), rs.insert(2)]`,
        expected: [true, false, true]
      },
      {
        name: "Remove missing and existing",
        inputDisplay: "remove(1), insert(1), remove(1), remove(1)",
        code:
`rs = RandomizedSet()
return [rs.remove(1), rs.insert(1), rs.remove(1), rs.remove(1)]`,
        expected: [false, true, true, false]
      },
      {
        name: "Swap-with-last preserves remaining elements",
        inputDisplay: "insert 1,2,3 -> remove(1) -> getRandom always in {2,3}",
        code:
`rs = RandomizedSet()
rs.insert(1); rs.insert(2); rs.insert(3)
r1 = rs.remove(1)
samples = {rs.getRandom() for _ in range(100)}
return [r1, samples == {2, 3}]`,
        expected: [true, true]
      },
      {
        name: "Remove last element edge case",
        inputDisplay: "insert 10,20 -> remove(20) -> getRandom always 10",
        code:
`rs = RandomizedSet()
rs.insert(10); rs.insert(20)
ok = rs.remove(20)
return [ok, all(rs.getRandom() == 10 for _ in range(30))]`,
        expected: [true, true]
      },
      {
        name: "Remove single element then re-insert",
        inputDisplay: "insert(5), remove(5), insert(5), getRandom()",
        code:
`rs = RandomizedSet()
a = rs.insert(5)
b = rs.remove(5)
c = rs.insert(5)
d = rs.getRandom()
return [a, b, c, d]`,
        expected: [true, true, true, 5]
      },
      {
        name: "Negative and zero values",
        inputDisplay: "insert 0,-1,-2 -> remove(-1) -> only {0,-2}",
        code:
`rs = RandomizedSet()
rs.insert(0); rs.insert(-1); rs.insert(-2)
rs.remove(-1)
seen = {rs.getRandom() for _ in range(100)}
return seen == {0, -2}`,
        expected: true
      },
      {
        name: "Uniform distribution check over 3 elements",
        inputDisplay: "3000 trials on {10, 20, 30} -> each within [800, 1200]",
        code:
`random.seed(42)
rs = RandomizedSet()
for v in [10, 20, 30]:
    rs.insert(v)
counts = {10: 0, 20: 0, 30: 0}
for _ in range(3000):
    v = rs.getRandom()
    if v not in counts:
        return False
    counts[v] += 1
return all(800 <= c <= 1200 for c in counts.values())`,
        expected: true
      },
      {
        name: "Multiple removals and re-insertions",
        inputDisplay: "insert 0..4, remove 0,2,4, insert 2, verify set == {1,2,3}",
        code:
`rs = RandomizedSet()
for i in range(5):
    rs.insert(i)
rs.remove(0); rs.remove(2); rs.remove(4)
re_ok = rs.insert(2)
seen = {rs.getRandom() for _ in range(200)}
return [re_ok, seen == {1, 2, 3}]`,
        expected: [true, true]
      }
    ]
  },

  {
    id: "lc-297-serialize-deserialize-tree",
    lc: 297,
    lcSlug: "serialize-and-deserialize-binary-tree",
    day: 26,
    week: 4,
    category: "LeetCode",
    topic: "Trees / Design",
    diff: "Hard",
    title: "297. Serialize and Deserialize Binary Tree",
    statement:
      "Design an algorithm to serialize and deserialize a binary tree.\n\nImplement the `Codec` class:\n- `serialize(root: TreeNode | None) -> str`: Encodes a binary tree to a single string.\n- `deserialize(data: str) -> TreeNode | None`: Decodes your encoded string back to an identical binary tree.\n\n`TreeNode(val=0, left=None, right=None)` is provided in the environment.",
    hints: [
      "Preorder DFS with a null sentinel (e.g. `'#'`) uniquely determines a binary tree without needing an inorder traversal.",
      "In `deserialize`, split the string into an iterator `it = iter(data.split(','))` and reconstruct recursively: if `next(it) == '#'`, return `None`; else create `TreeNode(int(val))` and recurse for `.left` then `.right`.",
      "BFS level-order serialization with `'#'` sentinels also works cleanly."
    ],
    complexity: "Time: O(n) for both serialize and deserialize, Space: O(n)",
    fn: "Codec",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter:
`class Codec:
    def serialize(self, root) -> str:
        # Encode a binary tree to a single string.
        pass

    def deserialize(self, data: str):
        # Decode your encoded string back to a TreeNode tree.
        pass
`,
    solution:
`class Codec:
    def serialize(self, root) -> str:
        tokens: list[str] = []

        def dfs(node) -> None:
            if node is None:
                tokens.append("#")
                return
            tokens.append(str(node.val))
            dfs(node.left)
            dfs(node.right)

        dfs(root)
        return ",".join(tokens)

    def deserialize(self, data: str):
        if not data:
            return None
        it = iter(data.split(","))

        def dfs():
            val = next(it)
            if val == "#":
                return None
            node = TreeNode(int(val))
            node.left = dfs()
            node.right = dfs()
            return node

        return dfs()
`,
    explanation:
      "Preorder traversal recording explicit `'#'` markers for every `None` child unambiguously captures the exact tree topology. Using a Python iterator in `deserialize` consumes each token in `O(1)` without slicing or index bookkeeping.",
    tests: [
      {
        name: "Balanced tree with holes",
        inputDisplay: "[1, 2, 3, None, None, 4, 5]",
        code:
`arr = [1, 2, 3, None, None, 4, 5]
c = Codec()
s = c.serialize(build_tree(arr))
return [isinstance(s, str), tree_to_arr(c.deserialize(s))]`,
        expected: [true, [1, 2, 3, null, null, 4, 5]]
      },
      {
        name: "Empty tree",
        inputDisplay: "[]",
        code:
`arr = []
c = Codec()
s = c.serialize(build_tree(arr))
return [isinstance(s, str), tree_to_arr(c.deserialize(s))]`,
        expected: [true, []]
      },
      {
        name: "Single node",
        inputDisplay: "[42]",
        code:
`arr = [42]
c = Codec()
s = c.serialize(build_tree(arr))
return [isinstance(s, str), tree_to_arr(c.deserialize(s))]`,
        expected: [true, [42]]
      },
      {
        name: "Left-skewed tree",
        inputDisplay: "[1, 2, None, 3, None, 4]",
        code:
`arr = [1, 2, None, 3, None, 4]
c = Codec()
s = c.serialize(build_tree(arr))
return [isinstance(s, str), tree_to_arr(c.deserialize(s))]`,
        expected: [true, [1, 2, null, 3, null, 4]]
      },
      {
        name: "Right-skewed tree",
        inputDisplay: "[1, None, 2, None, 3, None, 4]",
        code:
`arr = [1, None, 2, None, 3, None, 4]
c = Codec()
s = c.serialize(build_tree(arr))
return [isinstance(s, str), tree_to_arr(c.deserialize(s))]`,
        expected: [true, [1, null, 2, null, 3, null, 4]]
      },
      {
        name: "Negative and zero values",
        inputDisplay: "[0, -1000, 1000, None, -5, 5]",
        code:
`arr = [0, -1000, 1000, None, -5, 5]
c = Codec()
s = c.serialize(build_tree(arr))
return [isinstance(s, str), tree_to_arr(c.deserialize(s))]`,
        expected: [true, [0, -1000, 1000, null, -5, 5]]
      },
      {
        name: "Duplicate values",
        inputDisplay: "[2, 2, 2, 2, None, None, 2]",
        code:
`arr = [2, 2, 2, 2, None, None, 2]
c = Codec()
s = c.serialize(build_tree(arr))
return [isinstance(s, str), tree_to_arr(c.deserialize(s))]`,
        expected: [true, [2, 2, 2, 2, null, null, 2]]
      },
      {
        name: "Double round-trip idempotence",
        inputDisplay: "serialize -> deserialize -> serialize -> deserialize",
        code:
`arr = [5, 3, 8, 1, 4, 7, 9, None, 2]
c = Codec()
t1 = c.deserialize(c.serialize(build_tree(arr)))
t2 = c.deserialize(c.serialize(t1))
return tree_to_arr(t2)`,
        expected: [5, 3, 8, 1, 4, 7, 9, null, 2]
      }
    ]
  },

  {
    id: "drill-rate-limiter",
    lc: null,
    lcSlug: null,
    day: 26,
    week: 4,
    category: "System Design",
    topic: "Code Design",
    diff: "Medium",
    title: "Drill: Token-Bucket & Sliding-Window Rate Limiter",
    statement:
      "Implement a deterministic per-key **Token Bucket** rate limiter class `TokenBucketLimiter` (commonly used in API gateways and LLM token/RPM limiters):\n\n- `__init__(self, capacity: float, refill_rate: float)`: `capacity` is the maximum burst tokens per key, and `refill_rate` is tokens added per second.\n- `allow(self, key: str, now: float, cost: float = 1.0) -> bool`:\n  1. Each unseen `key` starts with a full bucket (`capacity` tokens) at timestamp `now`.\n  2. For an existing `key`, refill `max(0.0, now - last_ts) * refill_rate` tokens, capped at `capacity`, and update `last_ts = max(last_ts, now)`.\n  3. If available tokens `>= cost` (allowing tiny float tolerance `1e-12`), deduct `cost` and return `True`; otherwise do not deduct and return `False`.",
    hints: [
      "Store `(tokens, last_ts)` per key in a dictionary `self.buckets`.",
      "Use `elapsed = max(0.0, now - last_ts)` so out-of-order timestamps never subtract tokens.",
      "For weighted requests (like LLM input+output tokens), passing `cost` naturally supports token-per-minute (TPM) limiting alongside requests-per-minute (RPM)."
    ],
    complexity: "Time: O(1) per allow() call, Space: O(K) for K active keys",
    fn: "TokenBucketLimiter",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter:
`class TokenBucketLimiter:
    def __init__(self, capacity: float, refill_rate: float) -> None:
        pass

    def allow(self, key: str, now: float, cost: float = 1.0) -> bool:
        pass
`,
    solution:
`class TokenBucketLimiter:
    def __init__(self, capacity: float, refill_rate: float) -> None:
        self.capacity = float(capacity)
        self.refill_rate = float(refill_rate)
        self.buckets: dict[str, list[float]] = {}

    def allow(self, key: str, now: float, cost: float = 1.0) -> bool:
        if key not in self.buckets:
            tokens = self.capacity
            last_ts = now
        else:
            tokens, last_ts = self.buckets[key]
            elapsed = max(0.0, now - last_ts)
            tokens = min(self.capacity, tokens + elapsed * self.refill_rate)
            last_ts = max(last_ts, now)

        if tokens + 1e-12 >= cost:
            tokens = max(0.0, tokens - cost)
            self.buckets[key] = [tokens, last_ts]
            return True

        self.buckets[key] = [tokens, last_ts]
        return False
`,
    explanation:
      "Token Bucket allows short bursts up to `capacity` while enforcing a steady-state average of `refill_rate` tokens/sec in `O(1)` time and `O(1)` memory per key (unlike a Sliding-Window Log which stores every request timestamp in a deque). Passing explicit `now` keeps tests 100% deterministic.",
    tests: [
      {
        name: "Burst up to capacity then reject",
        init: [3, 1.0],
        ops: [["allow", "u1", 0.0], ["allow", "u1", 0.0], ["allow", "u1", 0.0], ["allow", "u1", 0.0]],
        expected: [true, true, true, false]
      },
      {
        name: "Refill after elapsed time",
        init: [2, 1.0],
        ops: [["allow", "u1", 0.0], ["allow", "u1", 0.0], ["allow", "u1", 0.5], ["allow", "u1", 1.0], ["allow", "u1", 1.0]],
        expected: [true, true, false, true, false]
      },
      {
        name: "Tokens cap at capacity",
        init: [2, 10.0],
        ops: [["allow", "u1", 0.0], ["allow", "u1", 100.0], ["allow", "u1", 100.0], ["allow", "u1", 100.0]],
        expected: [true, true, true, false]
      },
      {
        name: "Per-key isolation",
        init: [1, 1.0],
        ops: [["allow", "alice", 0.0], ["allow", "alice", 0.0], ["allow", "bob", 0.0], ["allow", "bob", 0.0]],
        expected: [true, false, true, false]
      },
      {
        name: "Weighted cost (LLM TPM style)",
        init: [10, 2.0],
        ops: [["allow", "org1", 0.0, 6.0], ["allow", "org1", 0.0, 5.0], ["allow", "org1", 0.5, 5.0], ["allow", "org1", 0.5, 1.0]],
        expected: [true, false, true, false]
      },
      {
        name: "Cost exceeding capacity always rejected",
        init: [5, 5.0],
        ops: [["allow", "k", 0.0, 6.0], ["allow", "k", 10.0, 6.0]],
        expected: [false, false]
      },
      {
        name: "Fractional refill rate accumulation",
        init: [1, 0.5],
        ops: [["allow", "k", 0.0], ["allow", "k", 1.0], ["allow", "k", 1.9], ["allow", "k", 2.0]],
        expected: [true, false, false, true]
      },
      {
        name: "Out-of-order timestamp does not remove tokens",
        init: [2, 1.0],
        ops: [["allow", "k", 5.0], ["allow", "k", 3.0], ["allow", "k", 3.0]],
        expected: [true, true, false]
      }
    ]
  },

  // =========================================================================
  // DAY 27: Advanced Design + ReAct Agent Loop
  // =========================================================================
  {
    id: "lc-460-lfu-cache",
    lc: 460,
    lcSlug: "lfu-cache",
    day: 27,
    week: 4,
    category: "LeetCode",
    topic: "Design / Hash Map",
    diff: "Hard",
    title: "460. LFU Cache",
    statement:
      "Design and implement a data structure for a **Least Frequently Used (LFU)** cache.\n\nImplement the `LFUCache` class:\n- `LFUCache(capacity: int)`: Initializes the object with the `capacity` of the data structure.\n- `get(key: int) -> int`: Gets the value of the `key` if it exists in the cache (and increments its use frequency), otherwise returns `-1`.\n- `put(key: int, value: int) -> None`: Updates the value of `key` if present, or inserts `key` if not already present. When the cache reaches `capacity`, invalidate and remove the **least frequently used** key before inserting a new item. When there is a tie in frequency, invalidate the **least recently used** key.\n\nBoth `get` and `put` must run in **`O(1)` average time**.",
    hints: [
      "Maintain two maps: `key_to_val_freq[key] = [val, freq]` and `freq_to_keys[freq] = OrderedDict()` (which preserves insertion/recency order in `O(1)`).",
      "Track `min_freq`. Whenever a key is touched, move it from `freq_to_keys[freq]` to `freq_to_keys[freq + 1]`; if `freq == min_freq` and `freq_to_keys[freq]` becomes empty, increment `min_freq`.",
      "On eviction, call `freq_to_keys[min_freq].popitem(last=False)` to evict the least recently used key at `min_freq` in `O(1)`."
    ],
    complexity: "Time: O(1) per get/put, Space: O(capacity)",
    fn: "LFUCache",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter:
`from collections import defaultdict, OrderedDict

class LFUCache:
    def __init__(self, capacity: int) -> None:
        pass

    def get(self, key: int) -> int:
        pass

    def put(self, key: int, value: int) -> None:
        pass
`,
    solution:
`from collections import defaultdict, OrderedDict

class LFUCache:
    def __init__(self, capacity: int) -> None:
        self.cap = capacity
        self.min_freq = 0
        self.key_map: dict[int, list[int]] = {}
        self.freq_map: dict[int, OrderedDict[int, None]] = defaultdict(OrderedDict)

    def _touch(self, key: int) -> None:
        val, freq = self.key_map[key]
        del self.freq_map[freq][key]
        if not self.freq_map[freq]:
            del self.freq_map[freq]
            if self.min_freq == freq:
                self.min_freq += 1
        self.key_map[key][1] = freq + 1
        self.freq_map[freq + 1][key] = None

    def get(self, key: int) -> int:
        if key not in self.key_map:
            return -1
        self._touch(key)
        return self.key_map[key][0]

    def put(self, key: int, value: int) -> None:
        if self.cap <= 0:
            return
        if key in self.key_map:
            self.key_map[key][0] = value
            self._touch(key)
            return
        if len(self.key_map) >= self.cap:
            evict_key, _ = self.freq_map[self.min_freq].popitem(last=False)
            if not self.freq_map[self.min_freq]:
                del self.freq_map[self.min_freq]
            del self.key_map[evict_key]
        self.key_map[key] = [value, 1]
        self.freq_map[1][key] = None
        self.min_freq = 1
`,
    explanation:
      "Each frequency bucket is an `OrderedDict` (equivalent to a doubly linked list + hash map), giving `O(1)` removal, insertion at MRU, and eviction from LRU (`popitem(last=False)`). Maintaining `min_freq` avoids ever scanning frequency buckets.",
    tests: [
      {
        name: "LeetCode official example",
        init: [2],
        ops: [["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3], ["put", 4, 4], ["get", 1], ["get", 3], ["get", 4]],
        expected: [null, null, 1, null, -1, 3, null, -1, 3, 4]
      },
      {
        name: "Zero capacity cache",
        init: [0],
        ops: [["put", 0, 0], ["get", 0]],
        expected: [null, -1]
      },
      {
        name: "Capacity 1 evicts on every new key",
        init: [1],
        ops: [["put", 1, 10], ["get", 1], ["put", 2, 20], ["get", 1], ["get", 2]],
        expected: [null, 10, null, -1, 20]
      },
      {
        name: "Update existing key increments frequency",
        init: [2],
        ops: [["put", 1, 1], ["put", 2, 2], ["put", 1, 10], ["put", 3, 3], ["get", 1], ["get", 2]],
        expected: [null, null, null, null, 10, -1]
      },
      {
        name: "LRU tie-breaker among equal frequencies",
        init: [3],
        ops: [["put", 1, 1], ["put", 2, 2], ["put", 3, 3], ["put", 4, 4], ["get", 1], ["get", 2], ["get", 4]],
        expected: [null, null, null, null, -1, 2, 4]
      },
      {
        name: "Higher frequency survives multiple insertions",
        init: [2],
        ops: [["put", 1, 1], ["get", 1], ["get", 1], ["put", 2, 2], ["put", 3, 3], ["get", 1], ["get", 2], ["get", 3]],
        expected: [null, 1, 1, null, null, 1, -1, 3]
      },
      {
        name: "Missing key get returns -1",
        init: [2],
        ops: [["get", 99], ["put", 1, 5], ["get", 2]],
        expected: [-1, null, -1]
      },
      {
        name: "Frequency promotion resets min_freq properly",
        init: [2],
        ops: [["put", 1, 1], ["put", 2, 2], ["get", 1], ["get", 2], ["put", 3, 3], ["get", 1], ["get", 2], ["get", 3]],
        expected: [null, null, 1, 2, null, -1, 2, 3]
      }
    ]
  },

  {
    id: "lc-355-design-twitter",
    lc: 355,
    lcSlug: "design-twitter",
    day: 27,
    week: 4,
    category: "LeetCode",
    topic: "Design / Heap",
    diff: "Medium",
    title: "355. Design Twitter",
    statement:
      "Design a simplified version of Twitter where users can post tweets, follow/unfollow another user, and see the **10 most recent tweets** in their news feed.\n\nImplement the `Twitter` class:\n- `Twitter()`: Initializes the Twitter object.\n- `postTweet(userId: int, tweetId: int) -> None`: Composes a new tweet with ID `tweetId` by `userId`.\n- `getNewsFeed(userId: int) -> list[int]`: Retrieves the 10 most recent tweet IDs in the user's news feed. Each item must be posted by users whom `userId` followed or by `userId` themselves, ordered from **most recent to least recent**.\n- `follow(followerId: int, followeeId: int) -> None`: `followerId` starts following `followeeId`.\n- `unfollow(followerId: int, followeeId: int) -> None`: `followerId` stops following `followeeId`.",
    hints: [
      "Assign every tweet a monotonically decreasing (or negated increasing) global timestamp so Python's min-heap `heapq` acts as a max-heap by recency.",
      "Store each user's tweets as a list of `(timestamp, tweetId)` and their followees as a `set`.",
      "In `getNewsFeed(userId)`, do a k-way merge using a heap initialized with only the **latest** tweet of `userId` and each followee; pop up to 10 times and push the previous tweet from the same author."
    ],
    complexity: "Time: O(1) post/follow/unfollow, O(F + 10 log F) getNewsFeed where F = followees; Space: O(T + E)",
    fn: "Twitter",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter:
`from collections import defaultdict
import heapq

class Twitter:
    def __init__(self) -> None:
        pass

    def postTweet(self, userId: int, tweetId: int) -> None:
        pass

    def getNewsFeed(self, userId: int) -> list[int]:
        pass

    def follow(self, followerId: int, followeeId: int) -> None:
        pass

    def unfollow(self, followerId: int, followeeId: int) -> None:
        pass
`,
    solution:
`from collections import defaultdict
import heapq

class Twitter:
    def __init__(self) -> None:
        self.time = 0
        self.tweets: dict[int, list[tuple[int, int]]] = defaultdict(list)
        self.following: dict[int, set[int]] = defaultdict(set)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.time -= 1
        self.tweets[userId].append((self.time, tweetId))

    def getNewsFeed(self, userId: int) -> list[int]:
        users = self.following[userId] | {userId}
        heap: list[tuple[int, int, int, int]] = []
        for u in users:
            u_tweets = self.tweets[u]
            if u_tweets:
                idx = len(u_tweets) - 1
                t, tid = u_tweets[idx]
                heap.append((t, tid, u, idx - 1))
        heapq.heapify(heap)
        feed: list[int] = []
        while heap and len(feed) < 10:
            _, tid, u, next_idx = heapq.heappop(heap)
            feed.append(tid)
            if next_idx >= 0:
                t, prev_tid = self.tweets[u][next_idx]
                heapq.heappush(heap, (t, prev_tid, u, next_idx - 1))
        return feed

    def follow(self, followerId: int, followeeId: int) -> None:
        if followerId != followeeId:
            self.following[followerId].add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        self.following[followerId].discard(followeeId)
`,
    explanation:
      "Using a decrementing timestamp turns `heapq` into a recency max-heap. `getNewsFeed` performs a k-way merge across the user and all followees, touching at most `F + 10` tweets regardless of total tweet history.",
    tests: [
      {
        name: "LeetCode official example",
        init: [],
        ops: [["postTweet", 1, 5], ["getNewsFeed", 1], ["follow", 1, 2], ["postTweet", 2, 6], ["getNewsFeed", 1], ["unfollow", 1, 2], ["getNewsFeed", 1]],
        expected: [null, [5], null, null, [6, 5], null, [5]]
      },
      {
        name: "Empty feed for new user",
        init: [],
        ops: [["getNewsFeed", 1]],
        expected: [[]]
      },
      {
        name: "Self-follow and self-unfollow do not duplicate or hide own tweets",
        init: [],
        ops: [["postTweet", 1, 10], ["follow", 1, 1], ["getNewsFeed", 1], ["unfollow", 1, 1], ["getNewsFeed", 1]],
        expected: [null, null, [10], null, [10]]
      },
      {
        name: "Feed caps at 10 most recent tweets",
        init: [],
        ops: [
          ["postTweet", 1, 1], ["postTweet", 1, 2], ["postTweet", 1, 3], ["postTweet", 1, 4],
          ["postTweet", 1, 5], ["postTweet", 1, 6], ["postTweet", 1, 7], ["postTweet", 1, 8],
          ["postTweet", 1, 9], ["postTweet", 1, 10], ["postTweet", 1, 11], ["postTweet", 1, 12],
          ["getNewsFeed", 1]
        ],
        expected: [null, null, null, null, null, null, null, null, null, null, null, null, [12, 11, 10, 9, 8, 7, 6, 5, 4, 3]]
      },
      {
        name: "Follow before followee tweets",
        init: [],
        ops: [["follow", 1, 2], ["postTweet", 2, 100], ["postTweet", 1, 101], ["getNewsFeed", 1]],
        expected: [null, null, null, [101, 100]]
      },
      {
        name: "Unfollow non-followed user is safe",
        init: [],
        ops: [["unfollow", 1, 2], ["postTweet", 1, 7], ["getNewsFeed", 1]],
        expected: [null, null, [7]]
      },
      {
        name: "Multi-user k-way merge ordering",
        init: [],
        ops: [["follow", 1, 2], ["follow", 1, 3], ["postTweet", 2, 20], ["postTweet", 3, 30], ["postTweet", 1, 10], ["postTweet", 2, 21], ["getNewsFeed", 1]],
        expected: [null, null, null, null, null, null, [21, 10, 30, 20]]
      },
      {
        name: "Duplicate follow does not duplicate tweets",
        init: [],
        ops: [["follow", 1, 2], ["follow", 1, 2], ["postTweet", 2, 99], ["getNewsFeed", 1]],
        expected: [null, null, null, [99]]
      }
    ]
  },

  {
    id: "drill-react-agent-loop",
    lc: null,
    lcSlug: null,
    day: 27,
    week: 4,
    category: "Agent",
    topic: "Agent Engineering",
    diff: "Medium",
    title: "Drill: ReAct Tool-Calling Loop with JSON Schema & Max-Step Guard",
    statement:
      "Implement a production-grade ReAct tool-calling agent loop:\n\n```python\ndef run_react_agent(query: str, llm_fn, tools: dict, schemas: dict, max_steps: int = 5) -> dict\n```\n\n**Protocol:**\n1. Initialize `messages = [{\"role\": \"user\", \"content\": query}]`.\n2. Loop for `step` from `1` to `max_steps`:\n   - Call `action = llm_fn(messages)`. If `llm_fn` raises an exception or `action` is not a dict with a valid `\"type\"`, return `{\"status\": \"error\", \"answer\": None, \"steps\": step}`.\n   - If `action[\"type\"] == \"final\"`: return `{\"status\": \"ok\", \"answer\": action.get(\"content\"), \"steps\": step}`.\n   - If `action[\"type\"] == \"tool_call\"`:\n     - Extract `name = action.get(\"name\")` and `raw_args = action.get(\"arguments\", {})`.\n     - If `raw_args` is a `str`, parse it via `json.loads(raw_args)` (if invalid JSON or not a dict, append an error observation `{\"role\": \"observation\", \"name\": name, \"error\": ...}` and continue to the next step).\n     - Check `name in tools`. If unknown, append an error observation and continue.\n     - Validate `args` against `schemas.get(name, {})` which has `\"required\": list[str]` and `\"types\": dict[str, str]` (supported type names: `\"str\"`, `\"int\"`, `\"float\"`, `\"bool\"`, `\"list\"`, `\"dict\"`; remember `bool` is NOT a valid `\"int\"` or `\"float\"`). On validation failure, append an error observation and continue.\n     - Execute `result = tools[name](**args)`. If the tool raises an exception, append an error observation; otherwise append `{\"role\": \"observation\", \"name\": name, \"result\": result}`.\n   - Any other `action[\"type\"]` returns `{\"status\": \"error\", \"answer\": None, \"steps\": step}`.\n3. If `max_steps` are exhausted without a final answer, return `{\"status\": \"max_steps\", \"answer\": None, \"steps\": max_steps}`.",
    hints: [
      "Write a small helper `_validate_args(args, schema)` that checks all `required` keys are present and every provided key in `types` matches its expected Python type (guarding against `isinstance(True, int)`).",
      "Append error observations to `messages` instead of crashing on bad tool arguments or tool exceptions—this lets the LLM self-correct on the next turn.",
      "Keep `step` 1-indexed so returning immediately on the first LLM call reports `steps: 1`."
    ],
    complexity: "Time: O(max_steps · (T_llm + T_tool)), Space: O(max_steps)",
    fn: "run_react_agent",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter:
`import json

def run_react_agent(query: str, llm_fn, tools: dict, schemas: dict, max_steps: int = 5) -> dict:
    # Execute ReAct loop with JSON schema validation and max_steps guard.
    pass
`,
    solution:
`import json

def _check_type(val, expected: str) -> bool:
    if expected == "bool":
        return isinstance(val, bool)
    if expected == "int":
        return isinstance(val, int) and not isinstance(val, bool)
    if expected == "float":
        return isinstance(val, (int, float)) and not isinstance(val, bool)
    if expected == "str":
        return isinstance(val, str)
    if expected == "list":
        return isinstance(val, list)
    if expected == "dict":
        return isinstance(val, dict)
    return True

def _validate_args(args: dict, schema: dict):
    for req in schema.get("required", []):
        if req not in args:
            return f"Missing required field: {req}"
    for key, expected_type in schema.get("types", {}).items():
        if key in args and not _check_type(args[key], expected_type):
            return f"Invalid type for {key}: expected {expected_type}"
    return None

def run_react_agent(query: str, llm_fn, tools: dict, schemas: dict, max_steps: int = 5) -> dict:
    messages: list[dict] = [{"role": "user", "content": query}]
    for step in range(1, max_steps + 1):
        try:
            action = llm_fn(messages)
        except Exception:
            return {"status": "error", "answer": None, "steps": step}
        if not isinstance(action, dict):
            return {"status": "error", "answer": None, "steps": step}

        kind = action.get("type")
        if kind == "final":
            return {"status": "ok", "answer": action.get("content"), "steps": step}
        if kind != "tool_call":
            return {"status": "error", "answer": None, "steps": step}

        name = action.get("name")
        raw_args = action.get("arguments", {})
        if isinstance(raw_args, str):
            try:
                args = json.loads(raw_args)
            except Exception as exc:
                messages.append({"role": "observation", "name": name, "error": f"Invalid JSON: {exc}"})
                continue
        else:
            args = raw_args

        if not isinstance(args, dict):
            messages.append({"role": "observation", "name": name, "error": "Arguments must be a JSON object"})
            continue

        if name not in tools:
            messages.append({"role": "observation", "name": name, "error": f"Unknown tool: {name}"})
            continue

        err = _validate_args(args, schemas.get(name, {}))
        if err is not None:
            messages.append({"role": "observation", "name": name, "error": err})
            continue

        try:
            result = tools[name](**args)
            messages.append({"role": "observation", "name": name, "result": result})
        except Exception as exc:
            messages.append({"role": "observation", "name": name, "error": str(exc)})

    return {"status": "max_steps", "answer": None, "steps": max_steps}
`,
    explanation:
      "A reliable agent loop validates tool names, JSON payloads, and schema types before executing any tool, feeding structured error observations back into `messages` so the model can recover. The `max_steps` cap guarantees bounded latency and cost against infinite tool loops.",
    tests: [
      {
        name: "Direct final answer on step 1",
        inputDisplay: "llm returns final immediately",
        code:
`def llm(msgs):
    return {"type": "final", "content": "42"}
return run_react_agent("meaning?", llm, {}, {}, max_steps=5)`,
        expected: { status: "ok", answer: "42", steps: 1 }
      },
      {
        name: "Single tool call then final answer",
        inputDisplay: "add(a=3, b=4) -> 7 -> final",
        code:
`tools = {"add": lambda a, b: a + b}
schemas = {"add": {"required": ["a", "b"], "types": {"a": "int", "b": "int"}}}
def llm(msgs):
    if len(msgs) == 1:
        return {"type": "tool_call", "name": "add", "arguments": {"a": 3, "b": 4}}
    return {"type": "final", "content": f"sum={msgs[-1]['result']}"}
return run_react_agent("3+4", llm, tools, schemas, max_steps=5)`,
        expected: { status: "ok", answer: "sum=7", steps: 2 }
      },
      {
        name: "JSON string arguments parsed cleanly",
        inputDisplay: "arguments='{\"x\": 5}'",
        code:
`tools = {"sq": lambda x: x * x}
schemas = {"sq": {"required": ["x"], "types": {"x": "int"}}}
def llm(msgs):
    if len(msgs) == 1:
        return {"type": "tool_call", "name": "sq", "arguments": '{"x": 5}'}
    return {"type": "final", "content": msgs[-1]["result"]}
return run_react_agent("sq 5", llm, tools, schemas, max_steps=4)`,
        expected: { status: "ok", answer: 25, steps: 2 }
      },
      {
        name: "Self-correction after missing required field",
        inputDisplay: "step 1 omits b -> error obs -> step 2 fixes -> step 3 final",
        code:
`tools = {"add": lambda a, b: a + b}
schemas = {"add": {"required": ["a", "b"], "types": {"a": "int", "b": "int"}}}
def llm(msgs):
    if len(msgs) == 1:
        return {"type": "tool_call", "name": "add", "arguments": {"a": 10}}
    if "error" in msgs[-1]:
        return {"type": "tool_call", "name": "add", "arguments": {"a": 10, "b": 5}}
    return {"type": "final", "content": msgs[-1]["result"]}
return run_react_agent("10+5", llm, tools, schemas, max_steps=5)`,
        expected: { status: "ok", answer: 15, steps: 3 }
      },
      {
        name: "Rejects bool passed for int schema type",
        inputDisplay: "arguments={'x': True} for int schema -> error obs",
        code:
`tools = {"inc": lambda x: x + 1}
schemas = {"inc": {"required": ["x"], "types": {"x": "int"}}}
saw_err = False
def llm(msgs):
    nonlocal saw_err
    if len(msgs) == 1:
        return {"type": "tool_call", "name": "inc", "arguments": {"x": True}}
    if "error" in msgs[-1]:
        saw_err = True
        return {"type": "tool_call", "name": "inc", "arguments": {"x": 2}}
    return {"type": "final", "content": msgs[-1]["result"]}
res = run_react_agent("inc", llm, tools, schemas, max_steps=5)
return [saw_err, res]`,
        expected: [true, { status: "ok", answer: 3, steps: 3 }]
      },
      {
        name: "Unknown tool and tool exception handled as observations",
        inputDisplay: "step 1 unknown tool -> step 2 tool raises -> step 3 final",
        code:
`def boom(x):
    raise RuntimeError("db down")
tools = {"boom": boom}
schemas = {"boom": {"required": ["x"], "types": {"x": "str"}}}
def llm(msgs):
    if len(msgs) == 1:
        return {"type": "tool_call", "name": "nope", "arguments": {}}
    if len(msgs) == 2:
        return {"type": "tool_call", "name": "boom", "arguments": {"x": "hi"}}
    return {"type": "final", "content": "fallback:" + msgs[-1]["error"]}
return run_react_agent("q", llm, tools, schemas, max_steps=5)`,
        expected: { status: "ok", answer: "fallback:db down", steps: 3 }
      },
      {
        name: "Max-steps guard stops infinite tool loop",
        inputDisplay: "always calls tool, max_steps=3",
        code:
`tools = {"ping": lambda: "pong"}
schemas = {"ping": {"required": [], "types": {}}}
def llm(msgs):
    return {"type": "tool_call", "name": "ping", "arguments": {}}
return run_react_agent("loop", llm, tools, schemas, max_steps=3)`,
        expected: { status: "max_steps", answer: null, steps: 3 }
      },
      {
        name: "Invalid action type or LLM exception returns status=error",
        inputDisplay: "llm returns unknown action type",
        code:
`def llm_bad(msgs):
    return {"type": "weird"}
def llm_crash(msgs):
    raise RuntimeError("api down")
return [
    run_react_agent("q", llm_bad, {}, {}, max_steps=3),
    run_react_agent("q", llm_crash, {}, {}, max_steps=3),
]`,
        expected: [
          { status: "error", answer: null, steps: 1 },
          { status: "error", answer: null, steps: 1 }
        ]
      }
    ]
  },

  // =========================================================================
  // DAY 28: Code Design Capstone
  // =========================================================================
  {
    id: "drill-inverted-index",
    lc: null,
    lcSlug: null,
    day: 28,
    week: 4,
    category: "System Design",
    topic: "Code Design",
    diff: "Medium",
    title: "Drill: In-Memory Inverted Index (AND / OR / Phrase Search)",
    statement:
      "Implement an in-memory **positional inverted index** class `InvertedIndex`:\n\n- `add_document(self, doc_id: int, text: str) -> None`: Tokenizes `text` into lowercase alphanumeric words (`re.findall(r\"[a-z0-9]+\", text.lower())`) and indexes each token along with its 0-based positions in `doc_id`. Re-adding an existing `doc_id` replaces its previous tokens cleanly.\n- `remove_document(self, doc_id: int) -> None`: Removes `doc_id` from the index (no-op if absent).\n- `search_and(self, terms: list[str]) -> list[int]`: Returns sorted `doc_id`s containing **all** terms (case-insensitive). Returns `[]` if `terms` is empty.\n- `search_or(self, terms: list[str]) -> list[int]`: Returns sorted `doc_id`s containing **any** term (case-insensitive).\n- `search_phrase(self, phrase: str) -> list[int]`: Tokenizes `phrase` the same way and returns sorted `doc_id`s where the tokens appear **consecutively in order**.",
    hints: [
      "Store `self.index[token][doc_id] = [pos0, pos1, ...]` (or a `set` of positions for `O(1)` consecutive checks) plus `self.doc_tokens[doc_id] = set_of_tokens` for fast `remove_document`.",
      "For `search_phrase`, first intersect the posting sets of all phrase tokens (starting from the smallest posting list) to get candidate `doc_id`s.",
      "For each candidate `doc_id`, check whether there exists a starting position `p` in `positions[tokens[0]]` such that `p + offset` is in `positions[tokens[offset]]` for all offsets."
    ],
    complexity: "Time: O(|tokens|) add/remove, O(min posting) AND/phrase; Space: O(total tokens)",
    fn: "InvertedIndex",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter:
`from collections import defaultdict
import re

class InvertedIndex:
    def __init__(self) -> None:
        pass

    def add_document(self, doc_id: int, text: str) -> None:
        pass

    def remove_document(self, doc_id: int) -> None:
        pass

    def search_and(self, terms: list[str]) -> list[int]:
        pass

    def search_or(self, terms: list[str]) -> list[int]:
        pass

    def search_phrase(self, phrase: str) -> list[int]:
        pass
`,
    solution:
`from collections import defaultdict
import re

class InvertedIndex:
    def __init__(self) -> None:
        self.index: dict[str, dict[int, set[int]]] = defaultdict(dict)
        self.doc_terms: dict[int, set[str]] = {}

    @staticmethod
    def _tokenize(text: str) -> list[str]:
        return re.findall(r"[a-z0-9]+", text.lower())

    def add_document(self, doc_id: int, text: str) -> None:
        if doc_id in self.doc_terms:
            self.remove_document(doc_id)
        tokens = self._tokenize(text)
        terms: set[str] = set()
        for pos, tok in enumerate(tokens):
            terms.add(tok)
            if doc_id not in self.index[tok]:
                self.index[tok][doc_id] = set()
            self.index[tok][doc_id].add(pos)
        self.doc_terms[doc_id] = terms

    def remove_document(self, doc_id: int) -> None:
        terms = self.doc_terms.pop(doc_id, None)
        if not terms:
            return
        for tok in terms:
            postings = self.index.get(tok)
            if postings and doc_id in postings:
                del postings[doc_id]
                if not postings:
                    del self.index[tok]

    def search_and(self, terms: list[str]) -> list[int]:
        norm = [t.lower() for t in terms if t]
        if not norm:
            return []
        sets = [set(self.index.get(t, {}).keys()) for t in norm]
        sets.sort(key=len)
        res = sets[0]
        for s in sets[1:]:
            res &= s
            if not res:
                return []
        return sorted(res)

    def search_or(self, terms: list[str]) -> list[int]:
        res: set[int] = set()
        for t in terms:
            if t:
                res.update(self.index.get(t.lower(), {}).keys())
        return sorted(res)

    def search_phrase(self, phrase: str) -> list[int]:
        tokens = self._tokenize(phrase)
        if not tokens:
            return []
        candidates = self.search_and(tokens)
        if len(tokens) == 1:
            return candidates
        matched: list[int] = []
        for doc_id in candidates:
            start_positions = self.index[tokens[0]][doc_id]
            for p in start_positions:
                if all((p + offset) in self.index[tok][doc_id] for offset, tok in enumerate(tokens[1:], 1)):
                    matched.append(doc_id)
                    break
        return matched
`,
    explanation:
      "Storing per-document token position sets turns phrase matching into a fast candidate intersection followed by `O(1)` consecutive position checks. Tracking `doc_terms[doc_id]` ensures updates and deletions clean up stale postings without scanning the entire index.",
    tests: [
      {
        name: "Basic AND and OR queries",
        init: [],
        ops: [
          ["add_document", 1, "Vector search with embeddings"],
          ["add_document", 2, "BM25 keyword search engine"],
          ["add_document", 3, "Hybrid search combines vector and keyword"],
          ["search_and", ["vector", "search"]],
          ["search_or", ["bm25", "embeddings"]]
        ],
        expected: [null, null, null, [1, 3], [1, 2]]
      },
      {
        name: "Exact phrase match vs non-adjacent words",
        init: [],
        ops: [
          ["add_document", 1, "large language model"],
          ["add_document", 2, "model for a large new language"],
          ["search_phrase", "large language"],
          ["search_and", ["large", "language"]]
        ],
        expected: [null, null, [1], [1, 2]]
      },
      {
        name: "Case-insensitive and punctuation-stripped tokenization",
        init: [],
        ops: [
          ["add_document", 10, "Hello, World! AI-Agents 2026."],
          ["search_phrase", "hello world ai agents"],
          ["search_and", ["AI", "2026"]]
        ],
        expected: [null, [10], [10]]
      },
      {
        name: "Remove document clears all postings",
        init: [],
        ops: [
          ["add_document", 1, "deep learning"],
          ["add_document", 2, "deep learning systems"],
          ["remove_document", 1],
          ["search_or", ["deep"]],
          ["search_phrase", "deep learning"]
        ],
        expected: [null, null, null, [2], [2]]
      },
      {
        name: "Re-adding same doc_id replaces old text",
        init: [],
        ops: [
          ["add_document", 1, "old token alpha"],
          ["add_document", 1, "new token beta"],
          ["search_and", ["alpha"]],
          ["search_and", ["beta"]]
        ],
        expected: [null, null, [], [1]]
      },
      {
        name: "Repeated words in phrase",
        init: [],
        ops: [
          ["add_document", 1, "to be or not to be"],
          ["add_document", 2, "to or be"],
          ["search_phrase", "not to be"]
        ],
        expected: [null, null, [1]]
      },
      {
        name: "Empty queries return empty list",
        init: [],
        ops: [["add_document", 1, "hello"], ["search_and", []], ["search_or", []], ["search_phrase", ""]],
        expected: [null, [], [], []]
      },
      {
        name: "Single-word phrase and missing term",
        init: [],
        ops: [["add_document", 5, "rag pipeline"], ["search_phrase", "rag"], ["search_and", ["rag", "missing"]]],
        expected: [null, [5], []]
      }
    ]
  },

  {
    id: "drill-semantic-cache",
    lc: null,
    lcSlug: null,
    day: 28,
    week: 4,
    category: "System Design",
    topic: "Code Design",
    diff: "Medium",
    title: "Drill: Semantic Cache with Cosine Threshold & LRU Eviction",
    statement:
      "Implement a **Semantic Cache** class `SemanticCache` that caches LLM responses by embedding similarity and evicts least-recently-used entries when full:\n\n- `__init__(self, capacity: int, threshold: float = 0.85)`: Sets max entries `capacity` and minimum cosine similarity `threshold` for a cache hit.\n- `put(self, key: str, embedding: list[float], value) -> None`: Stores `(embedding, value)` under `key`, marks `key` as most-recently-used, and evicts the least-recently-used entry if `len > capacity`. (If `capacity <= 0`, do nothing.)\n- `get(self, query_embedding: list[float])`: Computes cosine similarity between `query_embedding` and every cached embedding. Finds the entry with the **highest** cosine similarity. If that similarity `>= threshold`, marks that entry as most-recently-used and returns its `value`; otherwise returns `None`. (Zero-norm vectors have cosine similarity `0.0`.)\n- `size(self) -> int`: Returns the current number of cached entries.",
    hints: [
      "Use `collections.OrderedDict` mapping `key -> (embedding, norm, value)` so precomputed norms make cosine similarity a single dot product.",
      "On a cache hit in `get`, call `self.cache.move_to_end(best_key)` to update recency.",
      "On `put`, if `key` already exists update it and `move_to_end(key)`; otherwise insert and if `len(self.cache) > self.capacity`, call `self.cache.popitem(last=False)`."
    ],
    complexity: "Time: O(d) put, O(C · d) get where C = capacity, d = embedding dim; Space: O(C · d)",
    fn: "SemanticCache",
    kind: "class",
    cmp: "exact",
    adapter: null,
    starter:
`from collections import OrderedDict
import math

class SemanticCache:
    def __init__(self, capacity: int, threshold: float = 0.85) -> None:
        pass

    def put(self, key: str, embedding: list[float], value) -> None:
        pass

    def get(self, query_embedding: list[float]):
        pass

    def size(self) -> int:
        pass
`,
    solution:
`from collections import OrderedDict
import math

class SemanticCache:
    def __init__(self, capacity: int, threshold: float = 0.85) -> None:
        self.capacity = capacity
        self.threshold = threshold
        self.cache: OrderedDict[str, tuple[list[float], float, object]] = OrderedDict()

    @staticmethod
    def _norm(v: list[float]) -> float:
        return math.sqrt(sum(x * x for x in v))

    def put(self, key: str, embedding: list[float], value) -> None:
        if self.capacity <= 0:
            return
        norm = self._norm(embedding)
        self.cache[key] = (list(embedding), norm, value)
        self.cache.move_to_end(key)
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)

    def get(self, query_embedding: list[float]):
        q_norm = self._norm(query_embedding)
        if q_norm == 0.0 or not self.cache:
            return None
        best_key = None
        best_sim = -2.0
        for key, (emb, norm, _) in self.cache.items():
            if norm == 0.0 or len(emb) != len(query_embedding):
                sim = 0.0
            else:
                dot = sum(a * b for a, b in zip(query_embedding, emb))
                sim = dot / (q_norm * norm)
            if sim > best_sim:
                best_sim = sim
                best_key = key
        if best_key is not None and best_sim >= self.threshold:
            self.cache.move_to_end(best_key)
            return self.cache[best_key][2]
        return None

    def size(self) -> int:
        return len(self.cache)
`,
    explanation:
      "Precomputing each stored vector's L2 norm avoids redundant square roots during queries. `OrderedDict` gives `O(1)` LRU promotion (`move_to_end`) and eviction (`popitem(last=False)`), mirroring how production semantic caches (e.g. RedisVL / GPTCache) pair vector matching with bounded memory.",
    tests: [
      {
        name: "Exact vector match hits",
        init: [3, 0.9],
        ops: [["put", "q1", [1.0, 0.0], "ans1"], ["get", [1.0, 0.0]], ["size"]],
        expected: [null, "ans1", 1]
      },
      {
        name: "Near-duplicate above threshold hits, orthogonal misses",
        init: [3, 0.9],
        ops: [["put", "q1", [1.0, 0.0], "ans1"], ["get", [0.98, 0.1]], ["get", [0.0, 1.0]]],
        expected: [null, "ans1", null]
      },
      {
        name: "Selects highest cosine similarity among multiple hits",
        init: [3, 0.8],
        ops: [["put", "a", [1.0, 0.2], "A"], ["put", "b", [1.0, 0.0], "B"], ["get", [1.0, 0.02]]],
        expected: [null, null, "B"]
      },
      {
        name: "LRU eviction after capacity exceeded",
        init: [2, 0.9],
        ops: [
          ["put", "k1", [1.0, 0.0], "v1"],
          ["put", "k2", [0.0, 1.0], "v2"],
          ["put", "k3", [-1.0, 0.0], "v3"],
          ["get", [1.0, 0.0]],
          ["get", [0.0, 1.0]],
          ["size"]
        ],
        expected: [null, null, null, null, "v2", 2]
      },
      {
        name: "Cache hit refreshes LRU recency",
        init: [2, 0.9],
        ops: [
          ["put", "k1", [1.0, 0.0], "v1"],
          ["put", "k2", [0.0, 1.0], "v2"],
          ["get", [1.0, 0.0]],
          ["put", "k3", [-1.0, 0.0], "v3"],
          ["get", [1.0, 0.0]],
          ["get", [0.0, 1.0]]
        ],
        expected: [null, null, "v1", null, "v1", null]
      },
      {
        name: "Scale invariance of cosine similarity",
        init: [2, 0.99],
        ops: [["put", "k", [2.0, 4.0], "scaled"], ["get", [10.0, 20.0]]],
        expected: [null, "scaled"]
      },
      {
        name: "Zero-norm query or empty cache returns None",
        init: [2, 0.5],
        ops: [["get", [1.0, 0.0]], ["put", "k", [1.0, 0.0], "v"], ["get", [0.0, 0.0]]],
        expected: [null, null, null]
      },
      {
        name: "Updating existing key overwrites value and does not increase size",
        init: [2, 0.9],
        ops: [["put", "k1", [1.0, 0.0], "old"], ["put", "k1", [1.0, 0.0], "new"], ["size"], ["get", [1.0, 0.0]]],
        expected: [null, null, 1, "new"]
      }
    ]
  },

  {
    id: "drill-dag-runner",
    lc: null,
    lcSlug: null,
    day: 28,
    week: 4,
    category: "System Design",
    topic: "Code Design",
    diff: "Hard",
    title: "Drill: Parallel Async DAG Runner with Cycle Detection",
    statement:
      "Implement an async DAG workflow executor:\n\n```python\nasync def run_dag(nodes: dict) -> dict\n```\n\nEach entry in `nodes` has the shape:\n```python\nnode_id: {\"deps\": list[str], \"fn\": async_callable}\n```\nwhere `fn(dep_results: dict)` is an async function receiving a dict `{dep_id: output_of_dep}` for its declared `deps` and returning this node's output.\n\n**Requirements:**\n1. Validate that every dependency exists in `nodes`; if not, raise `ValueError`.\n2. Detect any cycle (including self-loops) **before** running any node, raising `ValueError(\"Cycle detected\")`.\n3. Execute independent / ready nodes **concurrently** (do not wait for unrelated branches to finish before starting a node whose own dependencies are satisfied).\n4. Return a dict `{node_id: result}` for all nodes (for empty `nodes`, return `{}`).",
    hints: [
      "Run Kahn's topological sort first: count `in_degree` for each node and pop zero-in-degree nodes from a `deque`. If `visited < len(nodes)`, raise `ValueError('Cycle detected')`.",
      "Once validated as a DAG, create one `asyncio.Task` per node. Inside each node's wrapper coroutine, await all dependency tasks (`await asyncio.gather(*(tasks[d] for d in deps))`), build `dep_results`, and call `await fn(dep_results)`.",
      "Because every node only awaits its direct dependencies, independent branches automatically run with maximum parallelism."
    ],
    complexity: "Time: O(V + E) scheduling + critical-path runtime, Space: O(V + E)",
    fn: "run_dag",
    kind: "custom",
    cmp: "exact",
    adapter: null,
    starter:
`import asyncio
from collections import deque

async def run_dag(nodes: dict) -> dict:
    # Validate DAG (missing deps + cycles), run ready nodes concurrently, return {id: result}.
    pass
`,
    solution:
`import asyncio
from collections import deque

async def run_dag(nodes: dict) -> dict:
    if not nodes:
        return {}

    adj: dict[str, list[str]] = {nid: [] for nid in nodes}
    in_deg: dict[str, int] = {nid: 0 for nid in nodes}

    for nid, spec in nodes.items():
        for dep in spec.get("deps", []):
            if dep not in nodes:
                raise ValueError(f"Unknown dependency: {dep}")
            adj[dep].append(nid)
            in_deg[nid] += 1

    q = deque(nid for nid, deg in in_deg.items() if deg == 0)
    visited = 0
    while q:
        cur = q.popleft()
        visited += 1
        for nxt in adj[cur]:
            in_deg[nxt] -= 1
            if in_deg[nxt] == 0:
                q.append(nxt)

    if visited != len(nodes):
        raise ValueError("Cycle detected")

    tasks: dict[str, asyncio.Task] = {}

    async def run_node(nid: str):
        deps = nodes[nid].get("deps", [])
        if deps:
            vals = await asyncio.gather(*(tasks[d] for d in deps))
            dep_results = dict(zip(deps, vals))
        else:
            dep_results = {}
        return await nodes[nid]["fn"](dep_results)

    for nid in nodes:
        tasks[nid] = asyncio.create_task(run_node(nid))

    results = await asyncio.gather(*tasks.values())
    return dict(zip(tasks.keys(), results))
`,
    explanation:
      "Kahn's algorithm guarantees `O(V + E)` cycle detection before any side-effecting node runs. Spawning one `asyncio.Task` per node that awaits only its direct dependencies achieves optimal critical-path concurrency—far better than naive level-by-level barrier synchronization.",
    tests: [
      {
        name: "Empty DAG",
        inputDisplay: "nodes={}",
        code:
`return await run_dag({})`,
        expected: {}
      },
      {
        name: "Linear chain A -> B -> C",
        inputDisplay: "A(2) -> B(*3) -> C(+1)",
        code:
`async def a(d): return 2
async def b(d): return d["a"] * 3
async def c(d): return d["b"] + 1
return await run_dag({
    "a": {"deps": [], "fn": a},
    "b": {"deps": ["a"], "fn": b},
    "c": {"deps": ["b"], "fn": c},
})`,
        expected: { a: 2, b: 6, c: 7 }
      },
      {
        name: "Diamond DAG passes upstream outputs",
        inputDisplay: "root -> (left, right) -> join",
        code:
`async def root(d): return 10
async def left(d): return d["root"] + 5
async def right(d): return d["root"] * 2
async def join(d): return d["left"] + d["right"]
return await run_dag({
    "root": {"deps": [], "fn": root},
    "left": {"deps": ["root"], "fn": left},
    "right": {"deps": ["root"], "fn": right},
    "join": {"deps": ["left", "right"], "fn": join},
})`,
        expected: { root: 10, left: 15, right: 20, join: 35 }
      },
      {
        name: "Independent nodes run concurrently",
        inputDisplay: "3 independent tasks verify peak concurrency == 3",
        code:
`in_flight = 0
peak = 0
async def worker(d):
    nonlocal in_flight, peak
    in_flight += 1
    peak = max(peak, in_flight)
    await asyncio.sleep(0.01)
    in_flight -= 1
    return 1
res = await run_dag({
    "n1": {"deps": [], "fn": worker},
    "n2": {"deps": [], "fn": worker},
    "n3": {"deps": [], "fn": worker},
})
return [res, peak]`,
        expected: [{ n1: 1, n2: 1, n3: 1 }, 3]
      },
      {
        name: "Cycle detected (2-node loop) and no node executes",
        inputDisplay: "a <-> b",
        code:
`ran = []
async def f(d):
    ran.append(1)
    return 1
try:
    await run_dag({
        "a": {"deps": ["b"], "fn": f},
        "b": {"deps": ["a"], "fn": f},
    })
    return "no_error"
except ValueError:
    return ["cycle_caught", len(ran)]`,
        expected: ["cycle_caught", 0]
      },
      {
        name: "Self-loop cycle detected",
        inputDisplay: "a -> a",
        code:
`async def f(d): return 1
try:
    await run_dag({"a": {"deps": ["a"], "fn": f}})
    return "no_error"
except ValueError:
    return "self_cycle_caught"`,
        expected: "self_cycle_caught"
      },
      {
        name: "Missing dependency raises ValueError",
        inputDisplay: "a depends on missing ghost",
        code:
`async def f(d): return 1
try:
    await run_dag({"a": {"deps": ["ghost"], "fn": f}})
    return "no_error"
except ValueError:
    return "missing_dep_caught"`,
        expected: "missing_dep_caught"
      },
      {
        name: "Disconnected components with multi-level fan-in",
        inputDisplay: "(x -> y) and (p, q -> r)",
        code:
`async def mk(val):
    async def _fn(d):
        return val + sum(d.values())
    return _fn
return await run_dag({
    "x": {"deps": [], "fn": await mk(1)},
    "y": {"deps": ["x"], "fn": await mk(2)},
    "p": {"deps": [], "fn": await mk(10)},
    "q": {"deps": [], "fn": await mk(20)},
    "r": {"deps": ["p", "q"], "fn": await mk(5)},
})`,
        expected: { x: 1, y: 3, p: 10, q: 20, r: 35 }
      }
    ]
  }
]);
