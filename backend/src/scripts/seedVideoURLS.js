require('dotenv').config();
const mongoose = require('mongoose');
const Problem = require('../models/problem');

// Embedded CSV data (header skipped, empty-URL rows preserved but will be filtered)
const CSV_DATA = `Two Sum,https://youtu.be/UXDSeD9mN-k,Striver
Add Two Numbers,https://www.youtube.com/watch?v=LBVsXSMOIk4&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=32,Striver
Longest Substring Without Repeating Characters,https://youtu.be/-zSxTJkcdAo?si=I2zfR-vlDMg0zU9z,Striver
Median of Two Sorted Arrays,https://www.youtube.com/watch?v=NTop3VTjmxk&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=65,Striver
Longest Palindromic Substring,https://www.youtube.com/watch?v=ij3X5SAhf_0,CodeStoryWithMIK
Zigzag Conversion,,
Reverse Integer,https://youtu.be/1xNbjMdbjug?t=930,Striver
Palindrome Number,https://youtu.be/1xNbjMdbjug?t=1230,Striver
Regular Expression Matching,,
Container With Most Water,https://www.youtube.com/watch?v=UuiTKBwPgAo,NeetCode
Integer to Roman,,
Roman to Integer,https://www.youtube.com/watch?v=3jdxYj3DD98,NeetCode
Longest Common Prefix,,
3Sum,https://youtu.be/DhFh8Kw7ymk,Striver
3Sum Closest,,
Letter Combinations of a Phone Number,https://www.youtube.com/watch?v=0snEunUacZY,NeetCode
Remove Nth Node From End of List,https://youtu.be/3kMKYQ2wNIU?si=DtFDnPU7z9HMz_GM,Striver
Valid Parentheses,https://youtu.be/xwjS0iZhw4I?si=UoyKpFn4Q3nf5h2R,Striver
Merge Two Sorted Lists,https://www.youtube.com/watch?v=XIdigk956u0,NeetCode
Merge k Sorted Lists,https://www.youtube.com/watch?v=WtsbSJybOnM,CodeStoryWithMIK
Swap Nodes in Pairs,https://www.youtube.com/watch?v=8yLiGS4ntHw,CodeStoryWithMIK
Reverse Nodes in k-Group,https://youtu.be/lIar1skcQYI?si=_jFghHKX4eaK36a1,Striver
Remove Duplicates from Sorted Array,https://youtu.be/37E9ckMDdTk?t=1887,Striver
Remove Element,https://www.youtube.com/watch?v=Pcd1ii9P9ZI,NeetCode
Next Permutation,https://youtu.be/JDOXKqF60RQ,Striver
Longest Valid Parentheses,,
Search in Rotated Sorted Array,https://www.youtube.com/watch?v=r3pMQ8-Ad5s&list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz&index=64,Striver
Find First and Last Position of Element in Sorted Array,https://youtu.be/hjR1IYVx9lY,Striver
Search Insert Position,https://youtu.be/6zhGS79oQ4k,Striver
Valid Sudoku,https://www.youtube.com/watch?v=TjFXEUCMqI8,NeetCode
Combination Sum,https://www.youtube.com/watch?v=OyZFFqQtu98&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=49,Striver
Combination Sum II,https://www.youtube.com/watch?v=G1fRTGRxXU8&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=50,Striver
First Missing Positive,https://www.youtube.com/watch?v=lyjOwaUEWWQ,CodeStoryWithMIK
Trapping Rain Water,https://youtu.be/1_5VuquLbXg?si=NFG6df318_6OtGvg,Striver
Multiply Strings,https://www.youtube.com/watch?v=1vZswirL8Y8,NeetCode
Wildcard Matching,https://youtu.be/ZmlQ3vgAOMo,Striver
Jump Game II,https://youtu.be/7SBVnw7GSTk?si=9uUouBELh9K3m2jZ,Striver
Permutations,https://www.youtube.com/watch?v=s7AvT7cGdSo,NeetCode
Rotate Image,https://youtu.be/Z0R2u6gd3GU,Striver
Group Anagrams,https://www.youtube.com/watch?v=TNe3gF4r128,CodeStoryWithMIK
"Pow(x, n)",https://youtu.be/l0YC3876qxg,Striver
N-Queens,https://www.youtube.com/watch?v=i05Ju7AftcM&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=57,Striver
Maximum Subarray,https://youtu.be/AHZpyENo7k4?si=QJpof4R1hHokm1hw,Striver
Spiral Matrix,https://youtu.be/3Zv-s9UUrFM,Striver
Jump Game,https://youtu.be/tZAa_jJ3SwQ?si=voKd7n9VTLDRRNzJ,Striver
Merge Intervals,https://www.youtube.com/watch?v=2JzRBPFYbKE&list=PLgUwDviBIf0rPG3Ictpu74YWBQ1CaBkm2&index=6,Striver
Insert Interval,https://youtu.be/xxRE-46OCC8?si=a7aPuIw16zDx2lAa,Striver
Length of Last Word,https://www.youtube.com/watch?v=KT9rltZTybQ,NeetCode
Rotate List,https://youtu.be/uT7YI7XbTY8?si=ZaChW3a68c_v54Is,Striver
Unique Paths,https://www.youtube.com/watch?v=sdE0A2Oxofw,Striver
Unique Paths II,https://www.youtube.com/watch?v=TmhpgXScLyY,Striver
Minimum Path Sum,https://youtu.be/_rgTlyky1uQ,Striver
Plus One,https://www.youtube.com/watch?v=jIaA8boiG1s,NeetCode
Add Binary,https://www.youtube.com/watch?v=gl_6rVkbrHI,CodeStoryWithMIK
Sqrt(x),https://youtu.be/Bsv3FPUX_BA,Striver
Climbing Stairs,https://youtu.be/mLfjzJsN8us,Striver
Edit Distance,https://youtu.be/fJaKO8FbDdo,Striver
Set Matrix Zeroes,https://youtu.be/N0MgLvceX7M,Striver
Search a 2D Matrix,https://youtu.be/ZYpYur0znng,Striver
Sort Colors,https://youtu.be/tp8JIuCXBaU,Striver
Minimum Window Substring,https://youtu.be/WJaij9ffOIY?si=-xnsWIH84zWU0ICd,Striver
Subsets,https://www.youtube.com/watch?v=rYkfBRtMJr8&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=52,Striver
Word Search,https://www.youtube.com/watch?v=pfiQ_PS1g8E,NeetCode
Search in Rotated Sorted Array II,https://youtu.be/w2G2W8l__pc,Striver
Remove Duplicates from Sorted List,https://www.youtube.com/watch?v=p10f-VpO4nE,NeetCode
Largest Rectangle in Histogram,https://youtu.be/Bzat9vgD0fs?si=DiBlLejXcr6EJoyB,Striver
Partition List,https://www.youtube.com/watch?v=KT1iUciJr4g,NeetCode
Merge Sorted Array,https://youtu.be/n7uwj04E0I4,Striver
Subsets II,https://www.youtube.com/watch?v=RIn3gOkbhQE&list=PLgUwDviBIf0p4ozDR_kJJkONnb1wdx2Ma&index=53,Striver
Decode Ways,https://www.youtube.com/watch?v=6aEyTjOwlJU,NeetCode
Reverse Linked List II,https://www.youtube.com/watch?v=bRZ_Fy4zRRY,CodeStoryWithMIK
Binary Tree Inorder Traversal,https://youtu.be/Z_NEgBgbRVI,Striver
Interleaving String,https://www.youtube.com/watch?v=3Rw3p9LrgvE,NeetCode
Validate Binary Search Tree,https://youtu.be/f-sj7I5oXEI,Striver
Recover Binary Search Tree,https://youtu.be/ZWGW7FminDM,Striver
Same Tree,https://youtu.be/BhuvF_-PWS0,Striver
Symmetric Tree,https://youtu.be/nKggiEpBE,Striver
Binary Tree Level Order Traversal,https://youtu.be/EoAsWbO7sqg,Striver
Binary Tree Zigzag Level Order Traversal,https://youtu.be/3OXWEdlIGl4,Striver
Maximum Depth of Binary Tree,https://youtu.be/eD3tmO66aBA,Striver
Construct Binary Tree from Preorder and Inorder Traversal,https://youtu.be/aZNaLrVebKQ,Striver
Construct Binary Tree from Inorder and Postorder Traversal,https://youtu.be/LgLRTaEMRVc,Striver
Binary Tree Level Order Traversal II,,
Balanced Binary Tree,https://youtu.be/Yt50Jfbd8Po,Striver
Path Sum,,
Flatten Binary Tree to Linked List,https://youtu.be/sWf7k1x9XR4,Striver
Distinct Subsequences,https://youtu.be/nVG7eTiD2bY,Striver
Best Time to Buy and Sell Stock,https://youtu.be/excAOvwF_Wk,Striver
Best Time to Buy and Sell Stock II,https://youtu.be/nGJmxkUJQGs,Striver
Best Time to Buy and Sell Stock III,https://youtu.be/-uQGzhYj8BQ,Striver
Binary Tree Maximum Path Sum,https://youtu.be/WszrfSwMz58,Striver
Valid Palindrome,https://www.youtube.com/watch?v=twuC1F6gLI8&list=PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9&index=4,Striver
Word Ladder,https://youtu.be/tRPda0rcf8E,Striver
Longest Consecutive Sequence,https://youtu.be/oO5uLE7EUlM,Striver
Sum Root to Leaf Numbers,https://www.youtube.com/watch?v=KTwkq-MsJDw,CodeStoryWithMIK
Surrounded Regions,https://youtu.be/BtdgAys4yMk,Striver
Palindrome Partitioning,https://youtu.be/_H8V5hJUGd0,Striver
Clone Graph,https://www.youtube.com/watch?v=7Y2i3irFwc4,NeetCode
Gas Station,https://www.youtube.com/watch?v=lJwbPZGo05A,NeetCode
Single Number,https://youtu.be/bYWLJb3vCWY?t=1369,Striver
Copy List with Random Pointer,https://youtu.be/q570bKdrnlw?si=epZtpWvtNwuTf23o,Striver
Word Break,https://www.youtube.com/watch?v=Sx9NNgInc3A,NeetCode
Linked List Cycle,https://youtu.be/wiOo4DC5GGA?si=zagt6O6tFXc4_3cx,Striver
Linked List Cycle II,https://youtu.be/2Kd0KKmmHFc?si=7UreDPRjRvapeVB0,Striver
Reorder List,https://www.youtube.com/watch?v=S5bfdUTrKLM,NeetCode
Binary Tree Postorder Traversal,https://youtu.be/2YBhNLodD8Q,Striver
LRU Cache,https://www.youtube.com/watch?v=7ABFKPK2hD4,NeetCode
Insertion Sort List,https://www.youtube.com/watch?v=Kk6mXAzqX3Y,NeetCode
Sort List,https://youtu.be/8ocB7a_c-Cc?si=Gv-Y8q8-WyARoV35,Striver
Evaluate Reverse Polish Notation,https://www.youtube.com/watch?v=iu0082c4HDE,NeetCode
Reverse Words in a String,,
Maximum Product Subarray,https://www.youtube.com/watch?v=lXVy6YWFcRM,NeetCode
Find Minimum in Rotated Sorted Array,https://youtu.be/nhEMDKMB44g,Striver
Min Stack,https://youtu.be/NdDIaH91P0g?si=4_Jbsq5trFvfSdUY,Striver
Find Peak Element,https://youtu.be/cXxmbemS6XM,Striver
Two Sum II - Input Array Is Sorted,https://www.youtube.com/watch?v=cQ1Oz4ckceM,NeetCode
Majority Element,https://youtu.be/nP_ns3uSh80,Striver
Best Time to Buy and Sell Stock IV,https://youtu.be/IV1dHbk5CDc,Striver
Rotate Array,https://youtu.be/wvcQg43_V8U?t=485,Striver
Reverse Bits,https://www.youtube.com/watch?v=UcoN6UjAI64,NeetCode
Number of 1 Bits,https://www.youtube.com/watch?v=5Km3utixwZs,NeetCode
House Robber,https://www.youtube.com/watch?v=GrMBfJNk_NY,Striver
Binary Tree Right Side View,https://youtu.be/KV4mRzTjlAk,Striver
Number of Islands,https://www.youtube.com/watch?v=muncqlKJrH0&list=PLgUwDviBIf0oE3gA41TKO2H5bHpPd7fzn&index=8,Striver
Happy Number,https://www.youtube.com/watch?v=ljz85bxOYJ0,NeetCode
Remove Linked List Elements,https://www.youtube.com/watch?v=JI71sxtHTng,NeetCode
Count Primes,https://youtu.be/g5Fuxn_AvSk?si=fv6Q-Po7wrMW0a5n,Striver
Isomorphic Strings,,
Reverse Linked List,https://youtu.be/D2vI2DNJGd8?si=RCaLSx01qR21IBdh,Striver
Course Schedule,https://youtu.be/WAOfKpxYHR8,Striver
Implement Trie (Prefix Tree),https://www.youtube.com/watch?v=dBGUmUQhjaM&list=PLgUwDviBIf0pcIDCZnxhv0LkHf5KzG9zp,Striver
Minimum Size Subarray Sum,https://www.youtube.com/watch?v=aYqYMIqZx5s,NeetCode
Course Schedule II,https://youtu.be/WAOfKpxYHR8,Striver
Design Add and Search Words Data Structure,https://www.youtube.com/watch?v=wyUO7Oq9uS4,CodeStoryWithMIK
Word Search II,https://www.youtube.com/watch?v=asbcE9mZz_U,NeetCode
House Robber II,https://www.youtube.com/watch?v=3WaxQMELSkw,Striver
Kth Largest Element in an Array,https://www.youtube.com/watch?v=XEmy13g1Qxc,NeetCode
Contains Duplicate,https://www.youtube.com/watch?v=3OamzN90kPg,NeetCode
Contains Duplicate II,https://www.youtube.com/watch?v=ypn0aZ0nrL4,NeetCode
Maximal Square,https://www.youtube.com/watch?v=6X7Ha2PrDmM,NeetCode
Count Complete Tree Nodes,https://youtu.be/u-yWemKGWO0,Striver
Implement Stack using Queues,https://youtu.be/tqQ5fTamIN4?si=ofLt8Zt1ZvhikZ6w,Striver
Invert Binary Tree,https://www.youtube.com/watch?v=Ol7uNzxnv18,NeetCode
Kth Smallest Element in a BST,https://youtu.be/9TJYWh0adfk,Striver
Power of Two,https://youtu.be/nttpF8kwgd4?si=x9o8PsYaA2XVZ9rV,Striver
Implement Queue using Stacks,https://youtu.be/tqQ5fTamIN4?si=ofLt8Zt1ZvhikZ6w,Striver
Palindrome Linked List,https://youtu.be/lRY_G-u_8jk?si=BpM8hRYvXSYyjl-G,Striver
Lowest Common Ancestor of a Binary Search Tree,https://youtu.be/cX_kPV_foZc,Striver
Lowest Common Ancestor of a Binary Tree,https://youtu.be/_-QHfMDde90,Striver
Product of Array Except Self,https://www.youtube.com/watch?v=bNvIQI2wAjk,NeetCode
Sliding Window Maximum,https://youtu.be/NwBvene4Imo?si=eU1PY-bcQfk5wdog,Striver
Valid Anagram,https://www.youtube.com/watch?v=9UtInBqnCgA,NeetCode
Meeting Rooms,,
Meeting Rooms II,https://www.youtube.com/watch?v=zKSDKQ-ifmI,CodeStoryWithMIK
Graph Valid Tree,https://www.youtube.com/watch?v=bXsU2B7-NK8,NeetCode
Ugly Number,https://www.youtube.com/watch?v=M0Zay1Qr9ws,NeetCode
Missing Number,https://www.youtube.com/watch?v=WnPLSRLSANE,NeetCode
Alien Dictionary,https://youtu.be/U3N_je7tWAs,Striver
Encode and Decode Strings,https://www.youtube.com/watch?v=B1k_sxOSgv8,NeetCode
Perfect Squares,https://www.youtube.com/watch?v=HLZLwjzIVGo,NeetCode
Move Zeroes,https://youtu.be/wvcQg43_V8U?t=1633,Striver
Find the Duplicate Number,https://www.youtube.com/watch?v=wjYnzkAhcNk,NeetCode
Find Median from Data Stream,https://www.youtube.com/watch?v=itmhHWaHupI,NeetCode
Serialize and Deserialize Binary Tree,https://youtu.be/-YbXySKJsX8,Striver
Longest Increasing Subsequence,https://youtu.be/on2hvxBXJH4,Striver
Best Time to Buy and Sell Stock with Cooldown,https://youtu.be/IGIe46xw3YY,Striver
Burst Balloons,https://youtu.be/Yz4LlDSlkns,Striver
Coin Change,https://youtu.be/myPeWb3Y68A,Striver
Number of Connected Components in an Undirected Graph,https://www.youtube.com/watch?v=8f1XPm4WOUc,NeetCode
Odd Even Linked List,https://youtu.be/qf6qp7GzD5Q?si=JozAyXUdT8EJMSCQ,Striver
Longest Increasing Path in a Matrix,https://www.youtube.com/watch?v=wCc_nd-GiEc,NeetCode
Reconstruct Itinerary,https://www.youtube.com/watch?v=ZyB5qyp9izA,NeetCode
Counting Bits,https://www.youtube.com/watch?v=RyBM56RIWrM,NeetCode
Longest Substring with At Most K Distinct Characters,https://youtu.be/teM9ZsVRQyc?si=Kh0_u6aCkkBU3Q33,Striver
Integer Break,,
Reverse String,https://www.youtube.com/watch?v=_d0T_2Lk2qA,NeetCode
Reverse Vowels of a String,,
Top K Frequent Elements,https://www.youtube.com/watch?v=YPTqKIgVk-k,NeetCode
Design Twitter,https://www.youtube.com/watch?v=pNichitDD2E,NeetCode
Valid Perfect Square,https://www.youtube.com/watch?v=Cg_wWPHJ2Sk,NeetCode
Sum of Two Integers,https://www.youtube.com/watch?v=gVUrDV4tZfY,NeetCode
Combination Sum IV,https://www.youtube.com/watch?v=dw2nMCxG0ik,NeetCode
Ransom Note,,
First Unique Character in a String,https://www.youtube.com/watch?v=vqLiP9cdDLA,CodeStoryWithMIK
Is Subsequence,https://www.youtube.com/watch?v=99RVfqklbCE,NeetCode
Evaluate Division,https://www.youtube.com/watch?v=C6cm6IvqmyA,CodeStoryWithMIK
Frog Jump,https://youtu.be/EgG3jsGoPvQ,Striver
Sum of Left Leaves,https://www.youtube.com/watch?v=DOyWdDRzoS4,CodeStoryWithMIK
Split Array Largest Sum,https://www.youtube.com/watch?v=YUF3_eBdzsk,NeetCode
Third Maximum Number,,
Add Strings,,
Partition Equal Subset Sum,https://www.youtube.com/watch?v=7win3dcgo3k,Striver
Pacific Atlantic Water Flow,https://www.youtube.com/watch?v=s-VkcjHqkGI,NeetCode
Longest Repeating Character Replacement,https://www.youtube.com/watch?v=gqXU1UyA8pk,NeetCode
Non-overlapping Intervals,https://www.youtube.com/watch?v=nONCGxWoUfM,NeetCode
Path Sum III,,
Find All Anagrams in a String,,
Find All Duplicates in an Array,,
Find All Numbers Disappeared in an Array,,
Delete Node in a BST,https://youtu.be/kouxiP_H5WE,Striver
Repeated Substring Pattern,,
Island Perimeter,https://www.youtube.com/watch?v=fISIuAFRM2s,NeetCode
Max Consecutive Ones,,
Reverse Pairs,https://youtu.be/0e4bZaP3MDI,Striver
Target Sum,https://www.youtube.com/watch?v=b3GD8263-PQ,Striver
Fibonacci Number,https://www.youtube.com/watch?v=kvRjNm4rVBE&list=PLgUwDviBIf0rGlzIn_7rsaR2FQ5e6ZOL9&index=5,Striver
Find Bottom Left Tree Value,,
Longest Palindromic Subsequence,https://youtu.be/6i_T5kkfv4A,Striver
Coin Change II,https://www.youtube.com/watch?v=HgyouUi11zk,Striver
Detect Capital,,
Continuous Subarray Sum,https://www.youtube.com/watch?v=OKcrLfR-8mE,NeetCode
Contiguous Array,,
Convert BST to Greater Tree,,
Reverse String II,,
Diameter of Binary Tree,https://youtu.be/Rezetez59Nk,Striver
Subarray Sum Equals K,https://www.youtube.com/watch?v=xvNwoz-ufXA&list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz&index=32,Striver
Binary Tree Tilt,,
Permutation in String,https://www.youtube.com/watch?v=UbyhOgBN834,NeetCode
Subtree of Another Tree,https://www.youtube.com/watch?v=E36O5SWp-LE,NeetCode
Shortest Unsorted Continuous Subarray,,
Can Place Flowers,,
Valid Triangle Number,,
Task Scheduler,https://www.youtube.com/watch?v=s8p8ukQsGeU,NeetCode
Design Circular Queue,https://www.youtube.com/watch?v=aBbsfn863oA,NeetCode
Maximum Product of Three Numbers,,
Palindromic Substrings,https://www.youtube.com/watch?v=4RACzI5-du8,NeetCode
Find Duplicate Subtrees,https://www.youtube.com/watch?v=kn0Z5_qPPzY,NeetCode
Robot Return to Origin,,
Binary Tree Maximum Width,https://youtu.be/ZbybYvcVLks,Striver
Non-decreasing Array,,
Number of Longest Increasing Subsequence,https://youtu.be/cKVl1TFdNXg,Striver
Valid Parenthesis String,https://youtu.be/cHT6sG_hUZI?si=XRHeyh7jOaLaTy3g,Striver
Valid Palindrome II,https://www.youtube.com/watch?v=JrxRYBwG6EI,NeetCode
Redundant Connection,https://www.youtube.com/watch?v=FXWRE67PLL0,NeetCode
Longest Univalue Path,,
Max Area of Island,https://www.youtube.com/watch?v=iJGr1OtmH0c,NeetCode
Degree of an Array,,
Insert into a Binary Search Tree,https://youtu.be/FiFiNvM29ps,Striver
Kth Largest Element in a Stream,https://www.youtube.com/watch?v=itmhHWaHupI,NeetCode
Binary Search,https://youtu.be/MHf6awe89xw,Striver
Design HashMap,https://www.youtube.com/watch?v=cNWsgbKwwoU,NeetCode
Subarray Product Less Than K,,
Best Time to Buy and Sell Stock with Transaction Fee,https://youtu.be/k4eK-vEmnKg,Striver
Find K-th Smallest Pair Distance,,
Find Pivot Index,https://www.youtube.com/watch?v=u89i60lYx8U,NeetCode
Split Linked List in Parts,https://www.youtube.com/watch?v=-OTlqdrxrVI,NeetCode
Daily Temperatures,https://www.youtube.com/watch?v=cTBiBSnjO3c,NeetCode
Delete and Earn,https://www.youtube.com/watch?v=7FCemBxvGw0,NeetCode
Cherry Pickup,,
Network Delay Time,https://www.youtube.com/watch?v=EaphyqKU4PQ,NeetCode
Min Cost Climbing Stairs,https://www.youtube.com/watch?v=I4UR2T6Ro3w,NeetCode
Partition Labels,https://www.youtube.com/watch?v=B7m8UmZE-vw,NeetCode
Jewels and Stones,,
Swim in Rising Water,https://www.youtube.com/watch?v=9WYhuzn8hd8,CodeStoryWithMIK
Cheapest Flights Within K Stops,https://youtu.be/9XybHVqTHcQ,Striver
Binary Tree Pruning,,
Linked List Components,,
Sum of Distances in Tree,,
Longest Mountain in Array,,
Hand of Straights,https://www.youtube.com/watch?v=amnrMCVd2YI,NeetCode
Peak Index in a Mountain Array,,
Car Fleet,https://www.youtube.com/watch?v=Pr6T-3yB9RM,NeetCode
Score of Parentheses,,
Koko Eating Bananas,https://youtu.be/qyfekrNni90,Striver
Middle of the Linked List,https://youtu.be/7LjQ57RqgEc?si=ir_rRDio38rhamU_,Striver
Monotonic Array,,
Fruit Into Baskets,https://www.youtube.com/watch?v=QBi5_btsse4,CodeStoryWithMIK
Sum of Subarray Minimums,,
Minimum Falling Path Sum,,
Knight Dialer,,
Valid Mountain Array,,
Check Completeness of a Binary Tree,https://www.youtube.com/watch?v=olbiZ-EOSig,NeetCode
Binary Tree Cameras,,
K Closest Points to Origin,https://www.youtube.com/watch?v=rI2EBUEMfTk,NeetCode
Subarray Sums Divisible by K,,
Squares of a Sorted Array,https://www.youtube.com/watch?v=FPCZsG_AkUg,NeetCode
Longest Turbulent Subarray,,
Distribute Coins in Binary Tree,,
Unique Paths III,,
Time Based Key-Value Store,https://www.youtube.com/watch?v=fu2cD_6E8Hw,NeetCode
Vertical Order Traversal of a Binary Tree,https://youtu.be/q_a6lpbKJdw,Striver
Subarrays with K Different Integers,,
Rotting Oranges,https://www.youtube.com/watch?v=yf3oUhkvqA0,Striver
Max Consecutive Ones III,https://youtu.be/3E4JBHSLpYk?si=SoOW64pP6otEKxBw,Striver
Capacity to Ship Packages Within D Days,https://youtu.be/MG-Ac4TAvTY,Striver
Next Greater Node In Linked List,,
Number of Enclaves,https://youtu.be/rxKcepXQgU4,Striver
Divisor Game,,
Longest Arithmetic Subsequence,,
Last Stone Weight,,
Greatest Common Divisor of Strings,https://www.youtube.com/watch?v=i5I_wrbUdzM,NeetCode
Lowest Common Ancestor of Deepest Leaves,,
Longest Common Subsequence,https://youtu.be/-zI4mrF2Pb4,Striver
Remove Zero Sum Consecutive Nodes from Linked List,,
Convert Binary Number in a Linked List to Integer,,
Deepest Leaves Sum,,
Jump Game III,,
Sum of Nodes with Even-Valued Grandparent,,
Delete Leaves With a Given Value,,
Maximum Sum BST in Binary Tree,,
Maximum Points You Can Obtain from Cards,https://www.youtube.com/watch?v=TsA4vbtfCvo,NeetCode
Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit,,
Count Good Nodes in Binary Tree,https://www.youtube.com/watch?v=7cp5imvDzl4,NeetCode
Design Browser History,https://www.youtube.com/watch?v=i1G-kKnBu8k,NeetCode
Delete N Nodes After M Nodes of a Linked List,,
Running Sum of 1d Array,,
Kth Missing Positive Number,https://youtu.be/uZ0N_hZpyps,Striver
Min Cost to Connect All Points,https://www.youtube.com/watch?v=f7JOBJIC-NA,NeetCode
Design Parking System,,
Merge In Between Linked Lists,,
Maximum Erasure Value,,
Merge Strings Alternately,,
Minimum Interval to Include Each Query,,
Merge Triplets to Form Target Triplet,https://www.youtube.com/watch?v=kShkQLQZ9K4,NeetCode
Detect Squares,https://www.youtube.com/watch?v=bahebearr6k,NeetCode
Reverse Nodes in Even Length Groups,,
Delete the Middle Node of a Linked List,https://youtu.be/ePpV-_pfOeI?si=Au9GsZkVO57j6SiN,Striver
Maximum Twin Sum of a Linked List,https://www.youtube.com/watch?v=doj95MelfSA,NeetCode
Merge Nodes in Between Zeros,,
Double a Number Represented as a Linked List,,`;

