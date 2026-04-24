const fs = require("fs");
const path = require("path");

const topics = [
  { id: "html", title: "HTML", category: "Frontend" },
  { id: "css", title: "CSS", category: "Frontend" },
  { id: "javascript", title: "JavaScript", category: "Languages" },
  { id: "sql", title: "SQL", category: "Database" },
  { id: "python", title: "Python", category: "Languages" },
  { id: "java", title: "Java", category: "Languages" },
  { id: "php", title: "PHP", category: "Backend" },
  { id: "how-to", title: "How To", category: "Guides" },
  { id: "w3-css", title: "W3.CSS", category: "Frontend" },
  { id: "c", title: "C", category: "Languages" },
  { id: "cpp", title: "C++", category: "Languages" },
  { id: "csharp", title: "C#", category: "Languages" },
  { id: "bootstrap", title: "Bootstrap", category: "Frontend" },
  { id: "react", title: "React", category: "Frontend" },
  { id: "mysql", title: "MySQL", category: "Database" },
  { id: "jquery", title: "jQuery", category: "Frontend" },
  { id: "excel", title: "Excel", category: "Tools" },
  { id: "xml", title: "XML", category: "Data" },
  { id: "django", title: "Django", category: "Backend" },
  { id: "numpy", title: "NumPy", category: "Data Science" },
  { id: "pandas", title: "Pandas", category: "Data Science" },
  { id: "nodejs", title: "Node.js", category: "Backend" },
  { id: "dsa", title: "DSA", category: "Core CS" },
  { id: "typescript", title: "TypeScript", category: "Languages" },
  { id: "angular", title: "Angular", category: "Frontend" },
  { id: "angularjs", title: "AngularJS", category: "Frontend" },
  { id: "git", title: "Git", category: "Tools" },
  { id: "postgresql", title: "PostgreSQL", category: "Database" },
  { id: "mongodb", title: "MongoDB", category: "Database" },
  { id: "asp", title: "ASP", category: "Backend" },
  { id: "ai", title: "AI", category: "AI & ML" },
  { id: "r", title: "R", category: "Languages" },
  { id: "go", title: "Go", category: "Languages" },
  { id: "kotlin", title: "Kotlin", category: "Languages" },
  { id: "swift", title: "Swift", category: "Languages" },
  { id: "sass", title: "Sass", category: "Frontend" },
  { id: "vue", title: "Vue", category: "Frontend" },
  { id: "gen-ai", title: "Gen AI", category: "AI & ML" },
  { id: "scipy", title: "SciPy", category: "Data Science" },
  { id: "aws", title: "AWS", category: "Cloud" },
  { id: "cybersecurity", title: "Cybersecurity", category: "Security" },
  { id: "data-science", title: "Data Science", category: "Data Science" },
  { id: "intro-to-programming", title: "Intro to Programming", category: "Guides" },
  { id: "intro-to-html-css", title: "Intro to HTML & CSS", category: "Guides" },
  { id: "bash", title: "Bash", category: "Tools" },
  { id: "rust", title: "Rust", category: "Languages" },
  { id: "tools", title: "Tools", category: "Tools" },
];

const categoryDefaults = {
  Frontend: {
    audience:
      "This path is for learners who want to build user interfaces, understand browser behavior, and move from static pages to production-ready web apps.",
    beginner:
      "Start with page structure, syntax, file organization, and the smallest useful workflow. Focus on reading examples, changing one thing at a time, and understanding what the browser actually renders.",
    intermediate:
      "Move into reusable components, layout systems, stateful behavior, debugging with browser tools, and patterns that improve maintainability when the codebase grows.",
    advanced:
      "Study performance budgets, accessibility audits, architecture tradeoffs, design systems, SSR or SSG behavior where relevant, and strategies for scaling teams and code.",
    practice:
      "Build small clones first, then rebuild the same interface with cleaner semantics, stronger responsiveness, and better naming. Repetition matters more than novelty in the early stages.",
  },
  Languages: {
    audience:
      "This roadmap helps you learn syntax, problem solving, and software design so you can write code confidently instead of memorizing disconnected commands.",
    beginner:
      "Begin with variables, control flow, functions, collections, and basic input-output. The first milestone is being able to read a problem statement and turn it into working code.",
    intermediate:
      "Once syntax feels comfortable, learn modules, error handling, data modeling, testing, standard libraries, and debugging strategies that make programs easier to trust.",
    advanced:
      "Advanced work means understanding runtime behavior, concurrency or parallelism, memory implications, architecture patterns, profiling, and tradeoffs between clarity and performance.",
    practice:
      "Solve tiny exercises daily, then write medium-sized scripts and refactor them. The goal is not just making code run but making it readable on the second pass.",
  },
  Backend: {
    audience:
      "These topics are for people who want to build APIs, handle requests, work with databases, and understand how server-side systems behave in production.",
    beginner:
      "Start with routing, request-response flow, forms or JSON handling, configuration, and the difference between application code and infrastructure code.",
    intermediate:
      "Then learn authentication, database access, validation, logging, background jobs, and how to structure services so one change does not break everything else.",
    advanced:
      "Advanced backend engineers study scalability, fault tolerance, observability, caching, distributed systems, and security hardening before traffic becomes a problem.",
    practice:
      "Build one CRUD app, one auth-enabled API, and one project that integrates a database, cache, and background processing. Those three projects expose most core gaps.",
  },
  Database: {
    audience:
      "This path is for learners who want to store data correctly, query it efficiently, and design schemas that still work when the project grows.",
    beginner:
      "First understand tables or collections, records, keys, CRUD operations, filtering, sorting, and the difference between data modeling and querying.",
    intermediate:
      "Then study joins or aggregations, indexes, transactions, schema changes, normalization versus denormalization, and how query plans affect performance.",
    advanced:
      "Advanced work includes replication, partitioning, locking behavior, consistency models, backup strategy, migration design, and production monitoring.",
    practice:
      "Design sample schemas for ecommerce, blogging, and analytics. Write queries, explain why they work, then optimize them with indexes and better data models.",
  },
  Tools: {
    audience:
      "These tutorials help you become faster and more reliable by learning the tools around programming, not just programming languages themselves.",
    beginner:
      "Learn the core interface, essential commands, file organization, and the minimum workflow needed to complete a real task from start to finish.",
    intermediate:
      "Add automation, scripting, configuration, collaboration patterns, and troubleshooting skills so the tool becomes part of your thinking process.",
    advanced:
      "Advanced usage focuses on customization, integration with the rest of the stack, repeatable workflows, and risk reduction during larger changes.",
    practice:
      "Use the tool in a real project. Small daily usage builds intuition much faster than reading long reference pages without applying them.",
  },
  Guides: {
    audience:
      "These guides are designed for complete beginners who need a clear path, simple language, and a sequence that reduces confusion.",
    beginner:
      "Focus on mental models first. Learn the purpose of each concept before worrying about edge cases, advanced syntax, or framework-specific shortcuts.",
    intermediate:
      "Once the basics click, combine multiple ideas in one project and pay attention to naming, decomposition, and debugging instead of only copying tutorials.",
    advanced:
      "Advanced learners revisit the same fundamentals with more precision, stronger tradeoff analysis, and the habit of explaining concepts clearly to others.",
    practice:
      "Teach back each topic in your own words, build mini projects, and keep a running list of mistakes that you now know how to fix.",
  },
  "Core CS": {
    audience:
      "Core computer science topics make you a stronger problem solver and help you reason about performance, correctness, and system behavior.",
    beginner:
      "Start with definitions, visual intuition, and a few worked examples before jumping into optimized solutions or formal proofs.",
    intermediate:
      "Then connect ideas: how data representation affects algorithms, how constraints shape implementation, and how to choose one technique over another.",
    advanced:
      "Advanced learning includes amortized analysis, complexity tradeoffs, proof techniques, and designing solutions under realistic time and memory limits.",
    practice:
      "Alternate between theory and implementation. Read an idea, code it, trace it by hand, and then solve one or two related problems from memory.",
  },
  "AI & ML": {
    audience:
      "These tutorials are for learners who want to understand intelligent systems beyond hype and learn how data, models, evaluation, and deployment connect.",
    beginner:
      "Begin with terminology, training data, features or prompts, inference, evaluation metrics, and the workflow from raw input to model output.",
    intermediate:
      "Then study model selection, experimentation, data quality, vector representations, pipelines, and cost-quality tradeoffs during iteration.",
    advanced:
      "Advanced topics include alignment, retrieval, fine-tuning, monitoring, responsible deployment, latency optimization, and failure analysis in production.",
    practice:
      "Run small experiments, compare outputs, document assumptions, and treat each model result as something to evaluate rather than automatically trust.",
  },
  "Data Science": {
    audience:
      "This path helps you move from raw data to trustworthy insights by combining statistics, programming, communication, and careful experimentation.",
    beginner:
      "Start with data loading, cleaning, summary statistics, visualization, and asking the right question before applying advanced methods.",
    intermediate:
      "Then learn feature engineering, joins and reshaping, pipelines, model validation, hypothesis testing, and reproducible notebook workflows.",
    advanced:
      "Advanced practice covers experiment design, model monitoring, optimization, statistical rigor, scaling analysis pipelines, and communicating uncertainty clearly.",
    practice:
      "Pick messy datasets. Clean them, explain what changed, visualize the trends, and defend your conclusions as if a stakeholder will challenge them.",
  },
  Data: {
    audience:
      "Data formats matter because software systems only interoperate when structure, naming, and validation are understood clearly.",
    beginner:
      "Learn the syntax rules, the purpose of tags or fields, and how structured data differs from plain text.",
    intermediate:
      "Then study validation, transformations, schema design, parsing, and how data formats are used between systems.",
    advanced:
      "Advanced usage involves schema evolution, compatibility, security concerns, and choosing the right format for the job.",
    practice:
      "Create small documents by hand, validate them, convert them to other formats, and inspect how different tools parse the same structure.",
  },
  Cloud: {
    audience:
      "Cloud topics help you understand how applications are deployed, operated, monitored, and secured on modern infrastructure.",
    beginner:
      "Start with compute, storage, networking, IAM, and the basic vocabulary used in deployments, logging, and resource management.",
    intermediate:
      "Then connect services into working architectures with CI or CD, managed databases, observability, and cost-aware design.",
    advanced:
      "Advanced learning includes high availability, security boundaries, disaster recovery, automation, multi-account strategy, and performance-cost optimization.",
    practice:
      "Deploy one small app manually, then automate the same workflow. Repeat until the deployment process feels boring and predictable.",
  },
  Security: {
    audience:
      "Security learning teaches you how systems fail, how attackers think, and how defensive design should be integrated from day one.",
    beginner:
      "Start with core principles such as confidentiality, integrity, availability, authentication, authorization, and common vulnerability classes.",
    intermediate:
      "Then study threat modeling, secure coding, network defense, log analysis, and incident response workflows.",
    advanced:
      "Advanced security work involves red-team thinking, hardening at scale, forensic investigation, automation, and balancing safety with usability.",
    practice:
      "Review real misconfigurations, reproduce safe examples in a lab, and document both the exploit path and the preventive control.",
  },
};

