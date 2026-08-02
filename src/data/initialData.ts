import { NoteItem, StudyGroup, PeerTutor, ChatChannel, ChatMessage, FlashcardDeck, UserProfile, TutoringBooking } from '../types';

export const INITIAL_USER: UserProfile = {
  name: "Alex Rivera",
  major: "Computer Science & Data Science",
  university: "Stanford University",
  year: "Junior (Class of '26)",
  streakDays: 14,
  totalStudyHours: 84.5,
  xpPoints: 3420,
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250",
  email: "alex.rivera@stanford.edu",
  enrolledCourses: ["CS101", "MATH301", "BIO202", "PHYS150"]
};

export const INITIAL_NOTES: NoteItem[] = [
  {
    id: "note-1",
    title: "Graph Algorithms & Dijkstra's Shortest Path Deep Dive",
    course: "CS101",
    courseName: "Data Structures & Algorithms",
    author: "Elena Rostova",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    date: "Yesterday",
    tags: ["Algorithms", "Dijkstra", "Graphs", "Midterm Review"],
    content: `# CS101: Graph Algorithms Overview

## 1. Dijkstra's Algorithm
Dijkstra's algorithm finds the shortest path from a single source node to all other nodes in a weighted graph with non-negative edge weights.

### Key Characteristics:
* **Time Complexity:** O((V + E) log V) using a Binary Min-Heap Priority Queue.
* **Space Complexity:** O(V) for storing distances and visited set.
* **Greedy Strategy:** At each step, selects the unvisited node with the smallest distance estimation.

\`\`\`python
import heapq

def dijkstra(graph, start):
    distances = {node: float('infinity') for node in graph}
    distances[start] = 0
    pq = [(0, start)]
    
    while pq:
        current_dist, u = heapq.heappop(pq)
        
        if current_dist > distances[u]:
            continue
            
        for neighbor, weight in graph[u].items():
            distance = current_dist + weight
            if distance < distances[neighbor]:
                distances[neighbor] = distance
                heapq.heappush(pq, (distance, neighbor))
                
    return distances
\`\`\`

## 2. A* Search vs Dijkstra
* A* uses a heuristic function h(n) to guide search toward the goal node.
* Function evaluation: f(n) = g(n) + h(n).
* If h(n) is admissible (never overestimates real cost), A* is guaranteed optimal.`,
    summary: "Comprehensive guide to Dijkstra's algorithm, priority queue implementation, greedy properties, and comparison with A* heuristic search.",
    keyTakeaways: [
      "Dijkstra requires non-negative edge weights to guarantee correctness.",
      "Binary Min-Heap yields O((V+E) log V) runtime complexity.",
      "A* search enhances Dijkstra by adding an admissible heuristic h(n)."
    ],
    likes: 142,
    downloads: 89,
    isLiked: true,
    fileType: 'md',
    aiGeneratedQuiz: [
      {
        id: "q1",
        question: "What is the time complexity of Dijkstra's algorithm with a binary min-heap?",
        options: ["O(V^2)", "O((V + E) log V)", "O(V * E)", "O(E log E)"],
        answerIndex: 1,
        explanation: "Using a binary min-heap allows extract-min in O(log V) time, yielding O((V + E) log V) overall complexity."
      },
      {
        id: "q2",
        question: "Why does standard Dijkstra fail on graphs with negative edge weights?",
        options: [
          "Priority queue crashes on negative numbers",
          "Once a node is marked visited, Dijkstra assumes its shortest path is final and won't re-evaluate lower negative paths",
          "It takes infinite memory",
          "Graph cannot be represented as adjacency list"
        ],
        answerIndex: 1,
        explanation: "Dijkstra's greedy choice assumes adding positive edges never decreases path length. Negative edges violate this assumption."
      }
    ],
    comments: [
      {
        id: "c1",
        author: "Marcus Chen",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
        text: "The Python snippet saved me during the midterm prep! Super clear explanations.",
        date: "2 hours ago",
        likes: 12
      }
    ]
  },
  {
    id: "note-2",
    title: "Cellular Respiration & Krebs Cycle Step-by-Step Flowchart",
    course: "BIO202",
    courseName: "Cellular & Molecular Biology",
    author: "David Kim",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    date: "3 days ago",
    tags: ["Biology", "Krebs Cycle", "ATP", "Metabolism"],
    content: `# Bio 202: Cellular Respiration Breakdown

Cellular respiration converts biochemical energy from nutrients into ATP.

## 4 Main Stages:
1. **Glycolysis** (Cytosol): 1 Glucose -> 2 Pyruvate + 2 NADH + 2 Net ATP.
2. **Pyruvate Oxidation** (Mitochondrial Matrix): 2 Pyruvate -> 2 Acetyl-CoA + 2 NADH + 2 CO2.
3. **Krebs / Citric Acid Cycle** (Matrix): 2 Acetyl-CoA -> 6 NADH + 2 FADH2 + 2 ATP + 4 CO2.
4. **Oxidative Phosphorylation** (Inner Membrane): Chemiosmosis generates ~28-32 ATP via ATP Synthase.

### ATP Yield Breakdown
Total net theoretical yield per glucose molecule: **30 to 32 ATP**.`,
    summary: "Detailed biochemical breakdown of Glycolysis, Pyruvate Oxidation, Citric Acid Cycle, and Electron Transport Chain.",
    keyTakeaways: [
      "Glycolysis occurs in cytosol and does NOT require Oxygen (anaerobic).",
      "Krebs cycle produces the majority of electron carriers (NADH and FADH2).",
      "ATP Synthase drives chemiosmosis using proton gradient across inner mitochondrial membrane."
    ],
    likes: 98,
    downloads: 64,
    fileType: 'doc',
    aiGeneratedQuiz: [
      {
        id: "q-bio-1",
        question: "Where in the cell does Glycolysis take place?",
        options: ["Mitochondrial Matrix", "Inner Mitochondrial Membrane", "Cytosol", "Nucleus"],
        answerIndex: 2,
        explanation: "Glycolysis occurs in the cell cytosol prior to entering the mitochondria."
      }
    ],
    comments: []
  },
  {
    id: "note-3",
    title: "Multivariable Calculus: Multivariable Integration & Stokes' Theorem",
    course: "MATH301",
    courseName: "Multivariable Calculus & Linear Algebra",
    author: "Sophia Taylor",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    date: "4 days ago",
    tags: ["Calculus", "Stokes Theorem", "Vector Calculus", "Integrals"],
    content: `# MATH 301: Vector Calculus Theorems

## Green's, Stokes', and Divergence Theorems

### 1. Stokes' Theorem
Relates line integral of vector field F over boundary curve C to surface integral of curl(F) over surface S:

$$\oint_{\partial S} \mathbf{F} \cdot d\mathbf{r} = \iint_S (\nabla \times \mathbf{F}) \cdot d\mathbf{S}$$

### 2. Divergence Theorem (Gauss)
Relates flux through closed surface S to volume integral of divergence of F:

$$\iint_{\partial V} \mathbf{F} \cdot d\mathbf{S} = \iiint_V (\nabla \cdot \mathbf{F}) dV$$`,
    summary: "Cheat sheet covering 3D Vector Calculus, Curl, Divergence, and surface integral shortcuts.",
    keyTakeaways: [
      "Stokes' Theorem is a 3D generalization of Green's Theorem.",
      "Divergence represents net flux per unit volume outward at a point.",
      "Always check curve orientation using Right Hand Rule."
    ],
    likes: 215,
    downloads: 180,
    fileType: 'pdf',
    comments: []
  }
];