// Correct CSV line parser — handles quoted fields with commas inside
function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { current += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else current += ch;
  }
  result.push(current);
  return result;
}

async function main() {
  await mongoose.connect(process.env.DB_CONNECT_STRING);
  console.log('✅ Connected to MongoDB\n');

  const lines = CSV_DATA.split('\n').map(l => l.trim()).filter(Boolean);
  console.log(`📋 Parsed ${lines.length} rows from embedded CSV\n`);

  const videos = lines
    .map(line => {
      const [title, url, author] = parseCSVLine(line);
      return {
        title: (title || '').trim(),
        url: (url || '').trim(),
        author: (author || '').trim(),
      };
    })
    .filter(v => v.title && v.url);

  console.log(`🎬 ${videos.length} videos to add (rows with empty URLs skipped)\n`);

  let updated = 0;
  let notFound = 0;
  let failed = 0;
  const missingTitles = [];

  for (const item of videos) {
    try {
      const problem = await Problem.findOne({ title: item.title });
      if (!problem) {
        notFound++;
        missingTitles.push(item.title);
        continue;
      }

      // Replace existing YouTube entries with the curated one; preserve other types
      const nonYoutube = (problem.editorialResources || []).filter(r => r.type !== 'youtube');
      problem.editorialResources = [
        ...nonYoutube,
        {
          type: 'youtube',
          url: item.url,
          title: `${item.title} — ${item.author}`,
          author: item.author,
        },
      ];

      await problem.save();
      updated++;
      if (updated % 25 === 0) console.log(`   ✅ ${updated} videos added…`);
    } catch (err) {
      console.error(`❌ ${item.title}: ${err.message}`);
      failed++;
    }
  }

  console.log('\n' + '─'.repeat(60));
  console.log(`🎉 Done`);
  console.log(`   ✅ Videos added:       ${updated}`);
  console.log(`   ⚠️  Problem not in DB:  ${notFound}`);
  console.log(`   ❌ Failed:             ${failed}`);

  if (missingTitles.length > 0) {
    console.log(`\n   Problems in CSV but not found in your DB:`);
    missingTitles.slice(0, 30).forEach(t => console.log(`      - "${t}"`));
    if (missingTitles.length > 30) {
      console.log(`      ... and ${missingTitles.length - 30} more`);
    }
  }

  process.exit(0);
}

if (require.main === module) {
  main().catch(e => { console.error(e); process.exit(1); });
}