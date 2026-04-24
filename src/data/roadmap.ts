export type RoadmapTrack = {
  title: string;
  description: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  topics: string[];
};

export const dsaTracks: RoadmapTrack[] = [
  {
    title: "DSA Foundations",
    level: "Beginner",
    description:
      "Build the core problem-solving base first so later topics feel connected instead of random.",
    topics: [
      "Algorithm analysis: time complexity, space complexity, Big O, Big Omega, Big Theta",
      "Arrays and strings",
      "Prefix sums and difference arrays",
      "Two pointers",
      "Sliding window",
      "Matrix traversal",
      "Recursion basics",
      "Hashing and frequency maps",
      "Stacks and queues",
      "Linked lists",
      "Basic searching and sorting",
    ],
  },
  {
    title: "Problem Solving Patterns",
    level: "Intermediate",
    description:
      "Once the basics are stable, focus on recurring patterns that appear in interviews and competitive problem solving.",
    topics: [
      "Binary search on answers",
      "Merge sort and quick sort intuition",
      "Trees: traversals, BST, height, diameter, LCA",
      "Heaps and priority queues",
      "Greedy algorithms",
      "Backtracking and recursion trees",
      "Graphs: BFS, DFS, cycle detection",
      "Topological sorting",
      "Disjoint set union",
      "Shortest path basics: Dijkstra and BFS on unweighted graphs",
      "Dynamic programming basics: memoization and tabulation",
    ],
  },
  {
    title: "Advanced DSA Mastery",
    level: "Advanced",
    description:
      "These topics help with high-level interviews, strong contest problem solving, and performance-focused engineering thinking.",
    topics: [
      "Advanced dynamic programming patterns",
      "Trie and prefix-based problems",
      "Segment tree and Fenwick tree",
      "Sparse table and range queries",
      "Graph algorithms: MST, Floyd-Warshall, Bellman-Ford",
      "Strongly connected components",
      "Bit manipulation and bitmask DP",
      "String algorithms: KMP, Rabin-Karp, Z algorithm",
      "Monotonic stack and monotonic queue",
      "Advanced greedy proofs",
      "Amortized analysis and complexity tradeoffs",
    ],
  },
];

export const coreCsTracks: RoadmapTrack[] = [
  {
    title: "Core CS Foundations",
    level: "Beginner",
    description:
      "These are the concepts every serious computer science learner should understand before interviews or system design discussions.",
    topics: [
      "Computer organization basics: CPU, memory, cache, storage",
      "Number systems and binary representation",
      "Programming paradigms and OOP basics",
      "Introduction to operating systems",
      "Processes and threads basics",
      "Database fundamentals and ER modeling",
      "SQL essentials and normalization overview",
      "Computer networks basics: IP, TCP, UDP, HTTP, DNS",
      "How the web works from browser to server",
    ],
  },
  {
    title: "Interview-Focused Core CS",
    level: "Intermediate",
    description:
      "This layer is where conceptual knowledge turns into interview answers and real engineering judgment.",
    topics: [
      "Operating system scheduling and synchronization",
      "Deadlocks, paging, segmentation, virtual memory",
      "DBMS transactions, ACID, indexing, joins, locking",
      "Normalization, denormalization, query optimization",
      "Networking models: OSI and TCP/IP",
      "Routing, switching, NAT, load balancers",
      "HTTP methods, status codes, cookies, sessions, JWT",
      "OOP principles: encapsulation, inheritance, polymorphism, abstraction",
      "Basic system design vocabulary",
    ],
  },
  {
    title: "Advanced Core CS",
    level: "Advanced",
    description:
      "These topics deepen your understanding for backend engineering, senior-level interviews, and system architecture.",
    topics: [
      "Concurrency control and distributed systems basics",
      "Caching strategies and consistency tradeoffs",
      "CAP theorem and replication basics",
      "System design: scalability, sharding, queues, rate limiting",
      "Compiler phases and language processing overview",
      "Memory hierarchy and performance bottlenecks",
      "File systems and storage concepts",
      "Reliability, observability, fault tolerance",
      "Security fundamentals in backend and networked systems",
    ],
  },
];

export const fullRoadmapPhases = [
  {
    phase: "Phase 1",
    title: "Programming Basics",
    goals: [
      "Learn one beginner-friendly language well",
      "Write loops, conditions, functions, and small projects confidently",
      "Understand how code executes step by step",
    ],
  },
  {
    phase: "Phase 2",
    title: "Web and Development Tools",
    goals: [
      "Learn Git, terminal basics, and editor workflow",
      "Pick up HTML, CSS, and JavaScript if you want web development",
      "Build projects consistently while documenting what you learn",
    ],
  },
  {
    phase: "Phase 3",
    title: "DSA and Problem Solving",
    goals: [
      "Cover arrays to graphs in a structured order",
      "Practice dry runs, pattern recognition, and debugging",
      "Build the habit of comparing brute-force and optimized approaches",
    ],
  },
  {
    phase: "Phase 4",
    title: "Core CS",
    goals: [
      "Study OS, DBMS, CN, OOP, and system basics",
      "Connect theoretical concepts with real software behavior",
      "Prepare for interviews and stronger project decisions",
    ],
  },
  {
    phase: "Phase 5",
    title: "Advanced Direction",
    goals: [
      "Choose a path such as frontend, backend, data science, AI, or cloud",
      "Build deeper projects in one specialization",
      "Revise DSA and core CS continuously while specializing",
    ],
  },
];
