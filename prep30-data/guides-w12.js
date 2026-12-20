window.PREP30_GUIDES = Object.assign(window.PREP30_GUIDES || {}, {
  "lc-1-two-sum": {
    intuition: "Whenever a problem asks you to find a pair of elements that satisfy an equation (like a + b = target) in an unsorted array, think about flipping the search: instead of looking ahead for b, remember every a you have already seen. A hash map turns an O(n) scan for the needed complement (target - x) into an O(1) lookup, dropping the total runtime from quadratic to linear.",
    steps: [
      "Brute Force Baseline: Use two nested loops to test every pair (i, j) with i < j and check if nums[i] + nums[j] == target. This takes O(n^2) time and O(1) space.",
      "Key Insight: For any current number x at index i, the only partner that can complete the sum is complement = target - x. If you have stored previously visited values in a dictionary mapping value -> index, you can check for complement in O(1) average time.",
      "Optimal Algorithm: Iterate once through nums with index i and value x. Compute need = target - x; if need is already in the seen map, return [seen[need], i]. Otherwise, record seen[x] = i and continue. Time O(n), Space O(n).",
      "Edge Cases to Watch: Duplicate values whose sum equals target (e.g., [3, 3] with target = 6) — checking the map BEFORE inserting the current element ensures you never pair an index with itself. Also handle negative numbers and zero seamlessly."
    ],
    trace: "Input: nums = [2, 11, 7, 15], target = 9\nStart: seen = {}\n- i=0, x=2 -> need = 9 - 2 = 7. 7 in seen? No. Store seen = {2: 0}\n- i=1, x=11 -> need = 9 - 11 = -2. -2 in seen? No. Store seen = {2: 0, 11: 1}\n- i=2, x=7 -> need = 9 - 7 = 2. 2 in seen? YES (index 0)!\nReturn [0, 2] because nums[0] + nums[2] = 2 + 7 = 9.",
    youtube: [
      { title: "NeetCode: Two Sum (Whiteboard + Python)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+1+Two+Sum+python" },
      { title: "Visual Walkthrough: Hash Map Complement Pattern", url: "https://www.youtube.com/results?search_query=LeetCode+1+Two+Sum+python+explanation+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/1" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/two-sum/solutions/?languageTags=python3" }
    ]
  },

  "lc-49-group-anagrams": {
    intuition: "Grouping items by an equivalence relation ('is an anagram of') is a classic canonical-key hash map problem. Two strings are anagrams if and only if they have the exact same character multiset, so mapping every string to a canonical signature lets a hash map bucket all anagrams together automatically.",
    steps: [
      "Brute Force Baseline: Compare every pair of strings to check if they are anagrams and group matches together. With N strings of max length K, pairwise comparison takes O(N^2 * K) time.",
      "Key Insight: Instead of comparing strings to each other, map each string to an immutable canonical key. You can either sort the characters (O(K log K) per string) or build a 26-element character frequency tuple (O(K) per string) since inputs are lowercase English letters.",
      "Optimal Algorithm: Create a map groups: signature -> list of strings. For each word, build a length-26 array counting occurrences of 'a'..'z', convert it to an immutable tuple, and append the word to groups[tuple]. Return all values of the map. Time O(N * K), Space O(N * K).",
      "Edge Cases to Watch: Empty strings ([''] -> [['']]), single-character strings, duplicate identical strings (keep all copies in the same bucket), and ensuring your key is hashable (tuple in Python, not a mutable list)."
    ],
    trace: "Input: strs = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat']\nCanonical signature (abbreviated non-zero counts):\n- 'eat' -> key (a:1, e:1, t:1) -> groups[k1] = ['eat']\n- 'tea' -> key (a:1, e:1, t:1) -> groups[k1] = ['eat', 'tea']\n- 'tan' -> key (a:1, n:1, t:1) -> groups[k2] = ['tan']\n- 'ate' -> key (a:1, e:1, t:1) -> groups[k1] = ['eat', 'tea', 'ate']\n- 'nat' -> key (a:1, n:1, t:1) -> groups[k2] = ['tan', 'nat']\n- 'bat' -> key (a:1, b:1, t:1) -> groups[k3] = ['bat']\nResult: [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']].",
    youtube: [
      { title: "NeetCode: Group Anagrams (O(N*K) Counting Trick)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+49+Group+Anagrams+python" },
      { title: "Visual Walkthrough: Canonical Hash Keys for Strings", url: "https://www.youtube.com/results?search_query=LeetCode+49+Group+Anagrams+python+explanation" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/49" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/group-anagrams/solutions/?languageTags=python3" }
    ]
  },

  "lc-347-top-k-frequent": {
    intuition: "Asking for the 'Top K' by frequency immediately suggests counting frequencies first and then selecting the highest K counts. While a min-heap of size K gives O(n log k), notice that a frequency can never exceed n (the array length), which unlocks a bounded-range Bucket Sort in true O(n) time.",
    steps: [
      "Brute Force Baseline: Count frequencies in a hash map, then sort all unique numbers by descending frequency and slice the first k elements. This takes O(n log n) time and O(n) space.",
      "Key Insight: Frequencies are integers strictly in the range [1, n]. If you create an array of buckets indexed by frequency (bucket[f] holds all numbers appearing f times), you avoid comparison sorting altogether.",
      "Optimal Algorithm: Step 1: Count frequency of every element in O(n). Step 2: Create n + 1 empty buckets and place each (num, freq) into buckets[freq]. Step 3: Sweep buckets from index n down to 1, appending numbers to the result until you have collected k items. Time O(n), Space O(n). (Alternative: maintain a min-heap of size k in O(n log k).)",
      "Edge Cases to Watch: k equals the number of unique elements, all elements identical (single element with frequency n), negative numbers in nums (bucket indices are frequencies, not values, so negative values work fine)."
    ],
    trace: "Input: nums = [1, 1, 1, 2, 2, 3], k = 2 (n = 6)\n1. Frequency map: {1: 3, 2: 2, 3: 1}\n2. Buckets (index = freq 0..6):\n   freq 1: [3]\n   freq 2: [2]\n   freq 3: [1]\n   freq 4..6: []\n3. Scan backward from freq=6 to 1:\n   - freq 3 -> add 1 -> res = [1] (len 1 < 2)\n   - freq 2 -> add 2 -> res = [1, 2] (len 2 == k -> STOP)\nReturn [1, 2].",
    youtube: [
      { title: "NeetCode: Top K Frequent Elements (Bucket Sort O(n))", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+347+Top+K+Frequent+Elements+python" },
      { title: "Min-Heap vs Bucket Sort Comparison", url: "https://www.youtube.com/results?search_query=LeetCode+347+Top+K+Frequent+Elements+bucket+sort+heap" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/347" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/top-k-frequent-elements/solutions/?languageTags=python3" }
    ]
  },

  "lc-238-product-except-self": {
    intuition: "The constraint 'without using division' is the big clue: instead of dividing the total product by nums[i], decompose the product of all other elements into two independent halves — the product of everything strictly to the LEFT of i (prefix) times the product of everything strictly to the RIGHT of i (suffix).",
    steps: [
      "Brute Force Baseline: For each index i, loop over the entire array multiplying every element where j != i. This takes O(n^2) time and O(1) extra space.",
      "Key Insight: answer[i] = (nums[0] * ... * nums[i-1]) * (nums[i+1] * ... * nums[n-1]). Both the prefix products and suffix products can be accumulated in single linear passes without ever dividing.",
      "Optimal Algorithm: Initialize output array res of length n filled with 1s. Pass 1 (left-to-right): maintain a running prefix product; set res[i] = prefix, then update prefix *= nums[i]. Pass 2 (right-to-left): maintain a running suffix product; multiply res[i] *= suffix, then update suffix *= nums[i]. Time O(n), Extra Space O(1) (excluding output array).",
      "Edge Cases to Watch: One zero in the array (only the zero's position gets a non-zero product), two or more zeros (all outputs become 0), negative numbers, and minimum length n = 2. Prefix/suffix handles zeros naturally without any special-case division logic."
    ],
    trace: "Input: nums = [1, 2, 3, 4]\nInit: res = [1, 1, 1, 1]\nPass 1 (Left -> Right, prefix starts at 1):\n- i=0: res[0]=1,  prefix = 1*1 = 1\n- i=1: res[1]=1,  prefix = 1*2 = 2\n- i=2: res[2]=2,  prefix = 2*3 = 6\n- i=3: res[3]=6,  prefix = 6*4 = 24  -> res = [1, 1, 2, 6]\nPass 2 (Right -> Left, suffix starts at 1):\n- i=3: res[3]=6*1=6,   suffix = 1*4 = 4\n- i=2: res[2]=2*4=8,   suffix = 4*3 = 12\n- i=1: res[1]=1*12=12, suffix = 12*2 = 24\n- i=0: res[0]=1*24=24, suffix = 24*1 = 24\nFinal res = [24, 12, 8, 6].",
    youtube: [
      { title: "NeetCode: Product of Array Except Self (O(1) Space)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+238+Product+of+Array+Except+Self+python" },
      { title: "Visual Walkthrough: Prefix & Suffix Products", url: "https://www.youtube.com/results?search_query=LeetCode+238+Product+of+Array+Except+Self+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/238" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/product-of-array-except-self/solutions/?languageTags=python3" }
    ]
  },

  "lc-128-longest-consecutive": {
    intuition: "The O(n) time requirement rules out sorting (O(n log n)). To find consecutive runs in linear time, put all numbers in a Hash Set for O(1) membership checks, and ONLY begin counting a streak from a number that is the true START of a sequence — meaning (num - 1) is NOT in the set.",
    steps: [
      "Brute Force Baseline: Sort the array in O(n log n) and scan linearly while skipping duplicates to track the longest consecutive streak. Even simpler brute force: for every number, repeatedly check num+1, num+2... in the array in O(n^3) or O(n^2) with a set.",
      "Key Insight: If (num - 1) exists in the set, then num is in the middle of a sequence that will already be counted from its true starting element. Skipping non-starters guarantees each element in the set is visited at most twice overall.",
      "Optimal Algorithm: Insert all numbers into num_set. Iterate over num in num_set (not the original list, to avoid duplicate work): if (num - 1) is not in num_set, set length = 1 and increment while (num + length) is in num_set. Track the maximum length seen. Time O(n), Space O(n).",
      "Edge Cases to Watch: Empty array (return 0), duplicate values like [1, 2, 0, 1] (iterating over the deduplicated set prevents O(n^2) blowup on repeated starters), negative numbers, and single-element arrays."
    ],
    trace: "Input: nums = [100, 4, 200, 1, 3, 2]\nnum_set = {100, 4, 200, 1, 3, 2}, best = 0\n- num=100: 99 not in set -> starter! Check 101 (no) -> len=1, best=1\n- num=4:   3 in set -> skip\n- num=200: 199 not in set -> starter! Check 201 (no) -> len=1, best=1\n- num=1:   0 not in set -> starter! Check 2 (yes), 3 (yes), 4 (yes), 5 (no) -> len=4, best=4\n- num=3:   2 in set -> skip\n- num=2:   1 in set -> skip\nReturn 4 (sequence 1, 2, 3, 4).",
    youtube: [
      { title: "NeetCode: Longest Consecutive Sequence (Why It's O(n))", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+128+Longest+Consecutive+Sequence+python" },
      { title: "Visual Walkthrough: Sequence Start Detection", url: "https://www.youtube.com/results?search_query=LeetCode+128+Longest+Consecutive+Sequence+python+explanation" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/128" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/longest-consecutive-sequence/solutions/?languageTags=python3" }
    ]
  },

  "drill-cosine-topk": {
    intuition: "In vector search and RAG retrieval, embeddings point in semantic directions rather than representing raw magnitude. Cosine similarity isolates the angle between two vectors by dividing their dot product by the product of their L2 norms, and normalizing every document vector once turns batched similarity scoring into a single matrix-vector dot product.",
    steps: [
      "Brute Force Baseline: Loop over each document vector in pure Python, compute dot(q, d) and norms ||q|| and ||d|| separately, sort all N similarity scores in O(N log N), and slice the top k.",
      "Key Insight: cos(q, d) = (q . d) / (||q|| * ||d||). If you pre-normalize rows of the document matrix D and the query vector q by their L2 norms (guarding against zero-norm vectors with epsilon or masking), cosine similarity is just D_norm @ q_norm. For top-k, partial selection (argpartition or a size-k min-heap) avoids sorting all N documents.",
      "Optimal Algorithm: Compute L2 norms for query and each corpus vector; handle zero-norm vectors safely (return similarity 0.0 instead of NaN). Compute normalized dot products in vectorized form (or dot / (norm_q * norm_d)). Select the top-k indices sorted by descending score (using deterministic tie-breaking by index if needed). Time O(N*D + N log k), Space O(N).",
      "Edge Cases to Watch: Zero vector in query or corpus (avoid division by zero / NaN), k > N (clamp to N), k == 0 (return empty list), identical scores (tie-breaking order), and negative cosine values (opposite directions yield -1.0, not 0)."
    ],
    trace: "Query q = [1, 1] -> ||q|| = sqrt(2) ~= 1.414, q_hat = [0.707, 0.707]\nDocs:\n- d0 = [2, 2]   -> ||d0|| = 2.828, d0_hat = [0.707, 0.707] -> cos = 1.000\n- d1 = [1, 0]   -> ||d1|| = 1.000, d1_hat = [1.000, 0.000] -> cos = 0.707\n- d2 = [0, 0]   -> ||d2|| = 0.000 -> guarded -> cos = 0.000\n- d3 = [-1, -1] -> ||d3|| = 1.414, d3_hat = [-0.707, -0.707] -> cos = -1.000\nTop-2 (k=2): [(0, 1.000), (1, 0.707)].",
    youtube: [
      { title: "3Blue1Brown: Dot Products & Duality (Geometric Intuition)", url: "https://www.youtube.com/results?search_query=3Blue1Brown+dot+products+cosine+similarity" },
      { title: "StatQuest: Cosine Similarity Clearly Explained", url: "https://www.youtube.com/results?search_query=StatQuest+Cosine+Similarity+clearly+explained" }
    ],
    articles: [
      { title: "Pinecone: Hybrid Search & Vector Similarity Intro", url: "https://www.pinecone.io/learn/hybrid-search-intro/" },
      { title: "Pinecone: What is Similarity Search?", url: "https://www.pinecone.io/learn/what-is-similarity-search/" }
    ]
  },

  "lc-125-valid-palindrome": {
    intuition: "Checking symmetry from the outside in is the prototypical opposite-direction Two Pointers pattern. By skipping non-alphanumeric characters on the fly with left and right pointers, you verify whether the cleaned string is a palindrome in a single O(n) pass with O(1) extra memory.",
    steps: [
      "Brute Force Baseline: Filter out all non-alphanumeric characters, lowercase the remaining characters into a new string, reverse a copy of it, and compare for equality. This is O(n) time and O(n) extra space.",
      "Key Insight: You never need to allocate a filtered or reversed copy of the string. Two pointers starting at indices 0 and n-1 can advance past punctuation/spaces and compare lowercased characters directly in place.",
      "Optimal Algorithm: Set l = 0, r = len(s) - 1. While l < r: advance l while l < r and s[l] is not alphanumeric; decrement r while l < r and s[r] is not alphanumeric; compare lowercase(s[l]) vs lowercase(s[r]) — if different, return False; otherwise move both inward (l += 1, r -= 1). If the loop finishes, return True. Time O(n), Space O(1).",
      "Edge Cases to Watch: Strings with only punctuation/spaces (e.g., '.,' -> True), empty string, single character, digits mixed with letters ('0P' -> False because digits ARE alphanumeric!), and forgetting the `l < r` guard inside the inner skip loops."
    ],
    trace: "Input: s = 'A man, a plan, a canal: Panama'\n- l=0 ('A'), r=29 ('a'): 'a' == 'a' -> match! l=1, r=28\n- l=1 (' ') -> skip to l=2 ('m'); r=28 ('m'): 'm' == 'm' -> match! l=3, r=27\n- l=3 ('a'), r=27 ('a'): match! l=4, r=26\n- l=4 ('n'), r=26 ('n'): match! l=5, r=25\n- l=5 (',') -> skip ',' and ' ' to l=7 ('a'); r=25 ('a'): match!\n... pointers meet in the middle with zero mismatches -> Return True.",
    youtube: [
      { title: "NeetCode: Valid Palindrome (O(1) Space Two Pointers)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+125+Valid+Palindrome+python" },
      { title: "Visual Walkthrough: Two Pointers In-Place Filtering", url: "https://www.youtube.com/results?search_query=LeetCode+125+Valid+Palindrome+python+two+pointers" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/125" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/valid-palindrome/solutions/?languageTags=python3" }
    ]
  },

  "lc-15-3sum": {
    intuition: "Sorting the array unlocks two superpowers at once: (1) once you fix the first element a, finding b + c = -a becomes a sorted Two-Pointer sweep in O(n) instead of O(n^2), and (2) identical values sit right next to each other, making duplicate-triplet suppression trivial without needing a hash set of tuples.",
    steps: [
      "Brute Force Baseline: Three nested loops checking all triplets (i, j, k) with i < j < k for sum == 0, sorting each valid triplet and storing in a set to deduplicate. This takes O(n^3) time.",
      "Key Insight: Sort nums in O(n log n). Fixing nums[i] reduces the remaining problem to 2Sum II on the sorted subarray nums[i+1 .. n-1]. Because nums is sorted, if nums[i] > 0 you can break early (no three positive numbers sum to 0), and skipping consecutive equal values prevents duplicate triplets.",
      "Optimal Algorithm: Sort nums. For i from 0 to n-3: if nums[i] > 0 break; if i > 0 and nums[i] == nums[i-1] continue. Set l = i + 1, r = n - 1. While l < r: compute total = nums[i] + nums[l] + nums[r]. If total < 0, l += 1; if total > 0, r -= 1; if total == 0, record triplet, move l += 1 and r -= 1, and advance l while l < r and nums[l] == nums[l-1]. Time O(n^2), Space O(1) extra (excluding sort/output).",
      "Edge Cases to Watch: All zeros ([0, 0, 0, 0] -> must return [[0, 0, 0]] once), fewer than 3 elements, no valid triplets, and forgetting to deduplicate BOTH the outer index i AND the inner left pointer l after a match."
    ],
    trace: "Input: nums = [-1, 0, 1, 2, -1, -4]\nAfter sort: [-4, -1, -1, 0, 1, 2]\n- i=0 (-4): l=1 (-1), r=5 (2) -> sum=-3<0 -> l advances to 4; max sum=-4+1+2=-1<0 -> none\n- i=1 (-1): l=2 (-1), r=5 (2) -> sum=0! Record [-1,-1,2]. l->3, r->4\n            l=3 (0), r=4 (1)  -> sum=0! Record [-1,0,1]. l->4, r->3 (done)\n- i=2 (-1): nums[2] == nums[1] -> SKIP duplicate anchor!\n- i=3 (0):  l=4 (1), r=5 (2) -> sum=3>0 -> none\nResult: [[-1, -1, 2], [-1, 0, 1]].",
    youtube: [
      { title: "NeetCode: 3Sum (Sorting + Two Pointers + Dedup)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+15+3Sum+python" },
      { title: "Visual Walkthrough: How Duplicate Skipping Works in 3Sum", url: "https://www.youtube.com/results?search_query=LeetCode+15+3Sum+python+explanation+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/15" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/3sum/solutions/?languageTags=python3" }
    ]
  },

  "lc-11-container-water": {
    intuition: "The water area is width * min(height[l], height[r]). Starting with pointers at the widest possible ends maximizes width; from there, any inward move shrinks width, so the ONLY way to possibly find a larger area is to move the SHORTER wall inward in hopes of discovering a taller wall.",
    steps: [
      "Brute Force Baseline: Check every pair of lines (i, j) with i < j and track max((j - i) * min(height[i], height[j])). This takes O(n^2) time and O(1) space.",
      "Key Insight: Suppose height[l] <= height[r]. Keeping l fixed and moving r inward can NEVER beat the current area because width decreases AND the limiting height is still capped at <= height[l]. Thus we can safely discard l and eliminate all pairs involving l in O(1).",
      "Optimal Algorithm: Start with l = 0, r = n - 1, best = 0. While l < r: compute area = (r - l) * min(height[l], height[r]), update best = max(best, area). If height[l] < height[r], increment l; else decrement r. Time O(n), Space O(1).",
      "Edge Cases to Watch: Equal heights at both ends (moving either pointer is valid because neither wall can form a larger container with any interior line), zero-height bars, and arrays of length 2."
    ],
    trace: "Input: height = [1, 8, 6, 2, 5, 4, 8, 3, 7]\n- l=0 (h=1), r=8 (h=7): area = 8 * min(1,7) = 8,  best=8.  h[l]<h[r] -> l=1\n- l=1 (h=8), r=8 (h=7): area = 7 * min(8,7) = 49, best=49. h[r]<h[l] -> r=7\n- l=1 (h=8), r=7 (h=3): area = 6 * min(8,3) = 18, best=49. h[r]<h[l] -> r=6\n- l=1 (h=8), r=6 (h=8): area = 5 * min(8,8) = 40, best=49. equal -> r=5\n- ... remaining widths <= 4 with max height <= 8 give area <= 32\nReturn 49.",
    youtube: [
      { title: "NeetCode: Container With Most Water (Greedy Proof)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+11+Container+With+Most+Water+python" },
      { title: "Visual Walkthrough: Why Moving the Shorter Pointer Works", url: "https://www.youtube.com/results?search_query=LeetCode+11+Container+With+Most+Water+proof+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/11" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/container-with-most-water/solutions/?languageTags=python3" }
    ]
  },

  "lc-3-longest-substring": {
    intuition: "Asking for the 'longest contiguous substring' with a validity constraint (all unique characters) is the textbook signature of a variable-size Sliding Window. Expand the right boundary to explore new characters, and whenever a duplicate enters, shrink or jump the left boundary just past the previous occurrence.",
    steps: [
      "Brute Force Baseline: Enumerate all O(n^2) substrings (i, j) and check if each has all unique characters using a set, taking O(n^3) or O(n^2) time.",
      "Key Insight: If s[l..r-1] has no duplicates and s[r] is already inside the window at index prev, then no valid window can start at or before prev. Jumping l = max(l, prev + 1) restores uniqueness immediately without backtracking r.",
      "Optimal Algorithm: Maintain a dictionary last_seen mapping char -> most recent index, plus l = 0 and best = 0. For each (r, ch): if ch is in last_seen and last_seen[ch] >= l, set l = last_seen[ch] + 1. Update last_seen[ch] = r and best = max(best, r - l + 1). Time O(n), Space O(min(n, alphabet)).",
      "Edge Cases to Watch: Empty string (return 0), all identical characters ('bbbb' -> 1), stale indices in last_seen that lie to the LEFT of l (that's why `last_seen[ch] >= l` or `l = max(l, last_seen[ch] + 1)` is critical — never let l move backward!), and spaces/symbols/ASCII characters."
    ],
    trace: "Input: s = 'abba'\nStart: l=0, last_seen={}, best=0\n- r=0, ch='a': not in window -> last_seen={'a':0}, win='a' (len 1), best=1\n- r=1, ch='b': not in window -> last_seen={'a':0,'b':1}, win='ab' (len 2), best=2\n- r=2, ch='b': last_seen['b']=1 >= l(0) -> jump l = 1+1 = 2! last_seen['b']=2, win='b' (len 1), best=2\n- r=3, ch='a': last_seen['a']=0 < l(2) -> STALE, do NOT move l back! last_seen['a']=3, win='ba' (len 2), best=2\nReturn 2.",
    youtube: [
      { title: "NeetCode: Longest Substring Without Repeating Characters", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+3+Longest+Substring+Without+Repeating+Characters+python" },
      { title: "Visual Walkthrough: Sliding Window Pointer Jump", url: "https://www.youtube.com/results?search_query=LeetCode+3+Longest+Substring+Without+Repeating+Characters+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/3" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/solutions/?languageTags=python3" }
    ]
  },

  "lc-424-char-replacement": {
    intuition: "A window s[l..r] can be turned into all the same letter using at most k replacements if and only if the number of non-majority characters — `(window_len - max_freq_in_window)` — is <= k. Even better, you never need to shrink the window below the best length you have already found, which lets you maintain a monotonically non-decreasing `max_freq` in O(1) per step.",
    steps: [
      "Brute Force Baseline: For every substring, count character frequencies and check if length - max_freq <= k. This takes O(n^2) time.",
      "Key Insight: To maximize the window length, keep the most frequent character in the current window and replace all others. Condition for a valid window: `(r - l + 1) - max_freq <= k`. When invalid, shifting l right by 1 preserves the window size without needing to recompute the exact max frequency of the shrunk window (because a smaller max_freq can never yield a strictly larger valid window than what we already recorded).",
      "Optimal Algorithm: Track counts of uppercase letters in the current window, `l = 0`, `max_freq = 0`, `best = 0`. For each r: increment count[s[r]], update `max_freq = max(max_freq, count[s[r]])`. While `(r - l + 1) - max_freq > k`, decrement count[s[l]] and increment l. Update `best = max(best, r - l + 1)`. Time O(n), Space O(26) = O(1).",
      "Edge Cases to Watch: k = 0 (reduces to longest contiguous run of identical characters), k >= len(s) (entire string is valid), and single-character strings."
    ],
    trace: "Input: s = 'AABABBA', k = 1\nStart: l=0, counts={}, max_freq=0, best=0\n- r=0 ('A'): counts={A:1}, max_freq=1, len=1, need=0<=1 -> best=1\n- r=1 ('A'): counts={A:2}, max_freq=2, len=2, need=0<=1 -> best=2\n- r=2 ('B'): counts={A:2,B:1}, max_freq=2, len=3, need=1<=1 -> best=3 ('AAB')\n- r=3 ('A'): counts={A:3,B:1}, max_freq=3, len=4, need=1<=1 -> best=4 ('AABA')\n- r=4 ('B'): counts={A:3,B:2}, max_freq=3, len=5, need=2>1 -> shrink l=0 ('A'): counts={A:2,B:2}, l=1, len=4 -> best=4\n- r=5 ('B'): counts={A:2,B:3}, max_freq=3, len=5, need=2>1 -> shrink l=1 ('A'): counts={A:1,B:3}, l=2, len=4 -> best=4\n- r=6 ('A'): counts={A:2,B:3}, max_freq=3, len=5, need=2>1 -> shrink l=2 ('B'): counts={A:2,B:2}, l=3, len=4 -> best=4\nReturn 4.",
    youtube: [
      { title: "NeetCode: Longest Repeating Character Replacement", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+424+Longest+Repeating+Character+Replacement+python" },
      { title: "Why max_freq Never Needs to Decrease (Intuition)", url: "https://www.youtube.com/results?search_query=LeetCode+424+why+max+frequency+does+not+decrease" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/424" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/longest-repeating-character-replacement/solutions/?languageTags=python3" }
    ]
  },

  "lc-76-min-window-substring": {
    intuition: "Finding the SHORTEST substring that contains all required characters (including duplicates) is the classic expand-until-valid, shrink-while-valid Sliding Window pattern. To avoid comparing two frequency maps at every step, track a single integer `formed` counting how many distinct required characters have met their target count.",
    steps: [
      "Brute Force Baseline: Check every substring s[i..j] against the frequency map of t, taking O(n^2 * |t|) time.",
      "Key Insight: Let `need` be the frequency map of t, and `required = len(need)` be the number of unique characters whose required count must be satisfied. Maintain `window` counts and `formed` (how many unique chars currently have `window[c] >= need[c]`). Once `formed == required`, the window is valid — greedily shrink from the left to tighten it until `formed < required`.",
      "Optimal Algorithm: Expand r one character at a time: add s[r] to `window`; if s[r] is in `need` and `window[s[r]] == need[s[r]]`, increment `formed`. While `formed == required`: update best (min length, start, end); remove s[l] from `window`; if s[l] is in `need` and `window[s[l]] < need[s[l]]`, decrement `formed`; increment l. Return the best slice (or '' if never valid). Time O(|s| + |t|), Space O(|s| + |t|).",
      "Edge Cases to Watch: Duplicate letters in t (e.g., t='AA' requires count 2, so check exact equality `==` when incrementing `formed`, not `>=`), t longer than s (return ''), no valid window exists, and case sensitivity ('A' != 'a')."
    ],
    trace: "Input: s = 'ADOBECODEBANC', t = 'ABC'\nneed = {A:1, B:1, C:1}, required = 3\n- Expand r=0..5 ('ADOBEC'): window has A:1,B:1,C:1 -> formed=3! Best='ADOBEC' (len 6).\n- Shrink l=0 ('A'): A drops to 0 -> formed=2 (stop shrinking), l=1.\n- Expand r=6..10 ('DOBECODEBA'): at r=10 ('A'), A=1 -> formed=3!\n- Shrink l=1..5 ('D','O','B','E','C'):\n  - l=1..4 drop D,O,B(still B:1!),E -> still formed=3! At l=5 ('CODEBA', len 6), then drop 'C' -> formed=2, l=6.\n- Expand r=11..12 ('ODEBANC'): at r=12 ('C'), C=1 -> formed=3!\n- Shrink l=6..9 ('O','D','E','B'):\n  - At l=9 ('BANC', len 4) -> NEW BEST = 'BANC'!\n  - Drop 'B' -> formed=2, l=10. End of string.\nReturn 'BANC'.",
    youtube: [
      { title: "NeetCode: Minimum Window Substring (Have vs Need)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+76+Minimum+Window+Substring+python" },
      { title: "Visual Walkthrough: Sliding Window Formed Counter", url: "https://www.youtube.com/results?search_query=LeetCode+76+Minimum+Window+Substring+python+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/76" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/minimum-window-substring/solutions/?languageTags=python3" }
    ]
  },

  "lc-567-permutation-in-string": {
    intuition: "A permutation of s1 inside s2 is simply a contiguous substring of EXACT fixed length len(s1) whose 26-letter frequency vector matches s1's frequency vector. Because the window size is fixed, you slide it one character at a time — adding one character on the right and removing one on the left — and maintain a `matches` counter out of 26 for O(1) per-step checks.",
    steps: [
      "Brute Force Baseline: Sort s1, then for every length-|s1| substring of s2, sort it and compare. This takes O(|s2| * |s1| log |s1|) time.",
      "Key Insight: Maintain two length-26 frequency arrays `c1` (for s1) and `c2` (for the current window of size |s1| in s2), plus `matches` = number of letters 'a'..'z' where `c1[i] == c2[i]`. When `matches == 26`, the current window is an exact permutation of s1.",
      "Optimal Algorithm: If len(s1) > len(s2), return False. Populate `c1` and the initial window `c2` from s2[0..len(s1)-1], and count initial `matches` across 0..25. Slide r from len(s1) to len(s2)-1: update `c2` for the incoming right char (adjusting `matches` if it just became equal or just stopped being equal), and do the same for the outgoing left char at l = r - len(s1). If `matches == 26` at any step, return True. Time O(|s1| + |s2|), Space O(1).",
      "Edge Cases to Watch: len(s1) > len(s2) (immediately False), exact match at index 0 (check `matches == 26` before sliding), exact match at the very last window (check after the loop finishes), and repeated characters in s1."
    ],
    trace: "Input: s1 = 'ab', s2 = 'eidbaooo' (window size = 2)\nc1 = {a:1, b:1}\n- Init window s2[0..1] = 'ei': c2={e:1,i:1}, matches=22 (a,b,e,i differ)\n- Slide to 'id' (+d, -e): matches=22\n- Slide to 'db' (+b, -i): b now matches (23), d differs (22), i matches (23), e gone -> matches=24 (a,d differ)\n- Slide to 'ba' (+a, -d): a matches (+1 -> 25), d drops to 0 and matches (+1 -> 26)!\nmatches == 26 -> Return True.",
    youtube: [
      { title: "NeetCode: Permutation in String (O(n) 26-Match Trick)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+567+Permutation+in+String+python" },
      { title: "Visual Walkthrough: Fixed-Size Sliding Window", url: "https://www.youtube.com/results?search_query=LeetCode+567+Permutation+in+String+python+explanation" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/567" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/permutation-in-string/solutions/?languageTags=python3" }
    ]
  },

  "drill-rag-chunker": {
    intuition: "Naive fixed-character splitting slices sentences and words in half, destroying semantic context for embeddings. A recursive token-aware chunker tries coarse natural boundaries first (paragraphs -> newlines -> sentences -> words -> characters) to keep coherent ideas intact, then packs small pieces up to `chunk_size` while carrying over `chunk_overlap` trailing tokens so facts straddling a boundary remain retrievable.",
    steps: [
      "Brute Force Baseline: Slice the raw text every `chunk_size` characters with a fixed stride `chunk_size - overlap`. This is fast but frequently breaks words, code blocks, and sentence meaning mid-thought.",
      "Key Insight: Separate the problem into two clean phases: (1) Recursive splitting — if a segment exceeds `chunk_size` tokens, split it by the highest-priority separator present in the text (`\\n\\n`, `\\n`, `. `, ` `, `''`) and recurse on any oversized pieces; (2) Packing with overlap — greedily merge adjacent atomic segments into a chunk until adding the next would exceed `chunk_size`, then seed the next chunk with the trailing segments totaling <= `chunk_overlap` tokens.",
      "Optimal Algorithm: Validate `chunk_overlap < chunk_size` (to guarantee forward progress and prevent infinite loops). Define a token-length helper (e.g., whitespace/regex tokens or tiktoken). Recursively split text down the separator hierarchy until every piece is <= `chunk_size` tokens. Merge pieces into chunks respecting `chunk_size`, carrying over a sliding tail of <= `chunk_overlap` tokens into each subsequent chunk. Time O(N), Space O(N).",
      "Edge Cases to Watch: Empty or whitespace-only input (return []), `chunk_overlap >= chunk_size` (raise ValueError), a single giant unbroken token longer than `chunk_size` (must fall back to hard slicing so recursion terminates), and avoiding duplicate trailing chunks when the final overlap tail has no new tokens."
    ],
    trace: "Input: 3 paragraphs with token lengths [60, 50, 70], chunk_size=100, chunk_overlap=25\n1. All paragraphs <= 100 tokens -> no further splitting needed.\n2. Packing:\n   - Chunk 1: [P1(60)] -> add P2(50)? 60+50=110 > 100 -> emit Chunk 1 = P1 (60 tok).\n   - Carry overlap from tail of Chunk 1: take last <=25 tokens of P1 (say 25 tok).\n   - Chunk 2: [tail_P1(25) + P2(50)] = 75 tok. Add P3(70)? 75+70=145 > 100 -> emit Chunk 2 (75 tok).\n   - Carry overlap from tail of Chunk 2: last <=25 tokens of P2.\n   - Chunk 3: [tail_P2(25) + P3(70)] = 95 tok <= 100 -> emit Chunk 3 (95 tok).\nEvery chunk <= 100 tokens, natural boundaries preserved, context bridged across splits.",
    youtube: [
      { title: "Greg Kamradt: The 5 Levels of Text Splitting for RAG", url: "https://www.youtube.com/results?search_query=Greg+Kamradt+5+levels+of+text+splitting+RAG" },
      { title: "RAG Chunking Strategies Explained (Overlap & Recursive Splitting)", url: "https://www.youtube.com/results?search_query=RAG+chunking+strategies+recursive+character+text+splitter+overlap" }
    ],
    articles: [
      { title: "Pinecone: Chunking Strategies for LLM Applications", url: "https://www.pinecone.io/learn/chunking-strategies/" },
      { title: "LangChain Docs: Text Splitters Concepts", url: "https://python.langchain.com/docs/concepts/text_splitters/" }
    ]
  },

  "lc-20-valid-parentheses": {
    intuition: "Nested structures follow a Last-In, First-Out (LIFO) rule: the most recently opened bracket must be the very first one closed. That LIFO property is the defining signature of a Stack.",
    steps: [
      "Brute Force Baseline: Repeatedly scan the string and remove adjacent matching pairs ('()', '[]', '{}') until no more pairs can be removed; return True if empty. This takes O(n^2) time.",
      "Key Insight: Store a lookup map from each closing bracket to its required opening bracket: `{')': '(', ']': '[', '}': '{'}`. Every opening bracket is pushed onto a stack; every closing bracket must match the current top of the stack.",
      "Optimal Algorithm: Initialize an empty stack. For each char c in s: if c is a closing bracket, check that the stack is non-empty AND stack.pop() == match[c] (otherwise return False). If c is an opening bracket, push it onto the stack. At the end, return `len(stack) == 0`. Time O(n), Space O(n).",
      "Edge Cases to Watch: Odd-length strings (can immediately return False), closing bracket when stack is empty (e.g., ']' or '()]'), leftover unclosed opening brackets at the end (e.g., '(((' — don't forget to check stack is empty!), and mismatched interleaved brackets ('([)]')."
    ],
    trace: "Input: s = '({[]})'\n- '(' -> push -> stack: ['(']\n- '{' -> push -> stack: ['(', '{']\n- '[' -> push -> stack: ['(', '{', '[']\n- ']' -> pop '[' matches ']' -> stack: ['(', '{']\n- '}' -> pop '{' matches '}' -> stack: ['(']\n- ')' -> pop '(' matches ')' -> stack: []\nEnd of string: stack is empty -> Return True.",
    youtube: [
      { title: "NeetCode: Valid Parentheses (Stack Pattern)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+20+Valid+Parentheses+python" },
      { title: "Visual Walkthrough: Stack LIFO Bracket Matching", url: "https://www.youtube.com/results?search_query=LeetCode+20+Valid+Parentheses+python+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/20" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/valid-parentheses/solutions/?languageTags=python3" }
    ]
  },

  "lc-155-min-stack": {
    intuition: "A standard stack gives O(1) push, pop, and top, but loses track of the minimum when the current minimum is popped. Because stack states are strictly nested prefixes, you can snapshot the 'minimum so far' alongside every pushed element so popping automatically restores the previous minimum in O(1).",
    steps: [
      "Brute Force Baseline: Use a single list for the stack and compute `min(stack)` on every `getMin()` call, taking O(n) time per `getMin`.",
      "Key Insight: The minimum of a stack of size k depends only on the new element and the minimum of the stack of size k-1. Storing a parallel `min_stack` (or `(val, current_min)` tuples on one stack) makes every operation O(1) without ever rescanning.",
      "Optimal Algorithm: Maintain `stack` and `min_stack`. On `push(val)`: append `val` to `stack`, and append `min(val, min_stack[-1])` (or `val` if empty) to `min_stack`. On `pop()`: pop from both stacks. On `top()`: return `stack[-1]`. On `getMin()`: return `min_stack[-1]`. Time O(1) for all ops, Space O(n).",
      "Edge Cases to Watch: Duplicate minimum values (e.g., push 0, push 1, push 0, pop — if you optimize `min_stack` to only push when `val <= min_stack[-1]`, be sure to use `<=`, NOT `<`, so popping one 0 doesn't lose the second 0!), negative numbers, and popping down to empty then pushing again."
    ],
    trace: "Operations: push(-2), push(0), push(-3), getMin(), pop(), top(), getMin()\n- push(-2): stack=[-2],       min_stack=[-2]\n- push(0):  stack=[-2, 0],    min_stack=[-2, -2]\n- push(-3): stack=[-2, 0,-3], min_stack=[-2, -2, -3]\n- getMin(): returns min_stack[-1] = -3\n- pop():    stack=[-2, 0],    min_stack=[-2, -2]\n- top():    returns stack[-1] = 0\n- getMin(): returns min_stack[-1] = -2.",
    youtube: [
      { title: "NeetCode: Min Stack (O(1) All Operations)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+155+Min+Stack+python" },
      { title: "Visual Walkthrough: Auxiliary Min Stack Design", url: "https://www.youtube.com/results?search_query=LeetCode+155+Min+Stack+python+explanation" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/155" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/min-stack/solutions/?languageTags=python3" }
    ]
  },

  "lc-739-daily-temperatures": {
    intuition: "Whenever a problem asks for the 'next greater element' (or distance to the next warmer day) for every index in an array, think Monotonic Stack. Keep a stack of indices whose warmer day has NOT been found yet — their temperatures are strictly non-increasing, and the moment a warmer day arrives, it resolves every cooler waiting day on top of the stack in one sweep.",
    steps: [
      "Brute Force Baseline: For each day i, scan forward j = i+1 .. n-1 until temperatures[j] > temperatures[i]. In a monotonically decreasing array, this takes O(n^2) time.",
      "Key Insight: Days waiting for a warmer temperature form a monotonically decreasing stack of indices. When today's temperature `t` is greater than `temperatures[stack[-1]]`, today is guaranteed to be the FIRST warmer day for `stack[-1]`, so its answer is simply `i - prev_idx`.",
      "Optimal Algorithm: Initialize `ans = [0] * n` and an empty `stack` (storing indices). For each day `i, temp`: while `stack` is non-empty and `temp > temperatures[stack[-1]]`, pop `prev = stack.pop()` and set `ans[prev] = i - prev`. Then push `i` onto `stack`. Any indices remaining at the end already have `0` in `ans`. Time O(n) (each index pushed & popped at most once), Space O(n).",
      "Edge Cases to Watch: Strictly equal temperatures (e.g., [70, 70, 71] — use strict `>`, NOT `>=`, because equal temperature is not warmer), strictly decreasing array (all 0s), and single-element array ([30] -> [0])."
    ],
    trace: "Input: temps = [73, 74, 75, 71, 69, 72, 76, 73]\nans = [0,0,0,0,0,0,0,0], stack = [] (indices)\n- i=0 (73): push 0 -> stack=[0]\n- i=1 (74): 74>73 -> pop 0, ans[0]=1-0=1. Push 1 -> stack=[1]\n- i=2 (75): 75>74 -> pop 1, ans[1]=2-1=1. Push 2 -> stack=[2]\n- i=3 (71): 71<=75 -> push 3 -> stack=[2,3]\n- i=4 (69): 69<=71 -> push 4 -> stack=[2,3,4]\n- i=5 (72): 72>69 -> pop 4, ans[4]=1; 72>71 -> pop 3, ans[3]=2; 72<=75 stop. Push 5 -> stack=[2,5]\n- i=6 (76): 76>72 -> pop 5, ans[5]=1; 76>75 -> pop 2, ans[2]=4. Push 6 -> stack=[6]\n- i=7 (73): 73<=76 -> push 7 -> stack=[6,7]\nFinal ans = [1, 1, 4, 2, 1, 1, 0, 0].",
    youtube: [
      { title: "NeetCode: Daily Temperatures (Monotonic Stack)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+739+Daily+Temperatures+python" },
      { title: "Visual Walkthrough: Monotonic Stack Pattern Explained", url: "https://www.youtube.com/results?search_query=LeetCode+739+Daily+Temperatures+monotonic+stack+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/739" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/daily-temperatures/solutions/?languageTags=python3" }
    ]
  },

  "lc-176-second-highest-salary": {
    intuition: "Finding the Nth distinct highest value in SQL has two classic traps: duplicate values (ties must share a rank, so use DISTINCT or DENSE_RANK) and missing rows (when fewer than 2 distinct salaries exist, SQL must return a single row with NULL rather than an empty result set).",
    steps: [
      "Brute Force Baseline: Order salaries descending with `LIMIT 1 OFFSET 1` directly on Employee. This fails on two edge cases: duplicate top salaries (returns the top salary again) and a 1-row table (returns 0 rows instead of NULL).",
      "Key Insight: Deduplicate first (with `DISTINCT` or `DENSE_RANK() OVER (ORDER BY salary DESC)`), then wrap the query in a scalar subquery `SELECT ( ... ) AS SecondHighestSalary` — or use `MAX(salary)` where `salary < (SELECT MAX(salary) FROM Employee)` — because scalar subqueries and `MAX()` over an empty set automatically produce NULL.",
      "Optimal Algorithm: Approach A (Window Function): CTE assigning `DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk`, then `SELECT MAX(salary) AS SecondHighestSalary FROM cte WHERE rnk = 2` (or scalar subquery). Approach B (Clean Subquery): `SELECT MAX(salary) AS SecondHighestSalary FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee)`. Both handle ties and missing 2nd salaries cleanly.",
      "Edge Cases to Watch: Table with only 1 employee (must return NULL, not empty set), all employees having the exact same salary (e.g., [100, 100] -> must return NULL), and exact output column alias `SecondHighestSalary`."
    ],
    trace: "Case 1: salaries = [100, 200, 200, 300]\n- Distinct descending: 300 (dense_rank 1), 200 (dense_rank 2), 100 (dense_rank 3)\n- Filter rnk = 2 -> MAX(salary) = 200 -> returns 1 row: {SecondHighestSalary: 200}.\nCase 2: salaries = [100, 100]\n- Distinct descending: 100 (dense_rank 1)\n- Filter rnk = 2 -> empty set -> MAX(empty) = NULL -> returns 1 row: {SecondHighestSalary: NULL}.",
    youtube: [
      { title: "Ankit Bansal / TechTFQ: Nth Highest Salary in SQL", url: "https://www.youtube.com/results?search_query=TechTFQ+Ankit+Bansal+LeetCode+176+Second+Highest+Salary+SQL" },
      { title: "Alex The Analyst: SQL Subqueries & Window Functions", url: "https://www.youtube.com/results?search_query=Alex+The+Analyst+SQL+window+functions+DENSE_RANK" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/176" },
      { title: "LeetCode Community MySQL Solutions (Free)", url: "https://leetcode.com/problems/second-highest-salary/solutions/?languageTags=mysql" },
      { title: "Mode SQL Tutorial: Window Functions", url: "https://mode.com/sql-tutorial/sql-window-functions/" },
      { title: "SQLite Official Docs: Window Functions", url: "https://www.sqlite.org/windowfunctions.html" }
    ]
  },

  "lc-185-dept-top-three-salaries": {
    intuition: "'Top K unique values per group' is the quintessential SQL Window Function pattern. Partitioning by `departmentId` and ranking with `DENSE_RANK()` (NOT `ROW_NUMBER()` or `RANK()`) ensures ties in salary share the same rank and the next distinct salary still gets rank + 1.",
    steps: [
      "Brute Force Baseline: Use a correlated subquery counting how many distinct salaries in the same department are strictly greater than the current employee's salary, keeping rows where that count < 3. This works in legacy SQL but runs in O(N^2) without good indexing.",
      "Key Insight: Understand the difference between ranking functions on [90k, 85k, 85k, 70k]: `ROW_NUMBER()` gives [1, 2, 3, 4] (drops 70k!), `RANK()` gives [1, 2, 2, 4] (skips 3 and drops 70k!), whereas `DENSE_RANK()` gives [1, 2, 2, 3] (keeps all three unique top salaries).",
      "Optimal Algorithm: Write a CTE that selects employee name, salary, departmentId, and `DENSE_RANK() OVER (PARTITION BY departmentId ORDER BY salary DESC) AS rnk` from Employee. In the outer query, INNER JOIN the CTE with Department on `departmentId = Department.id`, filter `WHERE rnk <= 3`, and select `Department.name AS Department, Employee.name AS Employee, salary AS Salary`.",
      "Edge Cases to Watch: Departments with fewer than 3 employees (all are included), multiple employees tied for 1st, 2nd, or 3rd highest salary (all tied employees must appear in the output), and exact column aliases (`Department`, `Employee`, `Salary`)."
    ],
    trace: "IT Department salaries: Max(90k), Joe(85k), Randy(85k), Will(70k), Janet(69k)\nDENSE_RANK() OVER (PARTITION BY dept ORDER BY salary DESC):\n- Max   90k -> rnk 1 (KEEP)\n- Joe   85k -> rnk 2 (KEEP)\n- Randy 85k -> rnk 2 (KEEP)\n- Will  70k -> rnk 3 (KEEP)\n- Janet 69k -> rnk 4 (DROP)\nOutput for IT: Max, Joe, Randy, Will.",
    youtube: [
      { title: "TechTFQ: SQL Window Functions (RANK vs DENSE_RANK vs ROW_NUMBER)", url: "https://www.youtube.com/results?search_query=TechTFQ+SQL+window+functions+RANK+DENSE_RANK+ROW_NUMBER" },
      { title: "Ankit Bansal: Department Top Three Salaries (LeetCode 185)", url: "https://www.youtube.com/results?search_query=LeetCode+185+Department+Top+Three+Salaries+SQL+DENSE_RANK" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/185" },
      { title: "LeetCode Community MySQL Solutions (Free)", url: "https://leetcode.com/problems/department-top-three-salaries/solutions/?languageTags=mysql" },
      { title: "Mode SQL Tutorial: Window Functions", url: "https://mode.com/sql-tutorial/sql-window-functions/" },
      { title: "SQLite Official Docs: Window Functions", url: "https://www.sqlite.org/windowfunctions.html" }
    ]
  },

  "lc-33-search-rotated": {
    intuition: "A rotated sorted array consists of two sorted segments glued together. Whenever you cut it at `mid`, AT LEAST ONE of the two halves (`[l..mid]` or `[mid..r]`) is guaranteed to be completely sorted — identify that sorted half, check if `target` lies inside its cleanly bounded range, and discard the other half in O(log n).",
    steps: [
      "Brute Force Baseline: Linear scan through the array checking each element against target. This takes O(n) time and violates the O(log n) requirement.",
      "Key Insight: Compare `nums[l]` with `nums[mid]`. If `nums[l] <= nums[mid]`, the left half `[l..mid]` is strictly sorted; otherwise the right half `[mid..r]` is strictly sorted. Once you know which half is sorted, an ordinary range check (`low <= target < mid` or `mid < target <= high`) tells you with 100% certainty whether to stay in that half or jump to the other.",
      "Optimal Algorithm: Set `l = 0, r = n - 1`. While `l <= r`: compute `mid = l + (r - l) // 2`. If `nums[mid] == target`, return `mid`. If `nums[l] <= nums[mid]` (left half sorted): if `nums[l] <= target < nums[mid]`, set `r = mid - 1`, else `l = mid + 1`. Else (right half sorted): if `nums[mid] < target <= nums[r]`, set `l = mid + 1`, else `r = mid - 1`. Return -1 if not found. Time O(log n), Space O(1).",
      "Edge Cases to Watch: `nums[l] <= nums[mid]` MUST use `<=` (not `<`) because when only 2 elements remain, `l == mid`! Also test arrays with 0 rotation (already sorted), single-element arrays, and target equal to `nums[l]` or `nums[r]`."
    ],
    trace: "Input: nums = [4, 5, 6, 7, 0, 1, 2], target = 0\n- l=0(4), r=6(2), mid=3(7): nums[l](4) <= nums[mid](7) -> LEFT [4..7] is sorted.\n  Is 4 <= 0 < 7? No -> discard left! l = 4.\n- l=4(0), r=6(2), mid=5(1): nums[l](0) <= nums[mid](1) -> LEFT [0..1] is sorted.\n  Is 0 <= 0 < 1? YES -> discard right! r = 4.\n- l=4(0), r=4(0), mid=4(0): nums[4] == 0 -> Return 4.",
    youtube: [
      { title: "NeetCode: Search in Rotated Sorted Array (Case Analysis)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+33+Search+in+Rotated+Sorted+Array+python" },
      { title: "Visual Walkthrough: Identifying the Sorted Half", url: "https://www.youtube.com/results?search_query=LeetCode+33+Search+in+Rotated+Sorted+Array+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/33" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/solutions/?languageTags=python3" },
      { title: "VisuAlgo Interactive Visualizer", url: "https://visualgo.net/en" }
    ]
  },

  "lc-875-koko-bananas": {
    intuition: "This is the hallmark 'Binary Search on the Answer Space' pattern. Instead of searching an input array, notice that the feasibility predicate `canFinish(speed)` is monotonic: if Koko can finish at eating speed `k`, she can also finish at every speed `> k`. Binary search the smallest speed `k` in `[1, max(piles)]` where `canFinish(k)` flips from False to True.",
    steps: [
      "Brute Force Baseline: Test every integer speed k = 1, 2, 3, ... up to max(piles), summing `ceil(p / k)` across all piles until total hours <= h. This takes O(max(piles) * n) time, which times out when piles reach 10^9.",
      "Key Insight: The answer space `[1, max(piles)]` has a monotonic boolean pattern `[F, F, ..., F, T, T, ..., T]`. Finding the first `True` takes only O(log(max(piles))) feasibility checks, each costing O(n).",
      "Optimal Algorithm: Set `l = 1`, `r = max(piles)`. While `l < r`: compute `mid = l + (r - l) // 2` and total hours `hours = sum((p + mid - 1) // mid for p in piles)` (integer ceiling without floating-point inaccuracy). If `hours <= h`, `mid` works so search left inclusive: `r = mid`; otherwise `mid` is too slow so `l = mid + 1`. Return `l`. Time O(n log(max(piles))), Space O(1).",
      "Edge Cases to Watch: `h == len(piles)` (answer is `max(piles)`), single huge pile (e.g., `[10^9]` with `h = 2`), and using integer ceiling `(p + mid - 1) // mid` rather than float `math.ceil(p / mid)` to avoid precision bugs on large numbers."
    ],
    trace: "Input: piles = [3, 6, 7, 11], h = 8\nSearch space: l=1, r=11\n- mid=6: hours = ceil(3/6)+ceil(6/6)+ceil(7/6)+ceil(11/6) = 1+1+2+2 = 6 <= 8 (Feasible!) -> r=6\n- mid=3: hours = 1+2+3+4 = 10 > 8 (Too slow) -> l=4\n- mid=5: hours = 1+2+2+3 = 8 <= 8 (Feasible!) -> r=5\n- mid=4: hours = 1+2+2+3 = 8 <= 8 (Feasible!) -> r=4\nl == r == 4 -> Return 4.",
    youtube: [
      { title: "NeetCode: Koko Eating Bananas (Binary Search on Answer)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+875+Koko+Eating+Bananas+python" },
      { title: "Visual Walkthrough: Monotonic Predicate Binary Search", url: "https://www.youtube.com/results?search_query=LeetCode+875+Koko+Eating+Bananas+binary+search+pattern" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/875" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/koko-eating-bananas/solutions/?languageTags=python3" }
    ]
  },

  "lc-981-time-based-kv": {
    intuition: "The problem guarantees that all `set` timestamps for a key are strictly increasing. That means appending `(timestamp, value)` to a per-key list keeps every key's history naturally sorted in O(1) without sorting — turning `get(key, timestamp)` into a standard binary search for the largest timestamp `<= target`.",
    steps: [
      "Brute Force Baseline: Store a list of `(timestamp, value)` per key and linearly scan backward on `get` until finding the first entry with `t <= timestamp`. This takes O(M) per `get` where M is the number of versions for that key.",
      "Key Insight: Because timestamps arrive in strictly increasing order, each key's list is already sorted by timestamp. Finding the rightmost element with `t <= timestamp` is a classic upper-bound / floor binary search taking O(log M).",
      "Optimal Algorithm: Store `store: dict[str, list[tuple[int, str]]]`. On `set(key, val, ts)`: append `(ts, val)` to `store[key]` in O(1). On `get(key, ts)`: if key not in store, return `''`. Binary search `arr = store[key]` with `l = 0, r = len(arr) - 1, ans = ''`: if `arr[mid][0] <= ts`, record `ans = arr[mid][1]` and move right (`l = mid + 1`) to see if a closer timestamp exists; else move left (`r = mid - 1`). Return `ans`. Time O(1) set, O(log M) get.",
      "Edge Cases to Watch: Key never set (return `''`), queried `timestamp` smaller than the very first stored timestamp for that key (return `''`), queried `timestamp` larger than all stored timestamps (return the latest value), and exact timestamp match."
    ],
    trace: "Ops: set('foo','bar',1), get('foo',1), get('foo',3), set('foo','bar2',4), get('foo',4), get('foo',5), get('foo',0)\n- set('foo','bar',1)  -> store['foo'] = [(1,'bar')]\n- get('foo',1) -> mid=0 (1<=1) -> ans='bar' -> returns 'bar'\n- get('foo',3) -> mid=0 (1<=3) -> ans='bar' -> returns 'bar'\n- set('foo','bar2',4) -> store['foo'] = [(1,'bar'), (4,'bar2')]\n- get('foo',4) -> mid=0 (1<=4, ans='bar', l=1); mid=1 (4<=4, ans='bar2', l=2) -> returns 'bar2'\n- get('foo',0) -> mid=0 (1>0, r=-1) -> ans stays '' -> returns ''.",
    youtube: [
      { title: "NeetCode: Time Based Key-Value Store (Hash Map + Binary Search)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+981+Time+Based+Key+Value+Store+python" },
      { title: "Visual Walkthrough: Floor Binary Search on Timestamps", url: "https://www.youtube.com/results?search_query=LeetCode+981+Time+Based+Key+Value+Store+python+explanation" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/981" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/time-based-key-value-store/solutions/?languageTags=python3" }
    ]
  },

  "lc-153-find-min-rotated": {
    intuition: "In a rotated sorted array with unique elements, the minimum element is the unique inflection point (the start of the right sorted segment). Comparing `nums[mid]` against the right boundary `nums[r]` immediately tells you which side of the cliff `mid` sits on: if `nums[mid] > nums[r]`, the drop-off MUST be strictly to the right of `mid`.",
    steps: [
      "Brute Force Baseline: Scan the whole array to find `min(nums)` in O(n) time.",
      "Key Insight: Why compare `nums[mid]` with `nums[r]` instead of `nums[l]`? Because comparing with `nums[r]` handles BOTH rotated and unrotated (0-rotation) arrays uniformly! If `nums[mid] > nums[r]`, the minimum cannot be `mid` or anything left of it (`l = mid + 1`); if `nums[mid] <= nums[r]`, `mid` itself could be the minimum, so shrink to `r = mid`.",
      "Optimal Algorithm: Initialize `l = 0, r = n - 1`. While `l < r`: compute `mid = l + (r - l) // 2`. If `nums[mid] > nums[r]`, set `l = mid + 1`; else set `r = mid`. When the loop terminates (`l == r`), `nums[l]` is guaranteed to be the minimum. Time O(log n), Space O(1).",
      "Edge Cases to Watch: Unrotated array (e.g., [1, 2, 3, 4, 5] -> `nums[mid] <= nums[r]` always holds, converging cleanly to index 0), single-element array, 2-element rotated array ([2, 1]), and using `l < r` (not `l <= r`) so `r = mid` never loops infinitely."
    ],
    trace: "Input: nums = [4, 5, 6, 7, 0, 1, 2]\n- l=0, r=6, mid=3 (val 7): 7 > nums[6](2) -> drop is to the right -> l = 4\n- l=4, r=6, mid=5 (val 1): 1 <= nums[6](2) -> min is at mid or left -> r = 5\n- l=4, r=5, mid=4 (val 0): 0 <= nums[5](1) -> min is at mid or left -> r = 4\nl == r == 4 -> Return nums[4] = 0.",
    youtube: [
      { title: "NeetCode: Find Minimum in Rotated Sorted Array", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+153+Find+Minimum+in+Rotated+Sorted+Array+python" },
      { title: "Visual Walkthrough: Why Comparing With nums[right] Always Works", url: "https://www.youtube.com/results?search_query=LeetCode+153+Find+Minimum+in+Rotated+Sorted+Array+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/153" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/solutions/?languageTags=python3" },
      { title: "VisuAlgo Interactive Visualizer", url: "https://visualgo.net/en" }
    ]
  },

  "drill-softmax-cross-entropy": {
    intuition: "Naive `exp(x_i) / sum(exp(x_j))` overflows to `inf / inf = NaN` as soon as a logit exceeds ~709 in float64 (or ~88 in float32), and computing `-log(softmax(x))` underflows to `-log(0) = inf` for small probabilities. Subtracting `m = max(x)` shifts the largest exponent to `exp(0) = 1`, and computing `log_softmax` directly via the Log-Sum-Exp trick avoids ever materializing tiny probabilities before taking the log.",
    steps: [
      "Brute Force Baseline: Compute `p_i = exp(z_i) / sum(exp(z_j))` directly and then `-log(p_target)`. Fails catastrophically on large positive logits (overflow -> NaN) or large negative logits (underflow -> 0 -> log(0) = -inf).",
      "Key Insight: Softmax is shift-invariant: `softmax(z) == softmax(z - m)` for any constant `m`. Setting `m = max(z)` makes all shifted logits `<= 0`, so every `exp(z_i - m)` lies safely in `[0, 1]` and the sum is `>= 1`. Furthermore, `log_softmax(z)_i = (z_i - m) - log(sum(exp(z_j - m)))`, so cross-entropy loss for class `y` is simply `-log_softmax(z)_y`.",
      "Optimal Algorithm: For each row of logits `z` (shape `[B, C]`): compute `m = max(z, axis=-1, keepdims=True)`, `shifted = z - m`, `lse = log(sum(exp(shifted), axis=-1, keepdims=True))`. Then `probs = exp(shifted - lse)` and `log_probs = shifted - lse`. Cross-entropy loss is `-mean(log_probs[range(B), targets])`. Time O(B * C), Space O(B * C).",
      "Edge Cases to Watch: Huge positive logits like `[1000.0, 1001.0, 999.0]`, huge negative logits like `[-1000.0, -1001.0]`, uniform logits (loss should equal `ln(C)`), 1D vs 2D batched inputs (`keepdims=True` is essential for broadcasting), and verifying probabilities sum to 1.0."
    ],
    trace: "Logits z = [1000.0, 1001.0, 999.0], target y = 1\n1. Naive exp(1001) -> OVERFLOW (inf -> NaN)!\n2. Stable shift: m = max(z) = 1001.0\n   shifted = [-1.0, 0.0, -2.0]\n3. exp(shifted) = [0.3679, 1.0000, 0.1353], sum = 1.5032\n4. lse = ln(1.5032) = 0.4076\n5. log_softmax = [-1.4076, -0.4076, -2.4076]\n   softmax     = [0.2447, 0.6652, 0.0900] (sums to 1.000)\n6. Cross-entropy loss for y=1: -log_softmax[1] = 0.4076 (zero overflow, zero underflow!).",
    youtube: [
      { title: "StatQuest: Softmax & Cross-Entropy Clearly Explained", url: "https://www.youtube.com/results?search_query=StatQuest+Softmax+Cross+Entropy+clearly+explained" },
      { title: "Andrej Karpathy: makemore & Log-Sum-Exp Numerical Stability", url: "https://www.youtube.com/results?search_query=Andrej+Karpathy+makemore+cross+entropy+softmax+numerical+stability" }
    ],
    articles: [
      { title: "PyTorch Official Docs: CrossEntropyLoss", url: "https://pytorch.org/docs/stable/generated/torch.nn.CrossEntropyLoss.html" },
      { title: "Wikipedia: LogSumExp Trick", url: "https://en.wikipedia.org/wiki/LogSumExp" }
    ]
  },

  "lc-206-reverse-linked-list": {
    intuition: "Reversing a singly linked list in place is all about pointer choreography: at each node, you want to flip `curr.next` to point backward to `prev`. The single golden rule is to save `nxt = curr.next` BEFORE overwriting `curr.next`, otherwise you lose the handle to the rest of the list.",
    steps: [
      "Brute Force Baseline: Traverse the list, collect all values or nodes into an array, and rebuild or rewrite the links in reverse order. This takes O(n) time and O(n) extra space.",
      "Key Insight: Maintain a 3-pointer sliding window `(prev, curr, nxt)` moving down the list. At every step, `prev` is the head of the already-reversed prefix and `curr` is the head of the remaining unreversed suffix.",
      "Optimal Algorithm: Initialize `prev = None`, `curr = head`. While `curr` is not None: save `nxt = curr.next`; flip pointer `curr.next = prev`; advance `prev = curr` and `curr = nxt`. When `curr` becomes None, `prev` is the new head — return `prev`. Time O(n), Space O(1).",
      "Edge Cases to Watch: Empty list (`head is None` -> return None), single-node list (loop runs once and returns the same node with `next = None`), and forgetting to sever the original head's `next` (handled automatically because `prev` starts at `None`)."
    ],
    trace: "Input: 1 -> 2 -> 3 -> None\nStart: prev=None, curr=1\n- Step 1: nxt=2, 1.next=None, prev=1, curr=2   | Reversed: 1->None | Rest: 2->3->None\n- Step 2: nxt=3, 2.next=1,    prev=2, curr=3   | Reversed: 2->1->None | Rest: 3->None\n- Step 3: nxt=None, 3.next=2, prev=3, curr=None| Reversed: 3->2->1->None\nLoop ends -> Return prev (node 3).",
    youtube: [
      { title: "NeetCode: Reverse Linked List (Iterative & Recursive)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+206+Reverse+Linked+List+python" },
      { title: "Visual Walkthrough: 3-Pointer Linked List Reversal", url: "https://www.youtube.com/results?search_query=LeetCode+206+Reverse+Linked+List+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/206" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/reverse-linked-list/solutions/?languageTags=python3" },
      { title: "VisuAlgo Linked List Visualizer", url: "https://visualgo.net/en/list" }
    ]
  },

  "lc-141-linked-list-cycle": {
    intuition: "Detecting a cycle in O(1) space uses Floyd's Tortoise and Hare algorithm: send a `slow` pointer moving 1 step at a time and a `fast` pointer moving 2 steps at a time. On a straight track `fast` hits the finish (`None`), whereas on a circular track `fast` closes the gap to `slow` by 1 node every step and is mathematically guaranteed to lap and collide with `slow`.",
    steps: [
      "Brute Force Baseline: Traverse the list while storing every visited node reference in a Hash Set; if you see a node already in the set, return True. This takes O(n) time and O(n) space.",
      "Key Insight: Once both pointers enter a cycle of length L, the distance between `fast` and `slow` decreases by (2 - 1) = 1 node per iteration, so `fast` can never 'jump over' `slow` without landing on the exact same node within at most L steps.",
      "Optimal Algorithm: Set `slow = head`, `fast = head`. Loop `while fast and fast.next`: advance `slow = slow.next` and `fast = fast.next.next`. If `slow is fast`, return True. If the loop terminates (`fast` reaches the end), return False. Time O(n), Space O(1).",
      "Edge Cases to Watch: Empty list (`head is None` -> False), single node with no cycle (False), single node pointing to itself (True), and checking `slow is fast` AFTER advancing (since both start at `head`)."
    ],
    trace: "Input: 3 -> 2 -> 0 -> -4 -> (back to 2)\nStart: slow=3, fast=3\n- Step 1: slow=2,  fast=0\n- Step 2: slow=0,  fast=2  (fast went 0 -> -4 -> 2)\n- Step 3: slow=-4, fast=-4 (fast went 2 -> 0 -> -4)\nslow is fast (both at node -4) -> Return True!",
    youtube: [
      { title: "NeetCode: Linked List Cycle (Floyd's Tortoise & Hare)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+141+Linked+List+Cycle+python" },
      { title: "Why Fast Pointer Never Skips Over Slow Pointer", url: "https://www.youtube.com/results?search_query=Floyd+cycle+detection+proof+linked+list+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/141" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/linked-list-cycle/solutions/?languageTags=python3" },
      { title: "VisuAlgo Linked List Visualizer", url: "https://visualgo.net/en/list" }
    ]
  },

  "lc-19-remove-nth-from-end": {
    intuition: "To remove the Nth node from the end in ONE pass without knowing the list length beforehand, create a fixed gap of `n` nodes between two pointers (`fast` and `slow`). When `fast` reaches the end, `slow` automatically sits right BEFORE the target node, ready to unlink it — and adding a `dummy` node before `head` eliminates all special cases when removing the head itself.",
    steps: [
      "Brute Force Baseline: Two-pass approach — first pass counts total length `L`, second pass walks `L - n - 1` steps to unlink the target node. This is O(n) time and O(1) space, but requires two traversals.",
      "Key Insight: Put `dummy -> head` and start both `slow` and `fast` at `dummy`. Advance `fast` by `n` steps so `fast` is `n` nodes ahead of `slow`. Then move both 1 step at a time until `fast.next is None`; at that exact moment, `slow.next` is the Nth node from the end.",
      "Optimal Algorithm: Create `dummy = ListNode(0, head)` and set `slow = fast = dummy`. Advance `fast` `n` times. While `fast.next`: move `slow = slow.next` and `fast = fast.next`. Unlink via `slow.next = slow.next.next`. Return `dummy.next`. Time O(n), Space O(1).",
      "Edge Cases to Watch: Removing the head node (`n == length`, e.g., `[1, 2]` with `n = 2` -> `dummy` makes this identical to any middle deletion!), single-node list (`[1], n = 1` -> returns None), and removing the tail node (`n = 1`)."
    ],
    trace: "Input: 1 -> 2 -> 3 -> 4 -> 5, n = 2\ndummy -> 1 -> 2 -> 3 -> 4 -> 5 -> None\nStart: slow=dummy, fast=dummy\n1. Advance fast by n=2 steps: fast=2 (gap of 2: slow=dummy, fast=2)\n2. Move both until fast.next is None:\n   - slow=1, fast=3\n   - slow=2, fast=4\n   - slow=3, fast=5 (fast.next is None -> STOP)\n3. Unlink: slow.next (node 4) = slow.next.next (node 5)\nReturn dummy.next: 1 -> 2 -> 3 -> 5.",
    youtube: [
      { title: "NeetCode: Remove Nth Node From End of List (Dummy + 2 Pointers)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+19+Remove+Nth+Node+From+End+of+List+python" },
      { title: "Visual Walkthrough: Fixed-Gap Pointer Technique", url: "https://www.youtube.com/results?search_query=LeetCode+19+Remove+Nth+Node+From+End+of+List+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/19" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/solutions/?languageTags=python3" },
      { title: "VisuAlgo Linked List Visualizer", url: "https://visualgo.net/en/list" }
    ]
  },

  "lc-146-lru-cache": {
    intuition: "O(1) `get` and O(1) `put` require two complementary powers that no single primitive data structure has alone: a Hash Map gives O(1) lookup by key, while a Doubly Linked List gives O(1) removal from the middle and O(1) insertion at the most-recently-used end. Combining them (map `key -> DLL node`) gives O(1) everything.",
    steps: [
      "Brute Force Baseline: Store `(key, value, timestamp)` in a hash map and scan all entries on eviction to find the minimum timestamp. That makes `put` O(capacity) when full.",
      "Key Insight: Maintain a Doubly Linked List ordered from Least Recently Used (near a dummy `left` sentinel) to Most Recently Used (near a dummy `right` sentinel). Dummy sentinels eliminate all null-pointer edge cases when inserting/removing nodes. Store `node.key` inside the node itself so when you evict `left.next`, you know which key to delete from the hash map!",
      "Optimal Algorithm: Implement two tiny O(1) helpers: `_remove(node)` (stitches `node.prev` and `node.next` together) and `_insert_mru(node)` (places node right before `right` sentinel). On `get(key)`: if missing return -1; else `_remove(node)`, `_insert_mru(node)`, return `node.val`. On `put(key, val)`: if key exists, update `node.val`, `_remove(node)`, `_insert_mru(node)`; else create node, insert into map and MRU end, and if `len(map) > capacity`, evict `lru = left.next` via `_remove(lru)` and `del map[lru.key]`. Time O(1) both ops, Space O(capacity).",
      "Edge Cases to Watch: Capacity = 1 (evict and insert back-to-back), `put` on an ALREADY existing key (must update value AND refresh to MRU WITHOUT evicting another key!), and forgetting to store `key` on the node for map deletion during eviction."
    ],
    trace: "Capacity = 2, sentinels: L <-> R\n- put(1,1): L <-> (1:1) <-> R | map={1}\n- put(2,2): L <-> (1:1) <-> (2:2) <-> R | map={1,2}\n- get(1):   returns 1, moves (1:1) to MRU -> L <-> (2:2) <-> (1:1) <-> R\n- put(3,3): inserts (3:3) at MRU -> size 3 > 2 -> evict L.next = (2:2)!\n            L <-> (1:1) <-> (3:3) <-> R | map={1,3}\n- get(2):   not in map -> returns -1.",
    youtube: [
      { title: "NeetCode: LRU Cache (Hash Map + Doubly Linked List)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+146+LRU+Cache+python" },
      { title: "Visual Walkthrough: Sentinel Nodes in LRU Cache", url: "https://www.youtube.com/results?search_query=LeetCode+146+LRU+Cache+doubly+linked+list+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/146" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/lru-cache/solutions/?languageTags=python3" }
    ]
  },

  "lc-23-merge-k-sorted-lists": {
    intuition: "At every step of merging k sorted lists, the next smallest node overall MUST be one of the k current list heads. Instead of scanning all k heads linearly each time, a Min-Heap of size <= k gives you the smallest head in O(log k), turning the whole merge into O(N log k) (just like Divide & Conquer pairwise merging).",
    steps: [
      "Brute Force Baseline: Collect all N node values into an array, sort them in O(N log N), and build a new linked list. Or merge lists one by one sequentially (O(N * k)).",
      "Key Insight: Maintain a Min-Heap containing only the current frontier (at most one active node from each of the k lists). Pop the minimum node, attach it to the merged tail, and push its `.next` node (if non-null) into the heap.",
      "Optimal Algorithm: Push `(node.val, idx, node)` for every non-empty list head into a min-heap (including a unique tie-breaker `idx` so Python never tries to compare two `ListNode` objects when values tie!). Create a `dummy` tail pointer. While heap is non-empty: pop `(val, idx, node)`, attach `tail.next = node`, advance `tail = tail.next`, and if `node.next` exists push `(node.next.val, idx, node.next)`. Return `dummy.next`. Time O(N log k), Space O(k).",
      "Edge Cases to Watch: Empty input `[]`, list of empty lists `[None, None]`, duplicate values across lists (causes `TypeError: '<' not supported between instances of 'ListNode'` in Python `heapq` if you forget the unique `idx` tie-breaker!), and single list `k = 1`."
    ],
    trace: "Input: L0=[1,4,5], L1=[1,3,4], L2=[2,6]\nInit heap: [(1,0,node1a), (1,1,node1b), (2,2,node2)]\n- Pop (1,0) -> out: 1.     Push L0.next (4,0) -> heap: [(1,1), (2,2), (4,0)]\n- Pop (1,1) -> out: 1->1.  Push L1.next (3,1) -> heap: [(2,2), (3,1), (4,0)]\n- Pop (2,2) -> out: 1->1->2. Push L2.next (6,2) -> heap: [(3,1), (4,0), (6,2)]\n- Pop (3,1) -> out: ..->3. Push (4,1) -> heap: [(4,0), (4,1), (6,2)]\n- Pop (4,0), push (5,0); pop (4,1); pop (5,0); pop (6,2)\nResult: 1 -> 1 -> 2 -> 3 -> 4 -> 4 -> 5 -> 6.",
    youtube: [
      { title: "NeetCode: Merge k Sorted Lists (Divide & Conquer + Heap)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+23+Merge+k+Sorted+Lists+python" },
      { title: "Visual Walkthrough: K-Way Merge with Min-Heap", url: "https://www.youtube.com/results?search_query=LeetCode+23+Merge+k+Sorted+Lists+min+heap+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/23" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/merge-k-sorted-lists/solutions/?languageTags=python3" }
    ]
  },

  "lc-102-level-order": {
    intuition: "Visiting a tree level by level from top to bottom is the textbook definition of Breadth-First Search (BFS) using a FIFO Queue. The neat trick for grouping nodes into separate per-level lists is snapshotting `level_size = len(queue)` at the start of each level before enqueuing children.",
    steps: [
      "Brute Force Baseline: Compute the tree height H, then run H separate DFS passes where pass d collects only nodes at depth d. This takes O(n * H) time (O(n^2) on skewed trees).",
      "Key Insight: At the beginning of each outer loop iteration, the queue contains ALL and ONLY the nodes belonging to the current level. Looping exactly `len(queue)` times drains the current level cleanly while appending the next level's children to the back.",
      "Optimal Algorithm: If `root is None`, return `[]`. Initialize `queue = deque([root])` and `res = []`. While `queue`: record `level_size = len(queue)` and `level = []`; repeat `level_size` times: popleft `node`, append `node.val` to `level`, and enqueue `node.left` and `node.right` if non-null. Append `level` to `res`. Time O(n), Space O(W) where W <= n/2 is max tree width.",
      "Edge Cases to Watch: Empty tree (`root is None` -> return `[]`, NOT `[[]]`), single-node tree, completely skewed tree (chain of length n), and using `collections.deque.popleft()` (O(1)) instead of `list.pop(0)` (O(n))."
    ],
    trace: "Input:    3\n         / \\\n        9  20\n          /  \\\n         15   7\nStart: queue = [3], res = []\n- Level 0: size=1 -> pop 3, enqueue 9, 20 -> level=[3], queue=[9, 20]\n- Level 1: size=2 -> pop 9 (no kids); pop 20, enqueue 15, 7 -> level=[9, 20], queue=[15, 7]\n- Level 2: size=2 -> pop 15; pop 7 -> level=[15, 7], queue=[]\nReturn [[3], [9, 20], [15, 7]].",
    youtube: [
      { title: "NeetCode: Binary Tree Level Order Traversal (BFS Queue)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+102+Binary+Tree+Level+Order+Traversal+python" },
      { title: "Visual Walkthrough: BFS Tree Level Grouping", url: "https://www.youtube.com/results?search_query=LeetCode+102+Binary+Tree+Level+Order+Traversal+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/102" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/solutions/?languageTags=python3" },
      { title: "VisuAlgo Binary Tree Visualizer", url: "https://visualgo.net/en/bst" }
    ]
  },

  "lc-98-validate-bst": {
    intuition: "The #1 trap in BST validation is only checking `left.val < node.val < right.val` locally. A valid BST requires EVERY node in the entire left subtree to be strictly less than the root (and every node in the right subtree strictly greater), which you enforce cleanly by passing tightening `(low, high)` bounds down the recursion.",
    steps: [
      "Brute Force Baseline: For every node, scan its entire left subtree to verify max < node.val and its entire right subtree to verify min > node.val. This takes O(n^2) on skewed trees.",
      "Key Insight: As you descend from a node with value `v` and valid range `(low, high)`: going left tightens the upper bound to `(low, v)`, and going right tightens the lower bound to `(v, high)`. (Equivalently, an in-order traversal of a valid BST must be strictly increasing.)",
      "Optimal Algorithm: Define `valid(node, low, high)`: if `node is None`, return True; if not (`low < node.val < high`), return False; return `valid(node.left, low, node.val) and valid(node.right, node.val, high)`. Start with `valid(root, -inf, +inf)`. Time O(n), Space O(H) recursion stack.",
      "Edge Cases to Watch: Duplicate values (BSTs here require STRICT inequality: `[2, 2, 2]` is False!), 32-bit integer boundary values (`-2^31` and `2^31 - 1` — use `-math.inf` / `+math.inf` instead of fixed int constants!), and a deep grandchild violating an ancestor's bound (e.g., `5 -> right 6 -> left 4`)."
    ],
    trace: "Input:    5\n         / \\\n        1   6\n           / \\\n          4   7\n- valid(5, -inf, +inf): -inf < 5 < +inf (OK)\n  - valid(1, -inf, 5): -inf < 1 < 5 (OK)\n  - valid(6, 5, +inf): 5 < 6 < +inf (OK)\n    - valid(4, 5, 6): is 5 < 4 < 6? NO! (4 violates ancestor 5's lower bound)\nReturn False.",
    youtube: [
      { title: "NeetCode: Validate Binary Search Tree (Range Bounds)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+98+Validate+Binary+Search+Tree+python" },
      { title: "Visual Walkthrough: Why Local Child Checks Fail in BSTs", url: "https://www.youtube.com/results?search_query=LeetCode+98+Validate+Binary+Search+Tree+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/98" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/validate-binary-search-tree/solutions/?languageTags=python3" },
      { title: "VisuAlgo BST Visualizer", url: "https://visualgo.net/en/bst" }
    ]
  },

  "lc-235-lca-bst": {
    intuition: "Unlike a general binary tree where you must search both subtrees, a BST tells you which direction `p` and `q` live in at every single node. Walk down from the root as long as both `p` and `q` lie on the same side; the very first node where their paths split (or where one of them equals the current node) IS their Lowest Common Ancestor.",
    steps: [
      "Brute Force Baseline: Run the general Binary Tree LCA DFS that searches both left and right subtrees in O(n) time and O(H) stack space, ignoring the BST ordering property.",
      "Key Insight: At `curr`: if both `p.val < curr.val` and `q.val < curr.val`, the LCA MUST be in `curr.left`. If both `p.val > curr.val` and `q.val > curr.val`, the LCA MUST be in `curr.right`. Otherwise, `curr` sits between `p` and `q` (inclusive) — that split point is the LCA.",
      "Optimal Algorithm: Start `curr = root`. Loop while `curr`: if `p.val < curr.val and q.val < curr.val`, set `curr = curr.left`; elif `p.val > curr.val and q.val > curr.val`, set `curr = curr.right`; else return `curr`. Time O(H) (O(log n) balanced, O(n) skewed), Space O(1) iterative.",
      "Edge Cases to Watch: One target is an ancestor of the other (e.g., `p = 2, q = 4` where 4 is in 2's subtree — the `else` branch returns `2` immediately!), `p.val > q.val` (never assume `p < q`), and 2-node trees."
    ],
    trace: "BST root=6 (left: 2 with kids 0,4; right: 8 with kids 7,9), p=2, q=4\n- curr=6: both 2<6 and 4<6 -> go LEFT to 2\n- curr=2: is (2<2 and 4<2)? No. Is (2>2 and 4>2)? No.\nSplit point (curr == p) reached -> Return node 2!",
    youtube: [
      { title: "NeetCode: Lowest Common Ancestor of a BST (O(1) Space)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+235+Lowest+Common+Ancestor+of+a+BST+python" },
      { title: "Visual Walkthrough: BST Split Point Intuition", url: "https://www.youtube.com/results?search_query=LeetCode+235+Lowest+Common+Ancestor+BST+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/235" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/solutions/?languageTags=python3" },
      { title: "VisuAlgo BST Visualizer", url: "https://visualgo.net/en/bst" }
    ]
  },

  "drill-mha-attention": {
    intuition: "Scaled Dot-Product Attention lets every token query all previous tokens to pull relevant context, scaled by `1 / sqrt(d_k)` so dot-product variance stays ~1 and softmax doesn't saturate into near-zero gradients. Multi-Head Attention simply splits the embedding dimension `d_model` into `h` parallel subspaces of width `d_k = d_model / h`, runs attention independently per head so each head can specialize (syntax, coreference, locality), and concatenates + projects them back.",
    steps: [
      "Brute Force Baseline: Loop over batch `b`, head `h`, query position `i`, and key position `j` in nested Python loops to compute `Q[i] . K[j]`, mask `j > i`, softmax, and sum `w_ij * V[j]`. Correct for verifying math, but orders of magnitude slower than batched tensor ops.",
      "Key Insight: Track tensor shapes religiously at every step: input `X: (B, T, D)` -> project to `Q, K, V: (B, T, D)` -> reshape & transpose to `(B, H, T, d_k)` where `D = H * d_k`. Scores are `(Q @ K^T) / sqrt(d_k)` of shape `(B, H, T, T)`. Applying a causal upper-triangular mask (`-inf` where `j > i`) BEFORE softmax forces future attention weights to exactly `0.0`.",
      "Optimal Algorithm: 1) Linear projections `Q = X @ W_q`, `K = X @ W_k`, `V = X @ W_v`. 2) Split heads `(B, T, D) -> (B, H, T, d_k)`. 3) Compute `scores = (Q @ K.swapaxes(-2, -1)) / sqrt(d_k)`. 4) Add/fill causal mask (`-inf` for `j > i`). 5) Numerically stable row-wise `weights = softmax(scores, axis=-1)`. 6) Context `ctx = weights @ V` of shape `(B, H, T, d_k)`. 7) Merge heads `(B, H, T, d_k) -> (B, T, D)` and apply output projection `out = ctx @ W_o`. Time O(B * H * T^2 * d_k + B * T * D^2).",
      "Edge Cases to Watch: `d_model % num_heads != 0` (must raise error), forgetting to scale by `sqrt(d_k)` (causes sharp/saturated softmax), masking AFTER softmax instead of BEFORE (breaks probability normalization), and using `-inf` (or `-1e9`) carefully so token 0 still attends to itself (`j == i` is NOT masked!)."
    ],
    trace: "Tiny example: B=1, T=3, D=4, H=2 (d_k = 2)\n1. Q, K, V projected to (1, 3, 4) -> split heads -> (1, 2, 3, 2)\n2. Scores = (Q @ K^T) / sqrt(2) -> shape (1, 2, 3, 3), e.g. for head 0:\n   row 0 (t=0): [s00,  s01,  s02]\n   row 1 (t=1): [s10,  s11,  s12]\n   row 2 (t=2): [s20,  s21,  s22]\n3. Causal mask (j > i -> -inf):\n   row 0: [s00, -inf, -inf] -> softmax -> [1.0,  0.0,  0.0]\n   row 1: [s10,  s11, -inf] -> softmax -> [w10,  w11,  0.0]\n   row 2: [s20,  s21,  s22] -> softmax -> [w20,  w21,  w22]\n4. ctx = weights @ V -> (1, 2, 3, 2) -> transpose+reshape -> (1, 3, 4) -> @ W_o -> (1, 3, 4).",
    youtube: [
      { title: "3Blue1Brown: Attention in Transformers, Visually Explained", url: "https://www.youtube.com/results?search_query=3Blue1Brown+Attention+in+Transformers+visually+explained" },
      { title: "Andrej Karpathy: Let's Build GPT From Scratch (Multi-Head Attention)", url: "https://www.youtube.com/results?search_query=Andrej+Karpathy+Lets+build+GPT+from+scratch+self+attention" }
    ],
    articles: [
      { title: "Jay Alammar: The Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/" },
      { title: "Vaswani et al.: Attention Is All You Need (arXiv)", url: "https://arxiv.org/abs/1706.03762" }
    ]
  },

  "lc-230-kth-smallest-bst": {
    intuition: "The fundamental property of a Binary Search Tree is that an In-Order Traversal (Left -> Node -> Right) visits all values in strictly sorted ascending order. Using an iterative stack for in-order traversal lets you stop the instant you pop the `k`-th node — visiting only `O(H + k)` nodes instead of the entire tree.",
    steps: [
      "Brute Force Baseline: Traverse the entire tree (any order), dump all `n` values into a list, sort them in O(n log n), and return `arr[k-1]`. Or do a full recursive in-order traversal into a list in O(n) time and O(n) space.",
      "Key Insight: You don't need to build the full sorted array or even finish traversing the tree. An explicit stack simulating in-order traversal yields elements one by one in sorted order, allowing early termination as soon as `k` reaches 0.",
      "Optimal Algorithm: Initialize `stack = []`, `curr = root`. Loop `while curr or stack`: drill all the way left pushing `curr` onto `stack` (`curr = curr.left`); pop `curr = stack.pop()`, decrement `k -= 1`; if `k == 0`, return `curr.val`; otherwise move to `curr = curr.right`. Time O(H + k), Space O(H).",
      "Edge Cases to Watch: `k = 1` (leftmost node in the tree), `k = n` (rightmost node), single-node tree, and follow-up interview question: if the BST is modified frequently with inserts/deletes + kthSmallest queries, augment each node with its `left_subtree_size` to answer queries in O(H)!"
    ],
    trace: "BST:      5\n         / \\\n        3   6\n       / \\\n      2   4\n     /\n    1        (k = 3)\n- Drill left from 5: stack = [5, 3, 2, 1]\n- Pop 1 (k=2), 1.right=None\n- Pop 2 (k=1), 2.right=None\n- Pop 3 (k=0!) -> STOP early (never even visited 4 or 6) -> Return 3.",
    youtube: [
      { title: "NeetCode: Kth Smallest Element in a BST (Iterative Stack)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+230+Kth+Smallest+Element+in+a+BST+python" },
      { title: "Visual Walkthrough: Iterative In-Order Traversal", url: "https://www.youtube.com/results?search_query=LeetCode+230+Kth+Smallest+Element+in+a+BST+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/230" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/solutions/?languageTags=python3" },
      { title: "VisuAlgo BST Visualizer", url: "https://visualgo.net/en/bst" }
    ]
  },

  "lc-124-tree-max-path-sum": {
    intuition: "This classic Tree DP problem cleanly separates two different quantities at every node: (1) the best 'arch' path that peaks at this node using BOTH left and right gains (a candidate for the global maximum), and (2) the best single-branch 'gain' this node can return upward to its parent (which can only choose ONE side, because a valid path cannot fork).",
    steps: [
      "Brute Force Baseline: Enumerate all pairs of nodes `(u, v)`, find the unique path between them via their LCA, and compute its sum. With O(n^2) pairs, this takes O(n^2) to O(n^3) time.",
      "Key Insight: At any node, a negative child branch only hurts your sum, so clamp each child's contribution with `max(0, dfs(child))`. Then `node.val + left_gain + right_gain` is the best path that turns at `node`, while `node.val + max(left_gain, right_gain)` is the best straight downward path to hand back to `node`'s parent.",
      "Optimal Algorithm: Initialize `best = -inf` (or `root.val`). Define post-order `dfs(node)`: if None return 0. Compute `left_gain = max(0, dfs(node.left))` and `right_gain = max(0, dfs(node.right))`. Update `best = max(best, node.val + left_gain + right_gain)`. Return `node.val + max(left_gain, right_gain)`. Call `dfs(root)` and return `best`. Time O(n), Space O(H).",
      "Edge Cases to Watch: Tree with ALL negative values (e.g., `[-3]` -> answer is `-3`, NOT `0`! Initialize `best = -inf`, never `0`), single-node tree, and remembering you CANNOT return `node.val + left_gain + right_gain` to the parent (that would create a forbidden Y-shaped fork)."
    ],
    trace: "Input:    -10\n          /  \\\n         9   20\n            /  \\\n           15   7\nPost-order DFS (best starts at -inf):\n- dfs(9):  L=0, R=0 -> arch=9 (best=9)  -> returns 9\n- dfs(15): L=0, R=0 -> arch=15 (best=15) -> returns 15\n- dfs(7):  L=0, R=0 -> arch=7 (best=15)  -> returns 7\n- dfs(20): L=15, R=7 -> arch=20+15+7=42 (best=42!) -> returns 20+max(15,7)=35\n- dfs(-10): L=9, R=35 -> arch=-10+9+35=34 (best stays 42) -> returns 25\nReturn 42 (path 15 -> 20 -> 7).",
    youtube: [
      { title: "NeetCode: Binary Tree Maximum Path Sum (Split vs No-Split)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+124+Binary+Tree+Maximum+Path+Sum+python" },
      { title: "Visual Walkthrough: Post-Order Tree DP", url: "https://www.youtube.com/results?search_query=LeetCode+124+Binary+Tree+Maximum+Path+Sum+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/124" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/binary-tree-maximum-path-sum/solutions/?languageTags=python3" }
    ]
  },

  "lc-208-implement-trie": {
    intuition: "A hash set gives O(L) exact word lookup, but cannot answer `startsWith(prefix)` without scanning every stored word. A Trie (Prefix Tree) shares common character prefixes along a tree of nodes, turning `insert`, `search`, and `startsWith` into simple O(L) character-by-character walks.",
    steps: [
      "Brute Force Baseline: Store all inserted words in a list or hash set. `insert` and `search` are fast, but `startsWith(prefix)` must iterate over all N words checking `word.startswith(prefix)`, costing O(N * L) time.",
      "Key Insight: Each `TrieNode` holds a `children` map (char -> `TrieNode`, or a length-26 array) and a boolean `is_end` flag. The `is_end` flag is what distinguishes a complete inserted word ('app') from a mere prefix of a longer word ('apple').",
      "Optimal Algorithm: Start at `root = TrieNode()`. On `insert(word)`: walk char by char, creating missing child nodes, then mark `curr.is_end = True`. Write a shared helper `_find_node(text)` that walks char by char and returns the final node or `None` if a link is missing. Then `startsWith(prefix)` is `_find_node(prefix) is not None`, and `search(word)` is `(node := _find_node(word)) is not None and node.is_end`. Time O(L) per op, Space O(total unique prefixes).",
      "Edge Cases to Watch: Searching for a prefix of an inserted word (`insert('apple')`, `search('app')` -> False, `startsWith('app')` -> True), then inserting `'app'` later (must set `is_end = True` on the existing node without overwriting its children!), and empty-string edge cases."
    ],
    trace: "Ops: insert('apple'), search('apple'), search('app'), startsWith('app'), insert('app'), search('app')\n- insert('apple'): root -> a -> p -> p -> l -> e(is_end=True)\n- search('apple'): lands on 'e', is_end=True -> True\n- search('app'):   lands on 2nd 'p', is_end=False -> False\n- startsWith('app'): lands on 2nd 'p' (not None) -> True\n- insert('app'):   walks existing a->p->p, sets 2nd 'p'.is_end = True\n- search('app'):   lands on 2nd 'p', is_end=True -> True.",
    youtube: [
      { title: "NeetCode: Implement Trie (Prefix Tree)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+208+Implement+Trie+Prefix+Tree+python" },
      { title: "Visual Walkthrough: How a Trie Shares Prefixes", url: "https://www.youtube.com/results?search_query=Trie+data+structure+explained+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/208" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/implement-trie-prefix-tree/solutions/?languageTags=python3" }
    ]
  },

  "lc-211-word-dictionary": {
    intuition: "This is a standard Trie augmented with DFS Backtracking for the wildcard `'.'` character. Regular letters follow a single deterministic child edge in O(1), while a `'.'` branches across all existing children of the current TrieNode and succeeds as soon as ANY branch matches the remainder of the word.",
    steps: [
      "Brute Force Baseline: Store words in a list (or bucketed by word length) and linearly compare every word character-by-character against the query pattern. This takes O(N * L) per search.",
      "Key Insight: In a Trie, literal characters narrow the path immediately, and a `'.'` only needs to explore the actual keys present in `node.children` (not all 26 letters). With the problem constraint of at most 2 dots per search word, branching stays tiny and fast.",
      "Optimal Algorithm: Implement `addWord(word)` identically to a standard Trie. For `search(word)`, define recursive `dfs(index, node)`: if `index == len(word)`, return `node.is_end`. Let `ch = word[index]`. If `ch == '.'`: return `any(dfs(index + 1, child) for child in node.children.values())`. Else: if `ch` not in `node.children`, return False; return `dfs(index + 1, node.children[ch])`. Time O(L) without dots, O(26^d * L) worst-case with `d` dots.",
      "Edge Cases to Watch: All-dot queries like `'...'` (must match only words of exact length 3, NOT length 2 or 4 — enforced by checking `node.is_end` at `index == len(word)`), dot at the very beginning or very end (`'.ad'`, `'ba.'`), and searching in an empty dictionary."
    ],
    trace: "Added words: 'bad', 'dad', 'mad'\nTrie: root -> {'b'->a->d*, 'd'->a->d*, 'm'->a->d*}\n- search('.ad'):\n  - idx=0, ch='.': try child 'b' -> idx=1('a') -> idx=2('d') -> idx=3, is_end=True -> SHORT-CIRCUIT True!\n- search('b..'):\n  - idx=0('b') -> idx=1('.' -> 'a') -> idx=2('.' -> 'd') -> idx=3, is_end=True -> True!\n- search('b.'):\n  - idx=0('b') -> idx=1('.' -> 'a') -> idx=2 == len('b.'), 'a'.is_end is False -> Return False.",
    youtube: [
      { title: "NeetCode: Design Add and Search Words (Trie + DFS)", url: "https://www.youtube.com/results?search_query=NeetCode+LeetCode+211+Design+Add+and+Search+Words+python" },
      { title: "Visual Walkthrough: Wildcard Backtracking in a Trie", url: "https://www.youtube.com/results?search_query=LeetCode+211+Design+Add+and+Search+Words+visualization" }
    ],
    articles: [
      { title: "AlgoMonster Visual Guide (Free)", url: "https://algo.monster/liteproblems/211" },
      { title: "LeetCode Community Solutions (Free)", url: "https://leetcode.com/problems/design-add-and-search-words-data-structure/solutions/?languageTags=python3" }
    ]
  }
});