const topicDetails = {
  html: {
    description:
      "Learn HTML from document structure and semantic tags to forms, media, accessibility, and SEO-ready markup.",
    foundations: [
      "Understand the browser parsing model, elements, attributes, nesting, and the difference between semantic and purely presentational markup.",
      "Master headings, paragraphs, links, lists, tables, images, and forms because they are the building blocks used in every web interface.",
      "Learn semantic tags such as header, nav, main, article, section, aside, and footer so your content is understandable to both humans and machines.",
    ],
    intermediate: [
      "Study form controls, validation attributes, labels, fieldsets, and accessible naming so data entry is usable and screen-reader friendly.",
      "Work with audio, video, embedded content, metadata, favicons, and structured page sections that help search engines and browsers interpret intent.",
      "Practice writing clean, minimal markup that is easy to style and easy to maintain when the design changes later.",
    ],
    advanced: [
      "Go deeper into ARIA only where native HTML is insufficient, and learn why overusing ARIA can make accessibility worse instead of better.",
      "Understand performance implications of images, lazy loading, preloading, and how document structure affects Core Web Vitals indirectly.",
      "Learn structured data, metadata strategy, canonical links, and the role HTML plays in SEO, social cards, and discoverability.",
    ],
    codeBlocks: [
      {
        title: "Beginner Example",
        language: "html",
        code: `<main>
  <h1>DSA Blogs</h1>
  <p>Learn from beginner to advanced.</p>
  <a href="/learn/html">Start HTML</a>
</main>`,
      },
      {
        title: "Semantic Page Skeleton",
        language: "html",
        code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Semantic Layout</title>
  </head>
  <body>
    <header>
      <nav>
        <a href="/">Home</a>
        <a href="/blog">Blog</a>
      </nav>
    </header>
    <main>
      <article>
        <h1>Why Semantic HTML Matters</h1>
        <p>Search engines and assistive technologies understand this structure.</p>
      </article>
    </main>
    <footer>Copyright 2026</footer>
  </body>
</html>`,
      },
    ],
    capstone:
      "Build a multi-page documentation site with semantic navigation, accessible forms, and clean metadata before adding any complex styling.",
  },
  css: {
    description:
      "Learn CSS from selectors and the box model to responsive layouts, animations, architecture, and maintainable design systems.",
    foundations: [
      "Start with selectors, specificity, inheritance, colors, typography, spacing, borders, and the box model because layout problems usually begin there.",
      "Understand display values, width and height behavior, margin collapse, and how normal document flow affects the placement of elements.",
      "Practice class naming and composable styling so you can change a UI without producing fragile side effects in unrelated areas.",
    ],
    intermediate: [
      "Study Flexbox and Grid deeply enough to explain when each one should be used rather than treating them as interchangeable layout tricks.",
      "Learn responsive design with media queries, relative units, clamp, container thinking, and mobile-first styling decisions.",
      "Explore transitions, transforms, pseudo-classes, pseudo-elements, and custom properties to create interfaces that feel deliberate and consistent.",
    ],
    advanced: [
      "Move into architecture choices such as utility-first styling, component scoping, layering, and CSS organization for large teams.",
      "Understand browser rendering, paint and composite costs, and why some visual effects feel smooth while others create jank.",
      "Learn accessibility-aware styling including focus states, color contrast, reduced motion support, and readable type scales.",
    ],
    codeBlocks: [
      {
        title: "Styling a Card",
        language: "css",
        code: `.card {
  max-width: 420px;
  padding: 24px;
  border-radius: 20px;
  background: linear-gradient(180deg, #1f2937, #111827);
  color: white;
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.25);
}`,
      },
      {
        title: "Responsive Grid",
        language: "css",
        code: `.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
}

@media (max-width: 640px) {
  .hero-title {
    font-size: 2rem;
  }
}`,
      },
    ],
    capstone:
      "Recreate a real landing page using only semantic HTML and well-structured CSS, then optimize it for mobile and accessibility.",
  },
  javascript: {
    description:
      "Learn JavaScript from variables and control flow to async programming, browser APIs, architecture, and performance.",
    foundations: [
      "Begin with values, variables, operators, conditionals, loops, arrays, objects, and functions because they shape almost every JavaScript program.",
      "Understand scope, hoisting, truthy and falsy values, equality rules, and how the language behaves in edge cases that surprise beginners.",
      "Practice transforming arrays, reading objects, and writing small utilities before jumping into frameworks.",
    ],
    intermediate: [
      "Study DOM manipulation, events, modules, error handling, fetch, promises, and async or await because this is where browser apps become interactive.",
      "Learn how closures, higher-order functions, and array methods like map, filter, and reduce improve expressiveness without harming readability.",
      "Get comfortable with debugging in DevTools, reading stack traces, and isolating bugs with tiny reproduction cases.",
    ],
    advanced: [
      "Go deeper into the event loop, microtasks, memory leaks, performance bottlenecks, and patterns for structuring larger front-end or Node.js applications.",
      "Understand prototypal inheritance, classes as syntax over prototypes, and the tradeoffs between functional and object-oriented style in JavaScript.",
      "Learn testing strategies, package design, bundling implications, and how modern runtimes differ from older browser behavior.",
    ],
    codeBlocks: [
      {
        title: "Core Syntax",
        language: "javascript",
        code: `const scores = [72, 88, 95, 61];
const passed = scores.filter((score) => score >= 70);
const average = passed.reduce((sum, score) => sum + score, 0) / passed.length;

console.log({ passed, average });`,
      },
      {
        title: "Async Fetch Flow",
        language: "javascript",
        code: `async function loadPosts() {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");

  if (!response.ok) {
    throw new Error("Failed to fetch posts");
  }

  const posts = await response.json();
  return posts.map((post) => post.title);
}

loadPosts().then(console.log).catch(console.error);`,
      },
    ],
    capstone:
      "Build a task manager that uses local storage, DOM rendering, filters, async data loading, and modularized JavaScript.",
  },
  sql: {
    description:
      "Learn SQL from basic queries and filtering to joins, indexing, transactions, and production-grade relational thinking.",
    foundations: [
      "Start with tables, rows, columns, primary keys, and CRUD queries so data manipulation feels concrete instead of abstract.",
      "Practice SELECT, WHERE, ORDER BY, LIMIT, INSERT, UPDATE, and DELETE until you can write them without guessing syntax.",
      "Understand NULL, data types, constraints, and why careless schema design creates data quality issues later.",
    ],
    intermediate: [
      "Learn INNER JOIN, LEFT JOIN, GROUP BY, HAVING, subqueries, aggregate functions, and common normalization patterns.",
      "Study indexes and query planning so you can explain why two logically correct queries may have very different performance.",
      "Work with transactions, ACID properties, and isolation concepts that keep data consistent under concurrent usage.",
    ],
    advanced: [
      "Move into window functions, CTEs, schema migration strategies, denormalization decisions, and analytical query design.",
      "Understand lock contention, replication basics, backup strategy, and performance debugging with execution plans.",
      "Learn how application code and database design shape each other, especially in reporting, ecommerce, and multi-tenant systems.",
    ],
    codeBlocks: [
      {
        title: "Filtering and Sorting",
        language: "sql",
        code: `SELECT name, category, price
FROM products
WHERE price >= 1000
ORDER BY price DESC
LIMIT 5;`,
      },
      {
        title: "Join and Aggregate",
        language: "sql",
        code: `SELECT c.name, COUNT(o.id) AS total_orders, SUM(o.total_amount) AS revenue
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
GROUP BY c.name
HAVING COUNT(o.id) > 0
ORDER BY revenue DESC;`,
      },
    ],
    capstone:
      "Design a blog or ecommerce schema, load sample data, and answer business questions with increasingly optimized queries.",
  },
  python: {
    description:
      "Learn Python from syntax and scripting to object-oriented design, automation, data work, and scalable application patterns.",
    foundations: [
      "Start with variables, strings, numbers, lists, dictionaries, conditionals, loops, and functions so simple scripts become second nature.",
      "Practice file handling, input validation, and small command-line programs because Python shines when you automate repetitive work quickly.",
      "Understand indentation, mutability, and the difference between lists, tuples, sets, and dictionaries.",
    ],
    intermediate: [
      "Learn modules, virtual environments, exceptions, comprehensions, iterators, classes, and testing with lightweight examples.",
      "Study standard library tools like pathlib, datetime, collections, and json before reaching for heavy external packages.",
      "Get comfortable with reading tracebacks and debugging state changes in loops and nested data structures.",
    ],
    advanced: [
      "Move into generators, decorators, typing, concurrency options, packaging, performance profiling, and architecture for larger codebases.",
      "Understand how Python is used differently in scripting, backend APIs, data science, and automation pipelines.",
      "Learn when pure Python is enough and when to reach for specialized libraries, native extensions, or system design improvements.",
    ],
    codeBlocks: [
      {
        title: "Basic Data Processing",
        language: "python",
        code: `students = [
    {"name": "Asha", "score": 91},
    {"name": "Rohit", "score": 77},
    {"name": "Meera", "score": 84},
]

top_students = [student["name"] for student in students if student["score"] >= 80]
print(top_students)`,
      },
      {
        title: "Class Example",
        language: "python",
        code: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

account = BankAccount("Riya", 500)
print(account.deposit(250))`,
      },
    ],
    capstone:
      "Build a CLI expense tracker with file storage, validation, reports, tests, and a clean module structure.",
  },
  java: {
    description:
      "Learn Java from syntax and OOP basics to collections, concurrency, backend development, and enterprise-grade design.",
    foundations: [
      "Start with classes, objects, methods, conditionals, loops, arrays, and the strong type system that makes Java predictable at scale.",
      "Understand constructors, access modifiers, packages, and the difference between primitive types and reference types.",
      "Practice writing small console programs that model simple business rules instead of copying isolated syntax snippets.",
    ],
    intermediate: [
      "Study inheritance, interfaces, exception handling, collections, generics, streams, and unit testing with realistic examples.",
      "Learn how the JVM executes code, how memory is organized conceptually, and why immutability helps prevent bugs.",
      "Get comfortable with build tools, project structure, and reading library documentation.",
    ],
    advanced: [
      "Move into concurrency, thread safety, performance tuning, API design, and patterns commonly used in large backend services.",
      "Understand how Java is used in Spring applications, message-driven systems, and enterprise environments where reliability matters.",
      "Study profiling, garbage collection basics, and architecture decisions that balance flexibility with maintainability.",
    ],
    codeBlocks: [
      {
        title: "Class and Method",
        language: "java",
        code: `class Greeter {
    String greet(String name) {
        return "Hello, " + name;
    }
}

public class Main {
    public static void main(String[] args) {
        Greeter greeter = new Greeter();
        System.out.println(greeter.greet("Learner"));
    }
}`,
      },
      {
        title: "Using a List",
        language: "java",
        code: `import java.util.List;

public class Scores {
    public static void main(String[] args) {
        List<Integer> values = List.of(10, 20, 30, 40);
        int total = values.stream().mapToInt(Integer::intValue).sum();
        System.out.println(total);
    }
}`,
      },
    ],
    capstone:
      "Build a library management backend with models, validation, persistence, tests, and layered application structure.",
  },
  php: {
    description:
      "Learn PHP from syntax and server-side rendering to forms, sessions, APIs, and maintainable backend structure.",
    foundations: [
      "Start with variables, arrays, control flow, functions, forms, and how PHP code runs on the server before HTML reaches the browser.",
      "Understand superglobals, string handling, includes, and the difference between request-time logic and persistent data storage.",
      "Practice form validation and safe output to build strong habits early.",
    ],
    intermediate: [
      "Study sessions, cookies, database access with PDO, routing concepts, and separating presentation from business logic.",
      "Learn OOP in PHP, namespaces, autoloading, Composer, and modern coding standards used in professional applications.",
      "Get comfortable with authentication, middleware-style thinking, and error handling.",
    ],
    advanced: [
      "Move into framework concepts, API design, caching, testing, security hardening, and long-term maintainability.",
      "Understand how legacy PHP differs from modern PHP and why typed properties, strictness, and tooling improve code quality.",
      "Explore performance tradeoffs and deployment practices for shared hosting and cloud environments.",
    ],
    codeBlocks: [
      {
        title: "Form Processing",
        language: "php",
        code: `<?php
$name = $_POST["name"] ?? "Guest";
echo "Welcome, " . htmlspecialchars($name, ENT_QUOTES, "UTF-8");
?>`,
      },
      {
        title: "PDO Query",
        language: "php",
        code: `<?php
$pdo = new PDO("mysql:host=localhost;dbname=blog", "root", "");
$stmt = $pdo->prepare("SELECT title FROM posts WHERE published = ?");
$stmt->execute([1]);
$posts = $stmt->fetchAll(PDO::FETCH_ASSOC);
print_r($posts);
?>`,
      },
    ],
    capstone:
      "Build a secure blog backend with login, CRUD operations, prepared statements, and reusable templates.",
  },
  "how-to": {
    description:
      "Learn how to think through step-by-step technical problem solving, from setup and debugging to implementation and documentation.",
    foundations: [
      "A strong how-to guide starts by defining the goal, listing prerequisites, and reducing the task into clear, verifiable steps.",
      "Learn to separate setup work, implementation steps, testing steps, and cleanup or deployment tasks so readers never lose context.",
      "Use examples that are small enough to follow but realistic enough to transfer into actual projects.",
    ],
    intermediate: [
      "Study troubleshooting sections, common failure cases, screenshots or commands where appropriate, and how to explain why a step matters.",
      "Practice writing guides for installation, debugging, deployment, and feature implementation while avoiding hidden assumptions.",
      "Good how-to writing balances direct instructions with enough context that a reader can recover when something goes wrong.",
    ],
    advanced: [
      "Advanced guide writing includes branching paths, platform differences, rollback plans, and explicit tradeoffs between multiple solutions.",
      "Learn to write task-oriented content that respects a reader's time while remaining accurate and reproducible.",
      "The best technical guides become reusable team knowledge, not one-off tutorial text.",
    ],
    codeBlocks: [
      {
        title: "Checklist Example",
        language: "text",
        code: `1. Define the target outcome.
2. Confirm prerequisites.
3. Execute the smallest useful implementation.
4. Verify the result.
5. Document failure cases and next steps.`,
      },
      {
        title: "Example Shell Workflow",
        language: "bash",
        code: `mkdir my-project
cd my-project
git init
echo "# My Project" > README.md`,
      },
    ],
    capstone:
      "Write a complete guide for setting up a local development environment and test it with someone who has never done it before.",
  },
  "w3-css": {
    description:
      "Learn W3.CSS from utility classes and layout helpers to responsive components and fast prototyping workflows.",
    foundations: [
      "Start with the utility-class philosophy of W3.CSS and learn how spacing, colors, typography, and containers are applied without writing much custom CSS.",
      "Understand rows, columns, cards, buttons, forms, and navigation patterns so you can build layouts quickly.",
      "Focus on composition and readable markup because utility-heavy HTML becomes messy if naming and structure are ignored.",
    ],
    intermediate: [
      "Study responsiveness, hide and show helpers, modal patterns, dropdowns, and theme-like class combinations.",
      "Practice taking a plain HTML page and turning it into a clean prototype rapidly using the provided class system.",
      "Learn where W3.CSS is helpful for demos and educational projects and where a custom design system may be a better fit.",
    ],
    advanced: [
      "Advanced usage means customizing the framework thoughtfully, minimizing class noise, and mixing it with custom CSS when the design needs stronger identity.",
      "Understand maintainability tradeoffs and how to avoid tying content structure too tightly to styling decisions.",
      "Study accessibility and responsive testing even when the framework does some of the work for you.",
    ],
    codeBlocks: [
      {
        title: "Card Layout",
        language: "html",
        code: `<div class="w3-container w3-padding-32">
  <div class="w3-card-4 w3-round-large w3-white w3-padding">
    <h2 class="w3-text-teal">W3.CSS Card</h2>
    <p>Fast prototype with utility classes.</p>
    <button class="w3-button w3-teal w3-round">Learn More</button>
  </div>
</div>`,
      },
      {
        title: "Responsive Columns",
        language: "html",
        code: `<div class="w3-row-padding">
  <div class="w3-third">
    <div class="w3-card w3-padding">Column 1</div>
  </div>
  <div class="w3-third">
    <div class="w3-card w3-padding">Column 2</div>
  </div>
  <div class="w3-third">
    <div class="w3-card w3-padding">Column 3</div>
  </div>
</div>`,
      },
    ],
    capstone:
      "Build a responsive documentation landing page entirely with W3.CSS classes and only minimal custom styling.",
  },
  c: {
    description:
      "Learn C from variables and control flow to pointers, memory management, data structures, and systems programming fundamentals.",
    foundations: [
      "Start with variables, data types, operators, conditionals, loops, functions, arrays, and input-output because C teaches programming close to the machine.",
      "Understand compilation, headers, the role of the preprocessor, and why memory layout matters more in C than in many higher-level languages.",
      "Practice tracing code by hand so pointers and array indexing become intuitive instead of intimidating.",
    ],
    intermediate: [
      "Study pointers, strings, structs, file handling, dynamic memory allocation, and modular program structure with header files.",
      "Learn how arrays decay to pointers, how to avoid buffer overflows, and why undefined behavior must be treated seriously.",
      "Write small utilities that read files, parse data, and manipulate memory safely.",
    ],
    advanced: [
      "Move into linked data structures, function pointers, low-level debugging, memory leaks, and systems concepts such as processes or sockets where relevant.",
      "Understand how C is used in embedded systems, operating systems, compilers, and high-performance libraries.",
      "Study defensive programming habits because C gives you power without many safety rails.",
    ],
    codeBlocks: [
      {
        title: "Basic Function",
        language: "c",
        code: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    printf("%d\\n", add(4, 6));
    return 0;
}`,
      },
      {
        title: "Dynamic Memory",
        language: "c",
        code: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *values = malloc(3 * sizeof(int));
    for (int i = 0; i < 3; i++) {
        values[i] = (i + 1) * 10;
    }
    printf("%d\\n", values[2]);
    free(values);
    return 0;
}`,
      },
    ],
    capstone:
      "Build a menu-driven student record program using structs, files, dynamic memory, and careful input validation.",
  },
  cpp: {
    description:
      "Learn C++ from syntax and OOP to STL, templates, memory ownership, and performance-focused software design.",
    foundations: [
      "Start with variables, loops, functions, classes, references, and basic object-oriented concepts while building simple console programs.",
      "Understand the differences between C and modern C++, especially RAII, constructors, destructors, and type-safe abstractions.",
      "Practice using standard input-output and containers instead of re-implementing everything from scratch too early.",
    ],
    intermediate: [
      "Study vectors, maps, iterators, algorithms, smart pointers, inheritance, polymorphism, and exception handling.",
      "Learn pass-by-value versus pass-by-reference, copy semantics, and why resource ownership is central to good C++ design.",
      "Use the STL heavily to improve both speed of development and code clarity.",
    ],
    advanced: [
      "Move into templates, move semantics, concurrency, performance profiling, custom allocators, and advanced generic programming patterns.",
      "Understand when low-level control is necessary and when expressive standard abstractions are the better choice.",
      "For interviews and competitive coding, learn STL fluency; for production software, learn safety and maintainability equally well.",
    ],
    codeBlocks: [
      {
        title: "Vector and Algorithm",
        language: "cpp",
        code: `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> values = {7, 2, 9, 4};
    sort(values.begin(), values.end());
    for (int value : values) cout << value << " ";
}`,
      },
      {
        title: "Class Example",
        language: "cpp",
        code: `#include <iostream>
#include <string>
using namespace std;

class User {
public:
    string name;
    explicit User(string name) : name(name) {}
    void greet() const { cout << "Hello, " << name << endl; }
};

int main() {
    User user("Aman");
    user.greet();
}`,
      },
    ],
    capstone:
      "Build a small inventory or banking system with classes, STL containers, file persistence, and testable design.",
  },
  csharp: {
    description:
      "Learn C# from syntax and object-oriented programming to LINQ, async workflows, and modern application development.",
    foundations: [
      "Start with types, variables, conditionals, loops, methods, classes, and namespaces so the language structure feels natural.",
      "Understand properties, constructors, access modifiers, and how C# balances readability with strong typing.",
      "Practice console applications before moving into web, desktop, or game development.",
    ],
    intermediate: [
      "Study collections, LINQ, exception handling, interfaces, inheritance, generics, and project organization.",
      "Learn the async and await model, dependency injection concepts, and test-friendly coding practices used in .NET applications.",
      "Get comfortable with tooling, packages, and project templates in the .NET ecosystem.",
    ],
    advanced: [
      "Move into ASP.NET architecture, background services, performance considerations, memory management basics, and clean application boundaries.",
      "Understand how C# is used for enterprise systems, APIs, desktop software, and Unity game development.",
      "Study advanced language features only after fundamentals are solid and readable code comes first.",
    ],
    codeBlocks: [
      {
        title: "Class and Property",
        language: "csharp",
        code: `using System;

public class Course
{
    public string Title { get; set; }

    public Course(string title)
    {
        Title = title;
    }
}

Console.WriteLine(new Course("C# Basics").Title);`,
      },
      {
        title: "LINQ Example",
        language: "csharp",
        code: `using System;
using System.Linq;

int[] marks = { 78, 91, 64, 88 };
var topMarks = marks.Where(mark => mark >= 80).ToList();
Console.WriteLine(string.Join(", ", topMarks));`,
      },
    ],
    capstone:
      "Build a REST API in ASP.NET with validation, dependency injection, and a clean service-repository structure.",
  },
  bootstrap: {
    description:
      "Learn Bootstrap from grid and utility classes to components, customization, and fast UI delivery.",
    foundations: [
      "Start with containers, rows, columns, spacing utilities, typography, and component structure so layout becomes predictable.",
      "Understand how Bootstrap's class system accelerates development while still requiring semantic HTML and thoughtful design decisions.",
      "Practice building responsive sections like navbars, hero areas, cards, and forms.",
    ],
    intermediate: [
      "Study buttons, modals, accordions, tabs, toasts, and utility APIs that help you build dashboards and landing pages quickly.",
      "Learn the grid deeply, especially breakpoints, responsive column behavior, and spacing strategies across screen sizes.",
      "Use forms and validation carefully to avoid relying on visual defaults alone.",
    ],
    advanced: [
      "Move into theme customization, overrides, component composition, and balancing framework convenience with brand identity.",
      "Understand when Bootstrap helps productivity and when a custom system or lighter approach is a better fit.",
      "Study accessibility, dependency loading, and bundle discipline when shipping production UIs.",
    ],
    codeBlocks: [
      {
        title: "Responsive Card Grid",
        language: "html",
        code: `<div class="container py-5">
  <div class="row g-4">
    <div class="col-md-6 col-lg-4">
      <div class="card shadow-sm">
        <div class="card-body">
          <h5 class="card-title">Bootstrap Card</h5>
          <p class="card-text">Reusable layout with spacing utilities.</p>
        </div>
      </div>
    </div>
  </div>
</div>`,
      },
      {
        title: "Navbar",
        language: "html",
        code: `<nav class="navbar navbar-expand-lg bg-body-tertiary">
  <div class="container">
    <a class="navbar-brand" href="#">DSA Blogs</a>
    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div id="menu" class="collapse navbar-collapse">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#">Learn</a></li>
      </ul>
    </div>
  </div>
</nav>`,
      },
    ],
    capstone:
      "Build an admin dashboard with responsive navigation, cards, tables, and forms, then customize the theme to avoid a stock Bootstrap look.",
  },
  react: {
    description:
      "Learn React from components and props to hooks, state management, rendering strategy, and scalable UI architecture.",
    foundations: [
      "Start with JSX, components, props, and state so you understand React as a way to describe UI from data.",
      "Learn one-way data flow, rendering, event handling, conditional output, and list rendering before introducing abstractions too early.",
      "Practice decomposing a page into reusable components with clear responsibilities.",
    ],
    intermediate: [
      "Study hooks such as useState and useEffect, form handling, derived UI, lifting state, and basic routing concepts.",
      "Understand how React re-renders, why stable data flow matters, and how bugs often come from stale mental models rather than syntax.",
      "Get comfortable fetching data, handling loading and error states, and separating presentational concerns from domain logic.",
    ],
    advanced: [
      "Move into performance, server and client rendering differences, state libraries, custom hooks, and architecture for larger product surfaces.",
      "Study accessibility, testing, optimistic updates, transitions, and when not to over-engineer memoization or global state.",
      "Learn how React fits into frameworks like Next.js where routing, data loading, and rendering modes matter.",
    ],
    codeBlocks: [
      {
        title: "Component and State",
        language: "jsx",
        code: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}`,
      },
      {
        title: "Derived List UI",
        language: "jsx",
        code: `const lessons = [
  { id: 1, title: "Arrays", done: true },
  { id: 2, title: "Trees", done: false },
];

export function LessonList() {
  return (
    <ul>
      {lessons.map((lesson) => (
        <li key={lesson.id}>
          {lesson.title} {lesson.done ? "Done" : "Pending"}
        </li>
      ))}
    </ul>
  );
}`,
      },
    ],
    capstone:
      "Build a multi-page learning app with reusable components, local state, async data loading, and a clean component hierarchy.",
  },
  mysql: {
    description:
      "Learn MySQL from schema design and CRUD operations to joins, indexing, transactions, and production administration basics.",
    foundations: [
      "Start with databases, tables, rows, columns, primary keys, and basic SQL operations in a MySQL environment.",
      "Understand data types, constraints, default values, and how schema choices affect correctness and performance.",
      "Practice creating and querying a small schema for a realistic app like blogging or ecommerce.",
    ],
    intermediate: [
      "Study joins, grouping, indexes, transactions, views, and backup basics while learning how MySQL handles common relational workloads.",
      "Explore normalization, foreign keys, and migration discipline for evolving schemas safely.",
      "Get comfortable with query optimization and the explain plan for slow queries.",
    ],
    advanced: [
      "Move into replication, partitioning concepts, locking behavior, connection pooling considerations, and operational monitoring.",
      "Understand storage engines, transaction boundaries, and the tradeoffs between simplicity and high write throughput.",
      "Learn how to debug data consistency issues caused by application-level assumptions.",
    ],
    codeBlocks: [
      {
        title: "Create Table",
        language: "sql",
        code: `CREATE TABLE posts (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  author_id INT NOT NULL,
  published_at DATETIME
);`,
      },
      {
        title: "Indexed Lookup",
        language: "sql",
        code: `CREATE INDEX idx_posts_author ON posts(author_id);

SELECT id, title
FROM posts
WHERE author_id = 7
ORDER BY published_at DESC;`,
      },
    ],
    capstone:
      "Design and optimize a relational schema for a blog platform with users, posts, comments, tags, and analytics queries.",
  },
  jquery: {
    description:
      "Learn jQuery from selectors and DOM manipulation to events, AJAX, plugins, and working effectively in legacy codebases.",
    foundations: [
      "Start with selecting elements, changing text or attributes, responding to events, and understanding why jQuery became popular.",
      "Practice traversing the DOM, adding classes, and handling user interaction with concise syntax.",
      "Learn to read jQuery code even if you plan to build future apps with modern frameworks.",
    ],
    intermediate: [
      "Study effects, forms, AJAX requests, event delegation, and plugin usage because many real projects still contain these patterns.",
      "Understand the differences between jQuery abstractions and native modern browser APIs.",
      "Learn how to progressively improve older code without breaking behavior.",
    ],
    advanced: [
      "Advanced jQuery work is usually about maintenance, migration, and risk-aware refactoring rather than building greenfield products.",
      "Study how to replace fragile selectors, reduce duplicated event bindings, and move toward component-based architecture over time.",
      "Learn where jQuery remains practical for quick scripting and where modern alternatives are better.",
    ],
    codeBlocks: [
      {
        title: "Click Handler",
        language: "javascript",
        code: `$("#toggle-btn").on("click", function () {
  $(".menu").toggleClass("is-open");
});`,
      },
      {
        title: "AJAX Request",
        language: "javascript",
        code: `$.get("/api/posts", function (data) {
  data.forEach(function (post) {
    $("#posts").append("<li>" + post.title + "</li>");
  });
});`,
      },
    ],
    capstone:
      "Refactor a legacy jQuery page by extracting repeated selectors, using delegated events, and replacing fragile AJAX flows with cleaner abstractions.",
  },
  excel: {
    description:
      "Learn Excel from worksheets and formulas to data cleaning, lookup logic, dashboards, and analysis workflows.",
    foundations: [
      "Start with cells, ranges, formatting, formulas, relative and absolute references, and worksheet organization.",
      "Practice SUM, AVERAGE, IF, COUNT, text functions, sorting, and filtering because these solve many real office tasks immediately.",
      "Learn to keep raw data separate from calculated sheets so workbooks stay understandable.",
    ],
    intermediate: [
      "Study XLOOKUP or INDEX-MATCH, pivot tables, conditional formatting, charts, data validation, and named ranges.",
      "Understand the difference between analysis logic and presentation logic so dashboards remain maintainable.",
      "Practice cleaning messy CSV exports and making reliable reports from them.",
    ],
    advanced: [
      "Move into Power Query, more advanced formulas, scenario analysis, automation concepts, and workbook design for teams.",
      "Learn how to avoid hidden errors, broken references, and manual workflows that make spreadsheets brittle.",
      "Understand when Excel is sufficient and when the workflow should move to SQL or Python.",
    ],
    codeBlocks: [
      {
        title: "Useful Formulas",
        language: "text",
        code: `=SUM(B2:B10)
=IF(C2>=40,"Pass","Fail")
=XLOOKUP(E2, A2:A100, B2:B100, "Not Found")`,
      },
      {
        title: "Analysis Workflow",
        language: "text",
        code: `1. Import raw data.
2. Clean missing or inconsistent values.
3. Add calculated columns.
4. Summarize with a pivot table.
5. Visualize with a chart or dashboard.`,
      },
    ],
    capstone:
      "Create a sales dashboard with cleaned data, lookup formulas, pivot summaries, charts, and a clear executive summary sheet.",
  },
  xml: {
    description:
      "Learn XML from syntax and nesting rules to schemas, parsing, transformation, and system integration patterns.",
    foundations: [
      "Start with elements, attributes, nesting, well-formed documents, and the role XML plays in representing structured data.",
      "Understand tags, hierarchies, encoding, and the difference between data content and metadata.",
      "Practice writing small XML documents by hand to become comfortable with structure and validation rules.",
    ],
    intermediate: [
      "Study namespaces, schemas, DTDs, parsing, and transformations with tools like XPath or XSLT where relevant.",
      "Learn how XML is used in configuration files, enterprise integrations, feeds, and document standards.",
      "Compare XML to JSON to understand when richer document structure is worth the additional verbosity.",
    ],
    advanced: [
      "Move into schema evolution, interoperability, security issues such as entity expansion risks, and performance considerations for large documents.",
      "Understand the operational reality of exchanging XML between systems with different expectations and version histories.",
      "Learn to design XML structures that remain readable and extensible.",
    ],
    codeBlocks: [
      {
        title: "Basic XML Document",
        language: "xml",
        code: `<course>
  <title>Data Structures</title>
  <level>Beginner</level>
  <duration unit="weeks">8</duration>
</course>`,
      },
      {
        title: "XML With Attributes",
        language: "xml",
        code: `<students>
  <student id="101">
    <name>Anika</name>
    <score>92</score>
  </student>
</students>`,
      },
    ],
    capstone:
      "Design and validate an XML format for course content, then parse it into another application format.",
  },
  django: {
    description:
      "Learn Django from models and views to authentication, ORM workflows, APIs, and production-ready Python web architecture.",
    foundations: [
      "Start with project structure, apps, URLs, views, templates, models, and the request-response cycle in Django.",
      "Understand the ORM, migrations, admin panel, and how Django encourages convention over scattered setup.",
      "Practice building a small CRUD project to connect data modeling, routing, templates, and forms.",
    ],
    intermediate: [
      "Study forms, class-based views, authentication, permissions, static files, and query optimization with select_related or prefetch_related.",
      "Learn how Django organizes reusable apps and where custom business logic should live.",
      "Get comfortable debugging migrations, template issues, and ORM queries.",
    ],
    advanced: [
      "Move into REST APIs, background jobs, caching, deployment, async boundaries, and security hardening for real production systems.",
      "Understand scaling patterns, settings management, observability, and database hygiene in larger Django services.",
      "Study how to keep a Django codebase modular instead of packing everything into fat models or views.",
    ],
    codeBlocks: [
      {
        title: "Simple Model",
        language: "python",
        code: `from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)`,
      },
      {
        title: "View Function",
        language: "python",
        code: `from django.shortcuts import render
from .models import Post

def post_list(request):
    posts = Post.objects.order_by("-created_at")
    return render(request, "posts/list.html", {"posts": posts})`,
      },
    ],
    capstone:
      "Build a blog platform with auth, comments, admin workflows, and a clean separation between models, views, forms, and templates.",
  },
  numpy: {
    description:
      "Learn NumPy from arrays and vectorized operations to broadcasting, linear algebra, and performance-aware numerical computing.",
    foundations: [
      "Start with ndarrays, shapes, dtypes, indexing, slicing, and vectorized arithmetic because these are the core ideas behind NumPy.",
      "Understand why arrays outperform Python loops for numeric tasks and how memory layout influences speed.",
      "Practice reshaping, filtering, and aggregation on small matrices.",
    ],
    intermediate: [
      "Study broadcasting, random number generation, statistical operations, file loading, and matrix-style transformations.",
      "Learn when operations return views versus copies because this affects both correctness and performance.",
      "Use NumPy as a foundation for data science, scientific computing, and machine learning workflows.",
    ],
    advanced: [
      "Move into linear algebra routines, performance profiling, numerical stability, and interoperability with Pandas, SciPy, and ML libraries.",
      "Understand how to reason about shape transformations before writing code so debugging becomes much easier.",
      "Study memory-efficient workflows for larger arrays and avoid unnecessary intermediate allocations.",
    ],
    codeBlocks: [
      {
        title: "Array Basics",
        language: "python",
        code: `import numpy as np

values = np.array([2, 4, 6, 8])
scaled = values * 3
print(scaled.mean())`,
      },
      {
        title: "Broadcasting Example",
        language: "python",
        code: `import numpy as np

matrix = np.array([[1, 2], [3, 4], [5, 6]])
offset = np.array([10, 20])
print(matrix + offset)`,
      },
    ],
    capstone:
      "Analyze a numeric dataset using only NumPy, including cleaning, transformations, summary statistics, and vectorized feature engineering.",
  },
  pandas: {
    description:
      "Learn Pandas from Series and DataFrames to cleaning, grouping, reshaping, and practical analysis pipelines.",
    foundations: [
      "Start with Series, DataFrames, indexing, selecting columns, filtering rows, and loading CSV data into a workable table structure.",
      "Understand missing values, type conversion, sorting, and simple aggregations because real-world data is rarely clean.",
      "Practice writing readable, step-by-step transformations instead of chaining everything into one dense line.",
    ],
    intermediate: [
      "Study groupby, merge, pivoting, datetime handling, feature creation, and common exploratory analysis workflows.",
      "Learn how to diagnose duplicate rows, inconsistent categories, and accidental data loss during transformations.",
      "Use notebook workflows carefully and document why each cleaning step exists.",
    ],
    advanced: [
      "Move into pipeline design, performance tuning, memory usage, window operations, and robust analysis for production or reporting contexts.",
      "Understand when Pandas is the right tool and when SQL, Polars, or distributed systems may be a better fit.",
      "Study reproducibility and communication because analysis that cannot be explained clearly is difficult to trust.",
    ],
    codeBlocks: [
      {
        title: "Load and Filter Data",
        language: "python",
        code: `import pandas as pd

df = pd.read_csv("students.csv")
top_students = df[df["score"] >= 80][["name", "score"]]
print(top_students.head())`,
      },
      {
        title: "Group and Aggregate",
        language: "python",
        code: `import pandas as pd

sales = pd.DataFrame({
    "city": ["Delhi", "Delhi", "Pune", "Pune"],
    "amount": [1200, 800, 950, 1100]
})

summary = sales.groupby("city", as_index=False)["amount"].sum()
print(summary)`,
      },
    ],
    capstone:
      "Clean and analyze a messy business dataset, then produce a reproducible report with grouped metrics and visual-ready tables.",
  },
  nodejs: {
    description:
      "Learn Node.js from modules and scripts to APIs, async architecture, streams, and production backend patterns.",
    foundations: [
      "Start with the runtime model, modules, package management, file system access, environment variables, and basic HTTP concepts.",
      "Understand that Node.js is JavaScript outside the browser with strengths in I or O-heavy workloads and tooling.",
      "Practice writing small scripts, servers, and automation tasks before jumping into large frameworks.",
    ],
    intermediate: [
      "Study Express-style APIs, middleware, async flows, databases, validation, logging, and how the event loop shapes performance.",
      "Learn about streams, buffers, process management, and how to structure a backend service for clarity and testability.",
      "Get comfortable with package scripts, project organization, and operational debugging.",
    ],
    advanced: [
      "Move into scaling strategies, worker threads, queues, observability, security hardening, and deployment behavior under load.",
      "Understand backpressure, memory leaks, connection handling, and the operational side of keeping a Node service healthy.",
      "Study architecture decisions for monoliths, microservices, and event-driven systems.",
    ],
    codeBlocks: [
      {
        title: "Simple HTTP Server",
        language: "javascript",
        code: `const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "Node.js server running" }));
});