export const INITIAL_STUDY_GROUPS: StudyGroup[] = [
  {
    id: "group-1",
    name: "CS101 Midterm Mastermind & LeetCode Sprint",
    course: "CS101",
    courseName: "Data Structures & Algorithms",
    description: "Weekly collaborative problem solving, mock coding interviews, and graph theory midterm review.",
    memberCount: 8,
    maxMembers: 10,
    schedule: "Tuesdays & Thursdays @ 6:00 PM PST",
    tags: ["Algorithms", "Python", "Exam Prep", "Live Code"],
    isPrivate: false,
    isJoined: true,
    location: "Gates Computer Science Rm 104 & Google Meet",
    meetingLink: "https://meet.google.com/abc-study-hub",
    members: [
      { id: "m1", name: "Alex Rivera", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", role: "leader", status: "online" },
      { id: "m2", name: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", role: "member", status: "studying" },
      { id: "m3", name: "Marcus Chen", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150", role: "member", status: "online" }
    ],
    resources: [
      { id: "r1", title: "Dijkstra Priority Queue Notes", url: "#", addedBy: "Elena", type: "pdf" },
      { id: "r2", title: "LeetCode Blind 75 Study Guide", url: "https://leetcode.com", addedBy: "Alex", type: "link" }
    ],
    messages: [
      { id: "msg-1", sender: "Elena Rostova", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150", text: "Hey everyone! Don't forget to review slide 14 on Bellman-Ford before tonight's meeting.", timestamp: "5:15 PM" },
      { id: "msg-2", sender: "Alex Rivera", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150", text: "Awesome! I've set up the whiteboard for tree traversals.", timestamp: "5:22 PM" }
    ]
  },
  {
    id: "group-2",
    name: "BIO202 Lab Partners & Pre-Med Circle",
    course: "BIO202",
    courseName: "Cellular & Molecular Biology",
    description: "Focusing on enzyme kinetics, PCR protocols, and microscope lab practical prep.",
    memberCount: 5,
    maxMembers: 8,
    schedule: "Mondays & Wednesdays @ 4:00 PM PST",
    tags: ["Biology", "Pre-Med", "Lab Prep"],
    isPrivate: false,
    isJoined: false,
    location: "Herrin Biological Sciences Library",
    meetingLink: "https://meet.google.com/bio-prep-hub",
    members: [
      { id: "m4", name: "David Kim", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150", role: "leader", status: "online" }
    ],
    resources: [],
    messages: []
  },
  {
    id: "group-3",
    name: "MATH301 Vector Calculus Homework Squad",
    course: "MATH301",
    courseName: "Multivariable Calculus",
    description: "Working through weekly problem sets on triple integrals and Stokes' Theorem.",
    memberCount: 6,
    maxMembers: 6,
    schedule: "Sundays @ 2:00 PM PST",
    tags: ["Math", "Calculus", "Problem Sets"],
    isPrivate: true,
    isJoined: false,
    location: "Green Library 2nd Floor Study Room B",
    members: [],
    resources: [],
    messages: []
  }
];

export const INITIAL_TUTORS: PeerTutor[] = [
  {
    id: "tutor-1",
    name: "Sarah Jenkins",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250",
    major: "Computer Science M.S.",
    rating: 4.98,
    reviewsCount: 42,
    coursesTaught: ["CS101", "MATH301"],
    hourlyRate: 0, // Volunteer peer tutor
    bio: "Teaching Assistant for CS101 with 3 years of peer tutoring experience. Passionate about making complex algorithm concepts intuitive through visual aids.",
    availability: ["Mon 3-5 PM", "Wed 4-7 PM", "Fri 1-4 PM", "Sat 10 AM-2 PM"],
    badges: ["Top Rated Tutor", "Verified TA", "100+ Hours"],
    verifiedStudent: true
  },
  {
    id: "tutor-2",
    name: "Dr. Liam Thorne (Peer Mentor)",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=250",
    major: "Bioengineering Senior",
    rating: 4.92,
    reviewsCount: 28,
    coursesTaught: ["BIO202", "PHYS150"],
    hourlyRate: 15,
    bio: "Pre-med student & researcher in cellular genomics. Specializing in organic chemistry & cellular biology breakdown for midterms.",
    availability: ["Tue 5-8 PM", "Thu 6-9 PM", "Sun 1-5 PM"],
    badges: ["Pre-Med Honors", "Lab Scholar"],
    verifiedStudent: true
  },
  {
    id: "tutor-3",
    name: "Maya Patel",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=250",
    major: "Applied Mathematics",
    rating: 5.0,
    reviewsCount: 35,
    coursesTaught: ["MATH301", "ECON110"],
    hourlyRate: 0,
    bio: "Math department tutor. I love helping students conquer linear algebra, calculus, and economic mathematical models step by step.",
    availability: ["Mon 10 AM-2 PM", "Wed 2-6 PM", "Fri 10 AM-1 PM"],
    badges: ["Math Olympiad Medalist", "Free Peer Tutor"],
    verifiedStudent: true
  }
];

export const INITIAL_BOOKINGS: TutoringBooking[] = [
  {
    id: "book-1",
    tutorId: "tutor-1",
    tutorName: "Sarah Jenkins",
    tutorAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=250",
    course: "CS101",
    date: "Tomorrow, Oct 24",
    timeSlot: "4:00 PM - 5:00 PM PST",
    topic: "Dynamic Programming & Memoization Review",
    status: "upcoming",
    meetingUrl: "https://meet.google.com/studyhub-tutoring-sarah"
  }
];

export const INITIAL_CHANNELS: ChatChannel[] = [
  {
    id: "channel-ai",
    name: "🤖 AI Tutor Assistant (24/7)",
    category: "general",
    unreadCount: 0,
    description: "Ask Gemini AI any academic question, request code debugging, or generate step-by-step math solutions."
  },
  {
    id: "channel-cs101",
    name: "# cs101-algorithms",
    course: "CS101",
    category: "courses",
    unreadCount: 2,
    description: "Discussion, debugging, and homework help for Data Structures & Algorithms."
  },
  {
    id: "channel-bio202",
    name: "# bio202-cell-biology",
    course: "BIO202",
    category: "courses",
    unreadCount: 0,
    description: "Genomics, cellular respiration, and lab practical Q&A."
  },
  {
    id: "channel-exam",
    name: "# midterm-exam-prep",
    category: "exam-prep",
    unreadCount: 1,
    description: "General exam strategies, study timetable sharing, and stress relief."
  }
];

export const INITIAL_CHAT_MESSAGES: Record<string, ChatMessage[]> = {
  "channel-ai": [
    {
      id: "ai-welcome",
      channelId: "channel-ai",
      senderName: "StudyHub AI Academic Assistant",
      senderAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=150",
      text: "Hello Alex! I am your 24/7 Academic AI Tutor powered by Gemini. Ask me to explain a concept, solve a complex equation, debug code, or generate custom practice quizzes!",
      timestamp: "Just now",
      isAi: true
    }
  ],
  "channel-cs101": [
    {
      id: "m-1",
      channelId: "channel-cs101",
      senderName: "Elena Rostova",
      senderAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
      text: "Can someone clarify why Breadth-First Search uses a Queue while Depth-First Search uses a Stack?",
      timestamp: "10:14 AM"
    },
    {
      id: "m-2",
      channelId: "channel-cs101",
      senderName: "Alex Rivera",
      senderAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
      text: "BFS explores level-by-level (FIFO), so a Queue ensures nodes discovered first are visited first. DFS explores as deep as possible down a branch (LIFO), which maps naturally to a Stack or function recursion!",
      timestamp: "10:18 AM",
      codeSnippet: {
        language: "python",
        code: "# BFS FIFO Queue Pattern\nfrom collections import deque\nqueue = deque([start_node])"
      }
    }
  ]
};

export const INITIAL_DECKS: FlashcardDeck[] = [
  {
    id: "deck-1",
    title: "CS101 Core Algorithms & Big-O",
    course: "CS101",
    description: "Key runtime complexities, data structures, and graph theory terminology for the midterm.",
    createdAt: "2 days ago",
    author: "Elena Rostova",
    cards: [
      { id: "c1", front: "What is the worst-case time complexity of QuickSort?", back: "O(n^2) when the pivot selection is bad (e.g., sorted array with first element pivot). Average is O(n log n).", mastered: false },
      { id: "c2", front: "What property must a Priority Queue satisfy?", back: "Each element has a priority. Elements with higher priority are dequeued before elements with lower priority.", mastered: true },
      { id: "c3", front: "What is the space complexity of Depth-First Search (DFS)?", back: "O(h) where h is the maximum depth of the recursion tree.", mastered: false }
    ]
  },
  {
    id: "deck-2",
    title: "BIO202 Cellular Organelles & Pathways",
    course: "BIO202",
    description: "Functions of Mitochondria, Golgi Apparatus, ER, and Krebs Cycle steps.",
    createdAt: "1 week ago",
    author: "David Kim",
    cards: [
      { id: "c4", front: "What is the primary function of the Mitochondria?", back: "Generates ATP through oxidative phosphorylation and cellular respiration.", mastered: true },
      { id: "c5", front: "How many net ATP are produced in Glycolysis?", back: "2 net ATP molecules per glucose molecule (4 produced, 2 consumed).", mastered: false }
    ]
  }
];
