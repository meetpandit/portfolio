// Each skill can list where it was used. Skills with an empty `uses` list show no hover card.
const AGILE = "Agileinfoways (client projects)";

export const skills = [
  {
    label: "Backend",
    items: [
      {
        name: "Java",
        uses: [
          {
            project: "Apperone",
            text: "Built the Spring Boot backend with Spring Security and JWT for a multi-tenant platform with Admin, Manager and Customer roles.",
          },
          {
            project: "Paychex",
            text: "Developed and maintained backend microservices across multiple business domains of a live U.S. HR, payroll and benefits platform.",
          },
        ],
      },
      {
        name: "Node.js",
        uses: [
          {
            project: "Apperone",
            text: "Built Node.js and Express.js services, including Stripe payment handling and a real-time Socket.IO chatbot.",
          },
          {
            project: "Bite Ninja",
            text: "Designed the QuickBooks integration architecture in Node.js and built scripts to synchronize QuickBooks data with the application.",
          },
          {
            project: "Aarchik Solution",
            text: "Built frontend and backend features as part of the MEAN stack in a startup environment.",
          },
        ],
      },
      {
        name: "NestJS",
        uses: [
          {
            project: "Finishr (personal project)",
            text: "Built the modular NestJS 10 backend with JWT/RBAC, a milestone evaluation engine, SSE notifications and payment integrations.",
          },
          {
            project: "InnerTrinity (personal project)",
            text: "Built the NestJS 11 REST API with Passport JWT, rate limiting, BullMQ jobs, Razorpay payments and Swagger docs.",
          },
          {
            project: "Connectedlife",
            text: "Architected core application modules, redesigned the RBAC system and SaaS architecture, and built the platform's integrations.",
          },
        ],
      },
      {
        name: "Python",
        uses: [
          {
            project: "Paychex",
            text: "Built reporting workflows generating structured business reports across a multi-database setup (Oracle and MongoDB).",
          },
        ],
      },
      {
        name: "TypeScript",
        uses: [
          {
            project: "Finishr (personal project)",
            text: "Shared TypeScript contracts and Zod schemas across the mobile app, web apps and backend in one monorepo.",
          },
          {
            project: "InnerTrinity (personal project)",
            text: "Full TypeScript across the Next.js member app, admin portal and NestJS API.",
          },
          {
            project: "Connectedlife",
            text: "Wrote the NestJS backend modules in TypeScript.",
          },
        ],
      },
      {
        name: "REST APIs",
        uses: [
          {
            project: AGILE,
            text: "Designed and developed RESTful microservices for clients in the US and Singapore.",
          },
          {
            project: "Paychex",
            text: "Backend microservices for a live payroll platform.",
          },
        ],
      },
      {
        name: "Microservices",
        uses: [
          {
            project: "Paychex",
            text: "Maintained Java microservices across multiple business domains.",
          },
          {
            project: AGILE,
            text: "Designed and developed microservices and owned their deployments on AWS and Azure.",
          },
        ],
      },
    ],
  },
  {
    label: "Frontend",
    items: [
      {
        name: "React",
        uses: [
          {
            project: "InnerTrinity (personal project)",
            text: "Built the member web app and admin portal with Next.js 16, React 19, Redux Toolkit and TanStack Query.",
          },
          {
            project: "Paychex",
            text: "Developed user-facing portal interfaces in React for the HR and payroll platform.",
          },
        ],
      },
      {
        name: "React Native",
        uses: [
          {
            project: "Finishr (personal project)",
            text: "Built the cross-platform runner app with Expo: live GPS and pedometer tracking, anti-cheat validation, offline caching and a medal claim flow.",
          },
        ],
      },
      {
        name: "Next.js",
        uses: [
          {
            project: "Finishr (personal project)",
            text: "Built the Next.js 14 admin dashboard and marketing landing site.",
          },
          {
            project: "InnerTrinity (personal project)",
            text: "Built the member web app and admin portal on Next.js 16 (App Router) with Edge middleware and a Backend-Driven UI engine.",
          },
        ],
      },
      {
        name: "Angular",
        uses: [
          {
            project: "Aarchik Solution",
            text: "Built frontend features in Angular as part of the MEAN stack.",
          },
        ],
      },
      {
        name: "JavaScript",
        uses: [
          {
            project: "Aarchik Solution",
            text: "Built frontend and backend features across the MEAN stack.",
          },
        ],
      },
    ],
  },
  {
    label: "Data",
    items: [
      {
        name: "PostgreSQL",
        uses: [
          {
            project: "Finishr (personal project)",
            text: "PostgreSQL 16 with TypeORM for marathons, workouts, payments and fulfillment data.",
          },
          {
            project: "InnerTrinity (personal project)",
            text: "Primary database for users, subscriptions, transactions and wellness content, accessed with TypeORM.",
          },
        ],
      },
      {
        name: "Redis",
        uses: [
          {
            project: "InnerTrinity (personal project)",
            text: "Redis with BullMQ for background job queues.",
          },
          {
            project: "Finishr (personal project)",
            text: "Part of the NestJS backend stack alongside PostgreSQL.",
          },
        ],
      },
      {
        name: "MySQL",
        uses: [
          {
            project: "Connectedlife",
            text: "Database for the AI-powered healthcare platform.",
          },
        ],
      },
      {
        name: "MongoDB",
        uses: [
          {
            project: "Apperone",
            text: "Database for the multi-tenant group travel platform.",
          },
          {
            project: "Paychex",
            text: "Used alongside Oracle in a multi-database reporting setup.",
          },
          {
            project: "Aarchik Solution",
            text: "Database layer of the MEAN stack applications.",
          },
          { project: "Connectedlife", text: "Part of the platform's data layer." },
        ],
      },
      {
        name: "Oracle",
        uses: [
          {
            project: "Paychex",
            text: "Reporting workflows read across Oracle and MongoDB databases.",
          },
        ],
      },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      {
        name: "AWS",
        uses: [
          {
            project: AGILE,
            text: "Owned end-to-end deployments on AWS for client applications.",
          },
        ],
      },
      {
        name: "Azure",
        uses: [
          {
            project: AGILE,
            text: "Owned end-to-end deployments on Azure for client applications.",
          },
        ],
      },
      {
        name: "GCP",
        uses: [
          {
            project: "Connectedlife",
            text: "Cloud hosting for the platform's containerized services.",
          },
        ],
      },
      {
        name: "Docker",
        uses: [
          {
            project: "Finishr (personal project)",
            text: "Containerized the platform with Docker Compose.",
          },
          { project: "InnerTrinity (personal project)", text: "Part of the project's tech stack." },
          {
            project: "Connectedlife",
            text: "Containerized services for the platform.",
          },
          { project: "Paychex", text: "Part of the project's tech stack." },
        ],
      },
      {
        name: "CI/CD",
        uses: [
          {
            project: "Finishr (personal project)",
            text: "Automated CI checks with GitHub Actions.",
          },
          {
            project: "Connectedlife",
            text: "Set up CI/CD pipelines for automated build and deployment.",
          },
          { project: "Paychex", text: "Part of the project's tech stack." },
        ],
      },
      {
        name: "Linux",
        uses: [
          {
            project: "Active Directory System",
            text: "Built a centralized group management system on Samba and Ubuntu Server.",
          },
        ],
      },
      {
        name: "Git",
        uses: [
          {
            project: "Every project",
            text: "Hehe, I used Git in every project. Commit early, commit often, and blame it on the merge conflict.",
          },
        ],
      },
    ],
  },
  {
    label: "AI",
    wide: true,
    items: [
      {
        name: "LLM APIs",
        uses: [
          {
            project: "Apperone",
            text: "Built a GPT-4 chatbot with RAG, supporting 500+ concurrent connections at sub-100ms latency.",
          },
          {
            project: AGILE,
            text: "Integrated AI/LLM APIs into client products to reduce manual operational effort.",
          },
        ],
      },
      {
        name: "AI Automation",
        uses: [
          {
            project: "Third-Party Integrations & AI Automation",
            text: "Developed AI-driven automation workflows that reduce manual effort and improve process efficiency.",
          },
        ],
      },
      {
        name: "Cursor",
        uses: [
          {
            project: "Paychex",
            text: "Used to speed up development, with all generated code reviewed before it reached the branch.",
          },
        ],
      },
      {
        name: "GitHub Copilot",
        uses: [
          {
            project: "Paychex",
            text: "Used to speed up development, with all generated code reviewed before it reached the branch.",
          },
        ],
      },
      {
        name: "Claude Code",
        uses: [
          {
            project: "Paychex",
            text: "Used to speed up development, with all generated code reviewed before it reached the branch.",
          },
          {
            project: "Active Directory System",
            text: "Assisted with automation and synchronization scripts, with every generated change reviewed.",
          },
        ],
      },
    ],
  },
];