server.listen(3000);`,
      },
      {
        title: "Async File Read",
        language: "javascript",
        code: `const fs = require("fs/promises");

async function readConfig() {
  const file = await fs.readFile("package.json", "utf8");
  const config = JSON.parse(file);
  console.log(config.name);
}

readConfig().catch(console.error);`,
      },
    ],
    capstone:
      "Build a REST API with validation, database access, structured logging, and a background job for asynchronous work.",
  },
  dsa: {
    description:
      "Learn data structures and algorithms from arrays and complexity basics to trees, graphs, dynamic programming, and interview-grade problem solving.",
    foundations: [
      "Start with time and space complexity, arrays, strings, linked lists, stacks, queues, hashing, and common traversal patterns.",
      "Practice dry-running algorithms on paper because most confusion comes from state transitions, not the final syntax.",
      "Understand brute force before optimization so improved solutions feel motivated rather than magical.",
    ],
    intermediate: [
      "Study recursion, binary search, sorting, trees, heaps, graphs, sliding window, two pointers, prefix sums, and backtracking.",
      "Learn to identify patterns from constraints such as sorted input, repeated subproblems, or the need for fast lookups.",
      "Write clean helper functions and test small cases first to avoid losing time in implementation details.",
    ],
    advanced: [
      "Move into dynamic programming, tries, union-find, shortest paths, segment trees, greedy proofs, and amortized analysis.",
      "Understand tradeoffs between theoretical optimality and implementation risk under interview time pressure.",
      "Study how real systems use these structures, not just how coding platforms present them.",
    ],
    codeBlocks: [
      {
        title: "Binary Search",
        language: "cpp",
        code: `int binarySearch(vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
      },
      {
        title: "Dynamic Programming",
        language: "python",
        code: `def climb_stairs(n):
    if n <= 2:
        return n

    first, second = 1, 2
    for _ in range(3, n + 1):
        first, second = second, first + second
    return second`,
      },
    ],
    capstone:
      "Create a personal DSA workbook containing pattern notes, traced examples, and solved problems from arrays to dynamic programming.",
  },
  typescript: {
    description:
      "Learn TypeScript from types and interfaces to generics, narrowing, API contracts, and safer large-scale JavaScript.",
    foundations: [
      "Start with primitive types, arrays, objects, functions, interfaces, and type aliases so TypeScript feels like helpful guidance rather than friction.",
      "Understand compile-time checking, why types do not exist at runtime, and how TypeScript improves confidence in refactors.",
      "Practice annotating small JavaScript programs and fixing the errors until the feedback loop becomes natural.",
    ],
    intermediate: [
      "Study unions, intersections, generics, type narrowing, enums or literal unions, and typed async code.",
      "Learn how to model APIs, props, configuration objects, and return values clearly instead of using any as an escape hatch.",
      "Get comfortable reading library types and compiler messages.",
    ],
    advanced: [
      "Move into advanced generics, utility types, mapped types, discriminated unions, declaration files, and framework integration.",
      "Understand the tradeoff between maximal type cleverness and types that a team can actually maintain.",
      "Study configuration choices, strict mode, and migration strategies for existing JavaScript projects.",
    ],
    codeBlocks: [
      {
        title: "Typed Function",
        language: "typescript",
        code: `type Course = {
  id: number;
  title: string;
  isPublished: boolean;
};

function publish(course: Course): Course {
  return { ...course, isPublished: true };
}`,
      },
      {
        title: "Generic Helper",
        language: "typescript",
        code: `function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const first = firstItem(["HTML", "CSS", "JS"]);`,
      },
    ],
    capstone:
      "Convert a medium-sized JavaScript app to strict TypeScript while improving API contracts and reducing runtime mistakes.",
  },
  angular: {
    description:
      "Learn Angular from components and templates to services, RxJS, forms, routing, and enterprise application structure.",
    foundations: [
      "Start with components, templates, interpolation, property binding, event binding, and the Angular CLI workflow.",
      "Understand modules or the current standalone component approach used by your project, dependency injection, and how Angular structures apps.",
      "Practice building small screens with clear data flow between templates and component logic.",
    ],
    intermediate: [
      "Study services, routing, reactive forms, lifecycle hooks, HTTP communication, and observable-based state handling with RxJS.",
      "Learn when to use template-driven forms versus reactive forms and how to validate user input cleanly.",
      "Get comfortable with reusable components, pipes, and testable service design.",
    ],
    advanced: [
      "Move into lazy loading, performance tuning, change detection strategy, architecture boundaries, and large-scale team workflows.",
      "Understand state management tradeoffs, strongly typed forms, and production concerns around security and maintainability.",
      "Study how Angular supports enterprise applications where consistency and tooling matter deeply.",
    ],
    codeBlocks: [
      {
        title: "Standalone Component",
        language: "typescript",
        code: `import { Component } from "@angular/core";

@Component({
  selector: "app-counter",
  standalone: true,
  template: \`
    <button (click)="count = count + 1">Count: {{ count }}</button>
  \`,
})
export class CounterComponent {
  count = 0;
}`,
      },
      {
        title: "Service Example",
        language: "typescript",
        code: `import { Injectable } from "@angular/core";

@Injectable({ providedIn: "root" })
export class LessonService {
  getLessons() {
    return ["Arrays", "Stacks", "Queues"];
  }
}`,
      },
    ],
    capstone:
      "Build a dashboard app with routing, services, reactive forms, and an API-backed feature module.",
  },
  angularjs: {
    description:
      "Learn AngularJS as a legacy framework, including directives, scopes, controllers, and safe migration-minded maintenance.",
    foundations: [
      "Start with the MVC-style mental model, modules, controllers, directives, expressions, and two-way binding.",
      "Understand scopes, digest cycles, and why AngularJS code behaves differently from modern component-first frameworks.",
      "Practice reading and maintaining existing code rather than expecting current best practices to map directly.",
    ],
    intermediate: [
      "Study services, dependency injection, routing, forms, filters, and directive-based reusable behavior.",
      "Learn how to reduce coupling and avoid excessive logic inside templates or controllers.",
      "Get comfortable with maintenance tasks such as replacing brittle bindings and adding tests around legacy behavior.",
    ],
    advanced: [
      "Advanced AngularJS work usually involves stabilization, risk reduction, and migration planning to newer frameworks.",
      "Understand performance issues around watchers, large templates, and two-way binding-heavy pages.",
      "Learn how to carve out islands of modern code while preserving business-critical legacy flows.",
    ],
    codeBlocks: [
      {
        title: "Controller Example",
        language: "javascript",
        code: `angular.module("app", [])
  .controller("MainCtrl", function ($scope) {
    $scope.title = "AngularJS Basics";
  });`,
      },
      {
        title: "ng-repeat",
        language: "html",
        code: `<ul ng-app="app" ng-controller="MainCtrl">
  <li ng-repeat="topic in ['HTML', 'CSS', 'JS']">{{ topic }}</li>
</ul>`,
      },
    ],
    capstone:
      "Audit a legacy AngularJS module, document its flows, and create a migration plan toward a modern component architecture.",
  },
  git: {
    description:
      "Learn Git from commits and branches to collaboration, history inspection, rebasing, and safe day-to-day workflows.",
    foundations: [
      "Start with repositories, commits, branches, staging, and the mental model that Git records snapshots rather than simple file diffs in isolation.",
      "Practice status, add, commit, log, and diff until you can describe exactly what changed and what is still uncommitted.",
      "Learn small, intentional commits because clean history is a collaboration tool, not just a personal backup.",
    ],
    intermediate: [
      "Study merge, rebase, pull requests, stash, restore, cherry-pick, and how remote branches map to local work.",
      "Understand conflict resolution calmly by reading both sides and deciding the intended final state instead of accepting random chunks.",
      "Use history inspection commands to answer questions about bugs, regressions, and ownership.",
    ],
    advanced: [
      "Move into branch strategy, bisect, reflog, release flows, protected branches, and recovery from common mistakes without panic.",
      "Learn the safety implications of rewriting history and when force-pushing is acceptable or dangerous.",
      "Study how teams use Git to support code review, deployment, and incident response.",
    ],
    codeBlocks: [
      {
        title: "Core Workflow",
        language: "bash",
        code: `git status
git add src/app/page.tsx
git commit -m "Add home page improvements"`,
      },
      {
        title: "Inspecting History",
        language: "bash",
        code: `git log --oneline --graph --decorate -10
git diff HEAD~1..HEAD
git show <commit-hash>`,
      },
    ],
    capstone:
      "Manage a real feature branch from start to merge, including review feedback, conflict resolution, and a clean final history.",
  },
  postgresql: {
    description:
      "Learn PostgreSQL from relational basics to advanced querying, JSON support, indexing, and production administration.",
    foundations: [
      "Start with tables, keys, CRUD queries, data types, and schema modeling in a PostgreSQL environment.",
      "Understand how PostgreSQL balances strong relational features with support for practical modern workloads.",
      "Practice building schemas with constraints that protect data quality instead of relying only on application code.",
    ],
    intermediate: [
      "Study joins, indexes, transactions, CTEs, views, JSON columns, and query optimization using EXPLAIN.",
      "Learn how PostgreSQL supports both transactional applications and analytical queries with strong SQL features.",
      "Get comfortable with migrations, backups, and local development workflows.",
    ],
    advanced: [
      "Move into window functions, partitioning, extensions, replication concepts, lock behavior, and operational tuning.",
      "Understand when advanced PostgreSQL features simplify application design and when they add unnecessary complexity.",
      "Study observability and schema evolution for long-lived systems.",
    ],
    codeBlocks: [
      {
        title: "Window Function",
        language: "sql",
        code: `SELECT
  name,
  department,
  salary,
  RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank
FROM employees;`,
      },
      {
        title: "JSON Query",
        language: "sql",
        code: `SELECT id, metadata->>'level' AS level
FROM courses
WHERE metadata->>'status' = 'published';`,
      },
    ],
    capstone:
      "Build a PostgreSQL-backed app with relational tables, JSON metadata, indexes, and reporting queries.",
  },
  mongodb: {
    description:
      "Learn MongoDB from documents and collections to schema design, aggregation, indexing, and scalable application patterns.",
    foundations: [
      "Start with collections, documents, BSON, CRUD operations, and the difference between document modeling and relational modeling.",
      "Understand embedding versus referencing and why schema flexibility still requires thoughtful design.",
      "Practice inserting, querying, updating, and deleting sample application data.",
    ],
    intermediate: [
      "Study indexes, aggregation pipelines, schema validation, transactions where needed, and application-side modeling tradeoffs.",
      "Learn how to design for the query patterns you actually need rather than storing data arbitrarily.",
      "Get comfortable with drivers, connection handling, and migration-like evolution of document structures.",
    ],
    advanced: [
      "Move into sharding concepts, replication, operational monitoring, and performance tuning for read-heavy or write-heavy workloads.",
      "Understand consistency tradeoffs, duplication patterns, and how to avoid document growth problems.",
      "Study production backup and restore strategy before relying on the database in serious projects.",
    ],
    codeBlocks: [
      {
        title: "Insert and Query",
        language: "javascript",
        code: `db.posts.insertOne({
  title: "MongoDB Basics",
  tags: ["database", "nosql"],
  published: true
});

db.posts.find({ published: true });`,
      },
      {
        title: "Aggregation Pipeline",
        language: "javascript",
        code: `db.orders.aggregate([
  { $group: { _id: "$city", totalSales: { $sum: "$amount" } } },
  { $sort: { totalSales: -1 } }
]);`,
      },
    ],
    capstone:
      "Model a content platform in MongoDB, justify the document design, and build indexed query patterns around real use cases.",
  },
  asp: {
    description:
      "Learn ASP and ASP.NET concepts from server-side rendering basics to structured web application development on Microsoft stacks.",
    foundations: [
      "Start by understanding server-side page generation, request-response flow, forms, state, and how classic ASP evolved into modern ASP.NET practices.",
      "Learn the role of routing, controllers or pages, views, and server-rendered logic in web applications on the .NET platform.",
      "Practice building simple forms and data-backed pages.",
    ],
    intermediate: [
      "Study authentication, model binding, validation, dependency injection, data access, and project organization.",
      "Understand how ASP.NET applications separate concerns and why middleware and configuration matter.",
      "Get comfortable with deployment environments and configuration management.",
    ],
    advanced: [
      "Move into API design, performance, security hardening, observability, and maintainable architecture on larger .NET systems.",
      "Learn migration considerations if you are maintaining older ASP-style code while adopting newer ASP.NET patterns.",
      "Study how to keep business logic separate from UI and infrastructure concerns.",
    ],
    codeBlocks: [
      {
        title: "Controller Action",
        language: "csharp",
        code: `public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }
}`,
      },
      {
        title: "Razor Snippet",
        language: "cshtml",
        code: `@model string
<h1>@Model</h1>
<p>Welcome to ASP.NET learning.</p>`,
      },
    ],
    capstone:
      "Build a data-driven ASP.NET web app with validation, authentication, and a clean layered structure.",
  },
  ai: {
    description:
      "Learn AI from core terminology and model categories to training workflows, evaluation, and practical product thinking.",
    foundations: [
      "Start with what artificial intelligence means in practice, including rules-based systems, machine learning, and modern model-driven approaches.",
      "Understand data, labels, features, training, inference, and evaluation so AI feels concrete rather than mystical.",
      "Learn common tasks like classification, regression, generation, recommendation, and search.",
    ],
    intermediate: [
      "Study supervised versus unsupervised learning, model selection, embeddings, prompt design, and evaluation metrics.",
      "Practice comparing outputs critically and documenting assumptions about data quality and model behavior.",
      "Learn how AI systems fit into products through pipelines, feedback loops, and human oversight.",
    ],
    advanced: [
      "Move into ethics, bias, hallucination risk, monitoring, retrieval augmentation, fine-tuning concepts, and production tradeoffs.",
      "Understand latency, cost, privacy, alignment, and why deployment is as important as the model itself.",
      "Study failure analysis because responsible AI work depends on careful observation and iteration.",
    ],
    codeBlocks: [
      {
        title: "Simple Classification Workflow",
        language: "python",
        code: `# Pseudocode for a typical ML workflow
data = load_dataset()
features, labels = prepare_features(data)
model = train_model(features, labels)
score = evaluate(model, features, labels)
print(score)`,
      },
      {
        title: "Prompting Example",
        language: "text",
        code: `Role: Explain recursion to a beginner.
Context: The learner knows loops but not stack frames.
Task: Use one analogy, one code example, and one warning about base cases.`,
      },
    ],
    capstone:
      "Design a small AI-assisted feature with clear user value, evaluation criteria, guardrails, and human-in-the-loop review.",
  },
  r: {
    description:
      "Learn R from syntax and vectors to data analysis, visualization, statistical workflows, and reproducible reporting.",
    foundations: [
      "Start with vectors, data frames, indexing, functions, and basic script execution in R.",
      "Understand how R is optimized for statistics and data analysis, with strong support for tabular operations and visualization.",
      "Practice reading datasets, subsetting rows and columns, and computing descriptive summaries.",
    ],
    intermediate: [
      "Study packages like dplyr and ggplot2, data wrangling, factors, hypothesis tests, and reproducible notebooks or reports.",
      "Learn pipe-based workflows and how to write analysis code that remains readable weeks later.",
      "Get comfortable with statistical thinking, not just syntax translation from other languages.",
    ],
    advanced: [
      "Move into modeling workflows, package development basics, advanced visualization, and communicating statistical uncertainty responsibly.",
      "Understand when R is ideal and when another tool may be better for deployment or systems work.",
      "Study reproducibility so results can be trusted and reviewed.",
    ],
    codeBlocks: [
      {
        title: "Vector and Summary",
        language: "r",
        code: `scores <- c(72, 88, 91, 67)
mean(scores)
summary(scores)`,
      },
      {
        title: "Data Frame Filter",
        language: "r",
        code: `students <- data.frame(
  name = c("Asha", "Rohan", "Neha"),
  score = c(90, 75, 84)
)

subset(students, score >= 80)`,
      },
    ],
    capstone:
      "Build an end-to-end analysis report in R using real data, visualizations, and clear statistical explanations.",
  },
  go: {
    description:
      "Learn Go from syntax and structs to concurrency, interfaces, APIs, and production systems programming.",
    foundations: [
      "Start with variables, functions, slices, maps, structs, and the simple syntax that makes Go approachable and explicit.",
      "Understand package structure, error returns, and why Go favors readability and composition over heavy abstraction.",
      "Practice writing command-line tools and tiny servers to build confidence quickly.",
    ],
    intermediate: [
      "Study interfaces, methods, modules, testing, JSON handling, and HTTP server development.",
      "Learn idiomatic error handling, dependency boundaries, and how to keep code simple under growth.",
      "Get comfortable with the standard library before relying heavily on external packages.",
    ],
    advanced: [
      "Move into goroutines, channels, concurrency patterns, context propagation, profiling, and production observability.",
      "Understand the tradeoffs between simplicity and flexibility in Go architecture.",
      "Study deployment and performance behaviors common in backend services written in Go.",
    ],
    codeBlocks: [
      {
        title: "Struct Example",
        language: "go",
        code: `package main

import "fmt"

type Course struct {
    Title string
}

func main() {
    course := Course{Title: "Go Basics"}
    fmt.Println(course.Title)
}`,
      },
      {
        title: "Goroutine Example",
        language: "go",
        code: `package main

import (
    "fmt"
    "time"
)

func main() {
    go func() {
        fmt.Println("running in a goroutine")
    }()
    time.Sleep(100 * time.Millisecond)
}`,
      },
    ],
    capstone:
      "Build a concurrent API service in Go with clear package boundaries, tests, and observability hooks.",
  },
  kotlin: {
    description:
      "Learn Kotlin from syntax and null safety to classes, coroutines, Android development, and expressive modern programming.",
    foundations: [
      "Start with variables, functions, classes, collections, control flow, and Kotlin's concise syntax.",
      "Understand null safety, data classes, and the features that reduce boilerplate compared with older JVM patterns.",
      "Practice small console or Android-ready examples that reinforce readable code.",
    ],
    intermediate: [
      "Study extension functions, sealed classes, generics, collections pipelines, and coroutine basics.",
      "Learn how Kotlin improves domain modeling and safer API design on the JVM.",
      "Get comfortable with interop when working with Java libraries or existing codebases.",
    ],
    advanced: [
      "Move into coroutine architecture, flow, Android app structure, DSL design, and performance-aware Kotlin on larger apps.",
      "Understand where Kotlin's expressiveness helps and where clever syntax can reduce readability.",
      "Study testing, dependency injection, and production app structure.",
    ],
    codeBlocks: [
      {
        title: "Data Class",
        language: "kotlin",
        code: `data class Student(val name: String, val score: Int)

fun main() {
    val student = Student("Ira", 95)
    println(student)
}`,
      },
      {
        title: "Collection Pipeline",
        language: "kotlin",
        code: `fun main() {
    val numbers = listOf(1, 2, 3, 4, 5)
    val squares = numbers.filter { it % 2 == 1 }.map { it * it }
    println(squares)
}`,
      },
    ],
    capstone:
      "Build a Kotlin app or service that uses null-safe models, asynchronous workflows, and clear domain abstractions.",
  },
  swift: {
    description:
      "Learn Swift from syntax and optionals to structs, protocols, async patterns, and Apple platform development.",
    foundations: [
      "Start with variables, constants, functions, control flow, arrays, dictionaries, and optionals.",
      "Understand value types, structs, enums, and why Swift emphasizes safety and clarity.",
      "Practice building small programs that model real data before diving into UI frameworks.",
    ],
    intermediate: [
      "Study classes, protocols, extensions, closures, error handling, and collection transformations.",
      "Learn how Swift is used in iOS and macOS development, with attention to code readability and safe defaults.",
      "Get comfortable reasoning about optional unwrapping and avoiding forced assumptions.",
    ],
    advanced: [
      "Move into concurrency, protocol-oriented design, performance tradeoffs, and app architecture patterns.",
      "Understand how SwiftUI or UIKit projects benefit from strong modeling and state discipline.",
      "Study testing and maintainability for long-lived Apple platform apps.",
    ],
    codeBlocks: [
      {
        title: "Struct Example",
        language: "swift",
        code: `struct Course {
    let title: String
}

let course = Course(title: "Swift Basics")
print(course.title)`,
      },
      {
        title: "Optional Handling",
        language: "swift",
        code: `let name: String? = "Aarav"

if let unwrappedName = name {
    print("Hello, \\(unwrappedName)")
}`,
      },
    ],
    capstone:
      "Build a small Swift app with structured models, async data loading, and a clean view-model boundary.",
  },
  sass: {
    description:
      "Learn Sass from variables and nesting to mixins, partials, architecture, and scalable styling workflows.",
    foundations: [
      "Start with variables, nesting, partials, and imports or the modern module system so repetitive CSS becomes easier to manage.",
      "Understand how Sass extends CSS without changing the need for good naming and clean structure.",
      "Practice organizing styles for a small multi-page site.",
    ],
    intermediate: [
      "Study mixins, functions, loops, maps, and modular file organization for reusable design tokens and component patterns.",
      "Learn how to avoid over-nesting and outputting overly specific CSS that becomes hard to override.",
      "Use Sass to create maintainable systems rather than clever one-off tricks.",
    ],
    advanced: [
      "Move into design tokens, theming, architecture conventions, and integrating Sass into modern build pipelines.",
      "Understand when native CSS features now replace older Sass patterns and when Sass still adds clear value.",
      "Study collaboration concerns so compiled output remains predictable.",
    ],
    codeBlocks: [
      {
        title: "Variables and Nesting",
        language: "scss",
        code: `$accent: #2dd4bf;

.card {
  padding: 1.5rem;
  border-radius: 1rem;

  h2 {
    color: $accent;
  }
}`,
      },
      {
        title: "Mixin Example",
        language: "scss",
        code: `@mixin center-flex {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero {
  @include center-flex;
}`,
      },
    ],
    capstone:
      "Create a modular Sass architecture for a blog UI with tokens, reusable mixins, and organized component partials.",
  },
  vue: {
    description:
      "Learn Vue from template syntax and reactivity to components, composables, routing, and maintainable front-end architecture.",
    foundations: [
      "Start with template syntax, reactive state, event handling, conditional rendering, and list rendering.",
      "Understand Vue's component model and how single-file components combine template, logic, and style cleanly.",
      "Practice building small UIs that react to user input without overcomplicating state.",
    ],
    intermediate: [
      "Study props, emits, computed values, watchers, composables, forms, and routing with realistic examples.",
      "Learn the Composition API and how it helps organize logic around features rather than lifecycle fragments.",
      "Get comfortable debugging reactivity issues and data-flow mistakes.",
    ],
    advanced: [
      "Move into state management, SSR or SSG concepts, performance, code splitting, and architecture for larger applications.",
      "Understand tradeoffs between simple reactive code and abstracted composable-heavy designs.",
      "Study testing and accessibility in Vue interfaces.",
    ],
    codeBlocks: [
      {
        title: "Reactive Counter",
        language: "vue",
        code: `<script setup>
import { ref } from "vue";

const count = ref(0);
</script>

<template>
  <button @click="count++">Count: {{ count }}</button>
</template>`,
      },
      {
        title: "Computed Property",
        language: "vue",
        code: `<script setup>
import { computed, ref } from "vue";

const marks = ref([72, 88, 91]);
const average = computed(() => marks.value.reduce((a, b) => a + b, 0) / marks.value.length);
</script>`,
      },
    ],
    capstone:
      "Build a Vue learning dashboard with composables, routing, async data loading, and a clear component tree.",
  },
  "gen-ai": {
    description:
      "Learn generative AI from model behavior and prompting to retrieval, evaluation, agent workflows, and responsible deployment.",
    foundations: [
      "Start with tokens, prompts, context windows, embeddings, generation, and the limits of model reliability.",
      "Understand the difference between instructing a model, grounding it with retrieved data, and fine-tuning it on domain behavior.",
      "Practice writing prompts that define role, context, task, constraints, and output format clearly.",
    ],
    intermediate: [
      "Study retrieval-augmented generation, prompt templates, evaluation sets, safety checks, structured output, and cost-latency tradeoffs.",
      "Learn how chat, completion, and tool-using workflows differ in product design.",
      "Get comfortable comparing prompt changes with measured outcomes instead of relying on intuition alone.",
    ],
    advanced: [
      "Move into agent design, memory, guardrails, observability, hallucination mitigation, caching, and production evaluation pipelines.",
      "Understand where human review is essential and how to design systems that fail safely.",
      "Study governance, privacy, and abuse prevention alongside model quality.",
    ],
    codeBlocks: [
      {
        title: "Prompt Template",
        language: "text",
        code: `System: You are a patient programming tutor.
User goal: Learn linked lists.
Constraints: Use one analogy, one code example, and one practice question.
Output: Short lesson with headings.`,
      },
      {
        title: "RAG Workflow",
        language: "text",
        code: `1. Chunk trusted documents.
2. Create embeddings.
3. Retrieve relevant chunks.
4. Inject them into the prompt.
5. Evaluate faithfulness and usefulness.`,
      },
    ],
    capstone:
      "Build a domain-specific GenAI assistant with retrieval, evaluation cases, and explicit safety boundaries.",
  },
  scipy: {
    description:
      "Learn SciPy from scientific computing basics to optimization, signal processing, statistics, and numerical problem solving.",
    foundations: [
      "Start with the relationship between NumPy and SciPy, and learn which scientific tasks SciPy extends beyond raw array operations.",
      "Understand modules for optimization, linear algebra, interpolation, signal processing, and statistics.",
      "Practice solving small mathematical problems with clear inputs and expected outputs.",
    ],
    intermediate: [
      "Study optimization routines, probability distributions, integration, interpolation, and domain-specific subpackages relevant to your work.",
      "Learn to read function signatures carefully because scientific APIs often depend on strong assumptions about data shape and parameters.",
      "Use plotting or printed diagnostics to verify that numerical outputs make sense.",
    ],
    advanced: [
      "Move into numerical stability, algorithm choice, performance, solver behavior, and reproducible scientific workflows.",
      "Understand how SciPy fits into broader data science and engineering pipelines with Pandas, NumPy, and visualization tools.",
      "Study documentation-driven experimentation when facing unfamiliar routines.",
    ],
    codeBlocks: [
      {
        title: "Optimization Example",
        language: "python",
        code: `from scipy.optimize import minimize

def objective(x):
    return (x[0] - 3) ** 2

result = minimize(objective, x0=[0])
print(result.x)`,
      },
      {
        title: "Statistics Example",
        language: "python",
        code: `from scipy import stats

scores = [72, 88, 91, 67, 80]
print(stats.describe(scores))`,
      },
    ],
    capstone:
      "Solve a real scientific or optimization problem with SciPy and explain the assumptions behind the chosen method.",
  },
  aws: {
    description:
      "Learn AWS from core cloud services to deployment, security, observability, and scalable architecture design.",
    foundations: [
      "Start with the global infrastructure model, regions, availability zones, IAM, EC2, S3, and basic networking vocabulary.",
      "Understand the difference between compute, storage, database, and managed service layers.",
      "Practice deploying a tiny app and storing static assets in the simplest workable setup.",
    ],
    intermediate: [
      "Study VPC basics, RDS, Lambda, CloudWatch, load balancers, DNS, and deployment workflows with clear responsibilities.",
      "Learn least-privilege thinking in IAM and how configuration mistakes often become security problems.",
      "Get comfortable estimating cost and identifying unnecessary always-on resources.",
    ],
    advanced: [
      "Move into high availability, autoscaling, infrastructure as code, disaster recovery, multi-account setups, and observability strategy.",
      "Understand tradeoffs between managed services and operational control.",
      "Study secure-by-default patterns so architecture scales without multiplying risk.",
    ],
    codeBlocks: [
      {
        title: "AWS CLI Example",
        language: "bash",
        code: `aws s3 mb s3://my-learning-bucket
aws s3 cp index.html s3://my-learning-bucket`,
      },
      {
        title: "Infrastructure Workflow",
        language: "text",
        code: `1. Define infrastructure as code.
2. Review IAM permissions.
3. Deploy to a staging account.
4. Validate logs and alarms.
5. Promote to production with rollback steps.`,
      },
    ],
    capstone:
      "Deploy a full-stack application on AWS with storage, compute, logs, IAM, and a documented cost-aware architecture.",
  },
  cybersecurity: {
    description:
      "Learn cybersecurity from core principles and common vulnerabilities to defense, monitoring, and incident response.",
    foundations: [
      "Start with CIA triad principles, authentication, authorization, encryption basics, and common attack categories.",
      "Understand vulnerabilities such as SQL injection, XSS, weak passwords, insecure configuration, and social engineering.",
      "Practice secure habits early, especially input validation, least privilege, and patch awareness.",
    ],
    intermediate: [
      "Study threat modeling, network basics, secure coding reviews, log analysis, and incident response procedures.",
      "Learn how attackers chain together small weaknesses and why layered defense matters.",
      "Get comfortable reading advisories, CVE reports, and security-relevant system logs.",
    ],
    advanced: [
      "Move into penetration testing concepts, hardening at scale, cloud security, detection engineering, and forensics.",
      "Understand the balance between security, developer velocity, and operational practicality.",
      "Study how to create repeatable security review processes instead of relying on heroic manual effort.",
    ],
    codeBlocks: [
      {
        title: "Input Validation Example",
        language: "javascript",
        code: `function sanitizeUsername(value) {
  return value.trim().replace(/[^a-zA-Z0-9_-]/g, "");
}`,
      },
      {
        title: "Security Checklist",
        language: "text",
        code: `1. Validate all input.
2. Escape or encode output.
3. Use least-privilege access.
4. Rotate secrets safely.
5. Monitor logs and alerts.`,
      },
    ],
    capstone:
      "Perform a security review of a small web app and document vulnerabilities, risks, mitigations, and follow-up checks.",
  },
  "data-science": {
    description:
      "Learn data science from problem framing and analysis to modeling, experimentation, and communicating trustworthy insights.",
    foundations: [
      "Start with problem definition, data collection, cleaning, descriptive statistics, and visualization.",
      "Understand that most data science work is about asking good questions and handling messy data, not jumping straight into models.",
      "Practice building clear analysis narratives from simple datasets.",
    ],
    intermediate: [
      "Study feature engineering, model validation, train-test splits, hypothesis testing, experiment design, and storytelling with charts.",
      "Learn to measure success with business-aware metrics rather than only model accuracy.",
      "Get comfortable with notebooks, reports, and reproducible workflows.",
    ],
    advanced: [
      "Move into causal thinking, model monitoring, data pipelines, ethical considerations, uncertainty communication, and production collaboration.",
      "Understand how to work with engineering, product, and stakeholders so analysis leads to useful decisions.",
      "Study what makes a result trustworthy, reproducible, and explainable.",
    ],
    codeBlocks: [
      {
        title: "Simple Analysis Flow",
        language: "python",
        code: `import pandas as pd

df = pd.read_csv("sales.csv")
print(df.describe())
print(df.groupby("region")["revenue"].mean())`,
      },
      {
        title: "Project Outline",
        language: "text",
        code: `1. Define the business question.
2. Gather and clean the data.
3. Explore patterns visually.
4. Build and evaluate a model if needed.
5. Communicate findings with caveats.`,
      },
    ],
    capstone:
      "Complete an end-to-end data science project with framing, cleaning, analysis, modeling, and stakeholder-ready communication.",
  },
  "intro-to-programming": {
    description:
      "Learn programming from first principles, including logic, variables, control flow, functions, debugging, and project thinking.",
    foundations: [
      "Start by understanding what a program is: a precise set of instructions that transform input into output.",
      "Learn variables, data types, conditionals, loops, and functions using simple everyday examples.",
      "Focus on tracing logic step by step so code stops feeling magical.",
    ],
    intermediate: [
      "Study collections, decomposition, debugging, naming, and the habit of solving problems in smaller pieces.",
      "Learn how to read error messages and use them as guidance instead of as signs that you are stuck.",
      "Practice writing tiny programs from scratch rather than only modifying completed examples.",
    ],
    advanced: [
      "Advanced beginners revisit fundamentals with stronger abstraction, clearer naming, testing habits, and better reasoning about tradeoffs.",
      "Understand that the transition from beginner to intermediate happens when you can design the solution before typing the syntax.",
      "Study how different languages express the same core ideas differently.",
    ],
    codeBlocks: [
      {
        title: "Variables and Conditions",
        language: "python",
        code: `temperature = 32

if temperature > 30:
    print("It is hot today")
else:
    print("The weather is mild")`,
      },
      {
        title: "Function Example",
        language: "python",
        code: `def area_of_rectangle(length, width):
    return length * width

print(area_of_rectangle(5, 3))`,
      },
    ],
    capstone:
      "Build a mini console app such as a calculator or quiz game to practice variables, conditions, loops, and functions together.",
  },
  "intro-to-html-css": {
    description:
      "Learn how websites are built using HTML for structure and CSS for presentation, from first page to responsive layout.",
    foundations: [
      "Start with the idea that HTML provides meaning and structure while CSS controls appearance and layout.",
      "Learn headings, paragraphs, links, images, lists, colors, spacing, and the box model.",
      "Build simple pages by changing one tag or style at a time and immediately refreshing the browser.",
    ],
    intermediate: [
      "Study semantic HTML, Flexbox, responsive spacing, typography choices, and reusable class naming.",
      "Learn how to inspect elements in the browser and connect the rendered page to the code that produced it.",
      "Practice recreating simple cards, navigation bars, and article pages.",
    ],
    advanced: [
      "Advanced beginners should focus on accessibility, clean structure, responsive thinking, and avoiding div-only layouts.",
      "Understand how a design system begins with simple consistency in spacing, colors, and naming.",
      "Study how HTML and CSS decisions affect SEO, usability, and maintainability.",
    ],
    codeBlocks: [
      {
        title: "First Page",
        language: "html",
        code: `<h1>Hello Web</h1>
<p>I am learning HTML and CSS.</p>
<a href="/learn/css">Next: CSS</a>`,
      },
      {
        title: "Basic Styling",
        language: "css",
        code: `body {
  font-family: sans-serif;
  margin: 0;
  padding: 2rem;
}

h1 {
  color: #0f766e;
}`,
      },
    ],
    capstone:
      "Build a personal profile page with semantic HTML, attractive CSS, and a mobile-friendly layout.",
  },
  bash: {
    description:
      "Learn Bash from navigation and file operations to scripting, automation, and command-line productivity.",
    foundations: [
      "Start with the shell mental model, file paths, directories, commands, flags, and standard input-output.",
      "Practice pwd, ls, cd, mkdir, cp, mv, cat, and grep-style search commands in a safe workspace.",
      "Understand how the terminal helps you automate repetitive work instead of clicking through interfaces.",
    ],
    intermediate: [
      "Study variables, loops, conditionals, pipes, redirection, environment variables, and small shell scripts.",
      "Learn to combine commands carefully and debug scripts by echoing intermediate values.",
      "Get comfortable reading manual pages and command help output.",
    ],
    advanced: [
      "Move into robust scripting, quoting rules, exit codes, cron-like automation, and collaboration-friendly command usage.",
      "Understand the portability and safety implications of shell scripts in production workflows.",
      "Study how Bash integrates with Git, deployment, CI, and local tooling.",
    ],
    codeBlocks: [
      {
        title: "Useful Commands",
        language: "bash",
        code: `pwd
ls -la
mkdir notes
cd notes`,
      },
      {
        title: "Simple Script",
        language: "bash",
        code: `#!/usr/bin/env bash
name="Learner"
echo "Hello, $name"
for topic in html css javascript; do
  echo "Study $topic"
done`,
      },
    ],
    capstone:
      "Write a Bash script that creates project folders, initializes Git, and generates starter files safely.",
  },
  rust: {
    description:
      "Learn Rust from ownership and borrowing to traits, concurrency, error handling, and systems programming with safety.",
    foundations: [
      "Start with variables, functions, structs, enums, pattern matching, and the ownership model that defines Rust.",
      "Understand moves, borrowing, references, and why the compiler catches classes of bugs before runtime.",
      "Practice with small examples until ownership errors feel like guidance instead of punishment.",
    ],
    intermediate: [
      "Study vectors, hash maps, options, results, traits, modules, and error handling with idiomatic patterns.",
      "Learn lifetimes conceptually, even if you do not master every edge case immediately.",
      "Use cargo, tests, and standard library collections heavily while building confidence.",
    ],
    advanced: [
      "Move into concurrency, async ecosystems, macros, unsafe blocks, performance tuning, and systems-level design.",
      "Understand when Rust's strictness pays off in reliability, especially for long-lived or concurrent software.",
      "Study API design that feels ergonomic without hiding ownership realities.",
    ],
    codeBlocks: [
      {
        title: "Ownership-Friendly Function",
        language: "rust",
        code: `fn length(text: &str) -> usize {
    text.len()
}

fn main() {
    let name = String::from("Rust");
    println!("{}", length(&name));
}`,
      },
      {
        title: "Result Handling",
        language: "rust",
        code: `fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        return Err(String::from("Cannot divide by zero"));
    }
    Ok(a / b)
}`,
      },
    ],
    capstone:
      "Build a CLI tool in Rust with file handling, custom types, tests, and robust error handling.",
  },
  tools: {
    description:
      "Learn how development tools fit together, from editors and terminals to linters, package managers, debuggers, and deployment helpers.",
    foundations: [
      "Start with the core purpose of tools: reducing friction, improving consistency, and helping you work with confidence.",
      "Learn the role of editors, terminals, package managers, linters, formatters, and browser developer tools in a normal workflow.",
      "Focus on understanding what each tool solves before memorizing advanced configuration options.",
    ],
    intermediate: [
      "Study debugging workflows, reusable scripts, task runners, test commands, and editor productivity features that save real time.",
      "Learn how tools connect into a reliable loop: write code, run checks, inspect output, fix issues, and repeat.",
      "Practice choosing the simplest toolchain that still supports the project well.",
    ],
    advanced: [
      "Move into automation, team-wide consistency, CI integration, onboarding documentation, and performance of developer workflows.",
      "Understand the cost of over-tooling and the value of conventions that new contributors can learn quickly.",
      "Study how to document and standardize tools so the project becomes easier to maintain over time.",
    ],
    codeBlocks: [
      {
        title: "Example Toolchain",
        language: "text",
        code: `Editor: VS Code
Version control: Git
Runtime: Node.js
Package manager: npm
Quality checks: ESLint and tests`,
      },
      {
        title: "Workflow Loop",
        language: "bash",
        code: `npm install
npm run build
git status
git add .
git commit -m "Update learning content"`,
      },
    ],
    capstone:
      "Document a full development workflow for a project so a new contributor can install, run, verify, and contribute in one session.",
  },
};

