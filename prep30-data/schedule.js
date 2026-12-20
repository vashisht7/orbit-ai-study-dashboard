/* 30-Day Senior AI Engineer & Forward-Deployed Engineer Coding Interview Checklist */
window.PREP30_SCHEDULE = {
  title: "30-Day AI Engineer Coding Checklist",
  subtitle: "63 high-frequency LeetCode problems in Python paired with practical AI/ML, system code-design, and SQL drills.",
  dailyTarget: "90 minutes/day (25–30 min cap per Medium before reviewing the pattern)",
  rules: [
    {
      title: "Idiomatic Python",
      detail: "Use collections.Counter, defaultdict, deque, heapq, and clean type hints."
    },
    {
      title: "Narrate before coding",
      detail: "Spend 3–5 minutes clarifying constraints, brute force, optimal complexity, and edge cases."
    },
    {
      title: "3-Day Misses Log",
      detail: "Any problem not solved cleanly in 25 minutes gets re-coded from memory 3 days later."
    }
  ],
  weeks: [
    { week: 1, title: "Week 1: Hash Maps, Two Pointers, Sliding Window & Stacks", days: [1, 2, 3, 4, 5, 6, 7] },
    { week: 2, title: "Week 2: Binary Search, Linked Lists, Caching & Trees", days: [8, 9, 10, 11, 12, 13, 14] },
    { week: 3, title: "Week 3: Heaps, Intervals, Graphs & DAGs (Highest ROI for AI / FDE)", days: [15, 16, 17, 18, 19, 20, 21] },
    { week: 4, title: "Week 4: Backtracking, Core DP, Code Design & Full Mocks", days: [22, 23, 24, 25, 26, 27, 28, 29, 30] }
  ],
  days: [
    { day: 1, week: 1, label: "Hash Maps & Frequency", note: "1 Two Sum (E); 49 Group Anagrams (M); 347 Top K Frequent Elements (M)", drill: null },
    { day: 2, week: 1, label: "Prefix/Suffix & Sets + Vector Search", note: "238 Product of Array Except Self (M); 128 Longest Consecutive Sequence (M)", drill: "NumPy: Cosine similarity & Top-K vector search" },
    { day: 3, week: 1, label: "Two Pointers", note: "125 Valid Palindrome (E); 15 3Sum (M); 11 Container With Most Water (M)", drill: null },
    { day: 4, week: 1, label: "Sliding Window Basics", note: "3 Longest Substring Without Repeating Characters (M); 424 Longest Repeating Character Replacement (M)", drill: null },
    { day: 5, week: 1, label: "Sliding Window Hard + RAG Chunking", note: "76 Minimum Window Substring (H); 567 Permutation in String (M)", drill: "RAG: Token-aware recursive text chunker with overlap" },
    { day: 6, week: 1, label: "Stacks & Monotonic Stack", note: "20 Valid Parentheses (E); 155 Min Stack (M); 739 Daily Temperatures (M)", drill: null },
    { day: 7, week: 1, label: "Week 1 Review + SQL Window Functions", note: "Redo missed Week 1 problems (timed)", drill: "SQL: 176 Second Highest Salary (M); 185 Dept Top Three Salaries (H)", isReview: true, reviewWeeks: [1] },

    { day: 8, week: 2, label: "Binary Search on Arrays & Answer Space", note: "33 Search in Rotated Sorted Array (M); 875 Koko Eating Bananas (M)", drill: null },
    { day: 9, week: 2, label: "Binary Search + Stable Softmax/CE", note: "981 Time Based Key-Value Store (M); 153 Find Min in Rotated Sorted Array (M)", drill: "PyTorch: Numerically stable Softmax & Cross-Entropy" },
    { day: 10, week: 2, label: "Linked Lists", note: "206 Reverse Linked List (E); 141 Linked List Cycle (E); 19 Remove Nth Node From End (M)", drill: null },
    { day: 11, week: 2, label: "Caching & K-Way Merge", note: "146 LRU Cache (M); 23 Merge k Sorted Lists (H)", drill: null },
    { day: 12, week: 2, label: "Trees/BST + Multi-Head Attention", note: "102 Binary Tree Level Order Traversal (M); 98 Validate BST (M); 235 LCA of a BST (M)", drill: "PyTorch: Scaled Dot-Product & Multi-Head Attention (causal mask)" },
    { day: 13, week: 2, label: "BST & Tree DP", note: "230 Kth Smallest Element in a BST (M); 124 Binary Tree Maximum Path Sum (H)", drill: null },
    { day: 14, week: 2, label: "Tries + Week 2 Review", note: "208 Implement Trie (M); 211 Design Add & Search Words Data Structure (M)", drill: "Redo missed Week 2 problems (timed)", isReview: true, reviewWeeks: [2] },

    { day: 15, week: 3, label: "Heaps & Streaming Median", note: "215 Kth Largest Element in an Array (M); 295 Find Median from Data Stream (H)", drill: null },
    { day: 16, week: 3, label: "Heap Scheduling + Hybrid RAG Search", note: "621 Task Scheduler (M); 973 K Closest Points to Origin (M)", drill: "RAG: Hybrid search (BM25 + dense vector + Reciprocal Rank Fusion)" },
    { day: 17, week: 3, label: "Intervals", note: "56 Merge Intervals (M); 57 Insert Interval (M); 435 Non-overlapping Intervals (M)", drill: null },
    { day: 18, week: 3, label: "Grid & Graph Traversal", note: "200 Number of Islands (M); 133 Clone Graph (M); 994 Rotting Oranges (M)", drill: null },
    { day: 19, week: 3, label: "Topological Sort + LoRA Linear", note: "207 Course Schedule (M); 210 Course Schedule II (M)", drill: "PyTorch: LoRA Linear layer (W + (B × A) × α/r)" },
    { day: 20, week: 3, label: "Shortest Paths (Dijkstra & BFS)", note: "743 Network Delay Time (M); 127 Word Ladder (H)", drill: null },
    { day: 21, week: 3, label: "Timed Mock + SQL Drills", note: "Timed mock: 2 unseen Graph / Heap Mediums in 45 min", drill: "SQL: 180 Consecutive Numbers (M); 184 Dept Highest Salary (M)", isMock: true, mockMinutes: 45, mockPools: [["lc-743-network-delay-time", "lc-210-course-schedule-ii", "lc-994-rotting-oranges", "lc-133-clone-graph"], ["lc-621-task-scheduler", "lc-973-k-closest-points", "lc-215-kth-largest"]] },

    { day: 22, week: 4, label: "Backtracking", note: "78 Subsets (M); 39 Combination Sum (M); 79 Word Search (M)", drill: null },
    { day: 23, week: 4, label: "1D Dynamic Programming", note: "198 House Robber (M); 322 Coin Change (M); 300 Longest Increasing Subsequence (M)", drill: null },
    { day: 24, week: 4, label: "DP + Async Concurrent LLM Client", note: "139 Word Break (M); 1143 Longest Common Subsequence (M)", drill: "Async Python: Concurrent LLM client with Semaphore + backoff" },
    { day: 25, week: 4, label: "2D Dynamic Programming", note: "62 Unique Paths (M); 72 Edit Distance (M)", drill: null },
    { day: 26, week: 4, label: "System Data Structures + Rate Limiter", note: "380 Insert Delete GetRandom O(1) (M); 297 Serialize & Deserialize Binary Tree (H)", drill: "Code Design: Token-Bucket / Sliding-Window Rate Limiter" },
    { day: 27, week: 4, label: "Advanced Design + ReAct Agent Loop", note: "460 LFU Cache (H); 355 Design Twitter (M)", drill: "Agent Coding: ReAct tool-calling loop with JSON schema & max-step guard" },
    { day: 28, week: 4, label: "Code Design Capstone", note: "In-memory Inverted Index, Semantic Cache & DAG Runner", drill: "Code Design: In-memory Inverted Index, Semantic Cache & DAG Runner" },
    { day: 29, week: 4, label: "Full Mock #1 (90 min)", note: "1 Graph/Heap Medium + 1 PyTorch/RAG build · Review edge cases & complexity", drill: "Full Mock #1", isMock: true, mockMinutes: 90, mockPools: [["lc-207-course-schedule", "lc-210-course-schedule-ii", "lc-743-network-delay-time", "lc-621-task-scheduler", "lc-994-rotting-oranges"], ["drill-mha-attention", "drill-hybrid-rag-rrf", "drill-lora-linear", "drill-rag-chunker"]] },
    { day: 30, week: 4, label: "Full Mock #2 (90 min) & Final Review", note: "1 Design/Sliding-Window Medium + 1 Async/Rate-Limiter build · Final review of top 5 Misses Log", drill: "Full Mock #2", isMock: true, mockMinutes: 90, mockPools: [["lc-146-lru-cache", "lc-380-insert-delete-getrandom", "lc-424-char-replacement", "lc-567-permutation-in-string", "lc-981-time-based-kv"], ["drill-async-llm-client", "drill-rate-limiter", "drill-react-agent-loop", "drill-dag-runner"]] }
  ]
};