function toParagraph(lines) {
  return lines.join(" ");
}

function formatNumberedItems(items) {
  return items.map((item, index) => `${index + 1}. ${item}`).join("\n");
}

function buildStageExpansion(topic, stageLabel, points) {
  return points.map((point, index) => ({
    title: `${stageLabel} Topic ${index + 1}`,
    body: `${point} When studying ${topic.title}, do not stop at the definition. You should be able to explain why this idea matters, where it appears in real projects, which mistakes beginners commonly make, and how to verify that your implementation is correct.`,
  }));
}

function buildSections(topic, detail) {
  const defaults = categoryDefaults[topic.category];
  const foundationList = formatNumberedItems(detail.foundations);
  const intermediateList = formatNumberedItems(detail.intermediate);
  const advancedList = formatNumberedItems(detail.advanced);

  const sections = [
    {
      title: "Who Should Learn This",
      body: `${detail.description} ${defaults.audience}`,
    },
    {
      title: "Complete Topic Map",
      body: `This tutorial is designed as a full learning path instead of a short article. Work through the concepts in this order so your understanding grows layer by layer.\n${foundationList}\n${intermediateList}\n${advancedList}`,
    },
    {
      title: "Beginner Foundations",
      body: `${defaults.beginner} At this stage, your goal is to build comfort with the syntax, vocabulary, and mental models that make ${topic.title} usable.\n${foundationList}`,
    },
    {
      title: "Intermediate Concepts",
      body: `${defaults.intermediate} Intermediate learning is where isolated syntax turns into real problem solving.\n${intermediateList}`,
    },
    {
      title: "Advanced Concepts",
      body: `${defaults.advanced} Advanced work means making better tradeoffs, building larger systems, and understanding why one design decision is stronger than another.\n${advancedList}`,
    },
  ];

  sections.push(...buildStageExpansion(topic, "Foundation", detail.foundations));
  sections.push(...buildStageExpansion(topic, "Intermediate", detail.intermediate));
  sections.push(...buildStageExpansion(topic, "Advanced", detail.advanced));

  detail.codeBlocks.forEach((block) => {
    sections.push({
      title: block.title,
      body: `Study the following ${block.language} example carefully, then change one part and observe how the output or behavior changes.\n\`\`\`${block.language}\n${block.code}\n\`\`\``,
    });
  });

  sections.push(
    {
      title: "How To Study This Topic Deeply",
      body: `For deep learning, do not read ${topic.title} passively. First, read the concept and restate it in your own words. Next, type the sample code manually instead of copy-pasting it. Then modify the example, break it on purpose, and fix it. Finally, build a tiny project or solve a small problem that forces you to use the concept without looking at the answer immediately.`,
    },
    {
      title: "Full Concept Coverage Checklist",
      body: `Before moving on, make sure you can explain the following areas with confidence.\nBeginner coverage:\n${foundationList}\nIntermediate coverage:\n${intermediateList}\nAdvanced coverage:\n${advancedList}`,
    },
    {
      title: "Practice Roadmap",
      body: `${defaults.practice} ${detail.capstone}`,
    },
    {
      title: "Project Ideas",
      body: `A good way to master ${topic.title} is to build in layers. Start with one micro project that uses only the beginner topics. Then build one medium project using the intermediate concepts. Finally, create one polished project that demonstrates the advanced ideas, documentation, testing, and thoughtful tradeoff decisions.`,
    },
    {
      title: "Interview And Revision Focus",
      body: `If you are learning ${topic.title} for placements, freelancing, or job readiness, focus on being able to define core terms clearly, compare similar concepts, write code without depending on autocomplete for every line, debug small mistakes quickly, and explain why your chosen solution is better than at least one alternative.`,
    },
    {
      title: "Common Mistakes",
      body: `A common mistake when learning ${topic.title} is rushing into advanced syntax before the foundational mental model is stable. Another is copying code without predicting what should happen first. Slow practice, small experiments, and regular explanation in your own words will make this topic stick.`,
    }
  );

  return sections;
}

function buildMdx(topic) {
  const detail = topicDetails[topic.id];
  const sections = buildSections(topic, detail);

  const intro = [
    `# Master ${topic.title}`,
    ``,
    `This guide takes you from beginner to advanced ${topic.title} concepts with practical examples, important ideas to master, and a clear progression for real projects.`,
    ``,
    `Use the sections below in order. If a topic feels heavy, slow down and practice the code samples before moving on.`,
    ``,
  ].join("\n");

  const body = sections
    .map((section) => `## ${section.title}\n${section.body}`)
    .join("\n\n");

  return `---
title: "${topic.title} Tutorial"
description: "${detail.description}"
---

${intro}${body}
`;
}

const contentDir = path.join(__dirname, "src", "content");
if (!fs.existsSync(contentDir)) {
  fs.mkdirSync(contentDir, { recursive: true });
}

for (const topic of topics) {
  const detail = topicDetails[topic.id];
  if (!detail) {
    throw new Error(`Missing content definition for topic: ${topic.id}`);
  }

  const filePath = path.join(contentDir, `${topic.id}.mdx`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
  fs.writeFileSync(filePath, buildMdx(topic), "utf8");
}

console.log(`Generated ${topics.length} tutorial files with beginner-to-advanced content.`);
