export const projects = [
  {
    title: "Paychex",
    subtitle: "Leading U.S. HR, payroll & benefits portal",
    client: "United States",
    role: "Software Engineer",
    summary:
      "A live, enterprise-scale HR, payroll and benefits platform serving multiple business domains.",
    highlights: [
      "Developed and maintained Java backend microservices across multiple business domains.",
      "Built Python reporting workflows that generate structured business reports across Oracle and MongoDB.",
      "Developed user-facing portal interfaces in React and AngularJS.",
      "Ensured reliability and quality through automated PXT testing.",
      "Used Cursor, GitHub Copilot and Claude Code to speed up development, reviewing all generated code.",
    ],
    tags: ["Java", "Python", "React", "AngularJS", "Oracle", "MongoDB", "PXT Testing", "Docker", "CI/CD"],
  },
  {
    title: "Connectedlife",
    subtitle: "AI-powered healthcare & wellness platform",
    client: "Singapore",
    role: "Senior Software Engineer",
    summary:
      "A SaaS platform that tracks 70+ biomarkers across 10 health groups to give users personalized, real-time health insights.",
    highlights: [
      "Architected the core application modules in NestJS.",
      "Redesigned the role-based access control (RBAC) system and the SaaS product architecture.",
      "Integrated Apple Watch and Fitbit wearables for real-time health data sync.",
      "Integrated SMS/email providers, payment gateways and the Apollo algorithm.",
      "Containerized services with Docker and set up CI/CD pipelines, hosted on GCP.",
    ],
    tags: ["NestJS", "React", "Angular", "MySQL", "MongoDB", "Python", "Docker", "CI/CD", "GCP"],
  },
  {
    title: "Bite Ninja",
    subtitle: "Remote labor technology platform for restaurants",
    client: "Restaurant technology",
    role: "Backend Developer",
    summary:
      "A platform that helps restaurants streamline operations and reduce labor costs.",
    highlights: [
      "Designed the QuickBooks integration architecture in Node.js.",
      "Built scripts to synchronize QuickBooks datasets with the application's internal data.",
      "Worked on Point of Sale (POS) features supporting restaurant workflows.",
    ],
    tags: ["Node.js", "QuickBooks", "POS"],
  },
  {
    title: "Apperone",
    subtitle: "Group Travel Management Platform",
    role: "Senior Software Engineer",
    summary:
      "A multi-tenant group travel management platform with role-based access, online payments and an AI chatbot.",
    highlights: [
      "Developed a multi-tenant platform with role-based access (Admin, Manager, Customer) using Spring Security and JWT.",
      "Integrated Stripe payments with webhook verification and refunds.",
      "Built a GPT-4 chatbot with RAG and Socket.IO, supporting 500+ concurrent connections at sub-100ms latency.",
      "Cut average response time by 30% and manual payment reconciliation by 70%.",
    ],
    tags: ["Node.js", "Java", "Spring Boot", "Express.js", "Stripe API", "MongoDB", "JWT", "GPT-4", "RAG", "Socket.IO"],
  },
  {
    title: "Active Directory Group Management System",
    subtitle: "Identity & access governance on Linux",
    wide: true,
    client: "Internal tooling",
    role: "Designer & Architect",
    summary:
      "A centralized system for managing users, groups and access across an organization's directory.",
    highlights: [
      "Designed and architected the system on Samba and Ubuntu Server.",
      "Streamlined user provisioning, group memberships and access governance.",
      "Automated directory synchronization and permission workflows with third-party integrations.",
      "Used Claude Code to assist with automation scripts, reviewing every generated change.",
    ],
    tags: ["Samba", "Ubuntu", "Active Directory", "IAM", "Claude Code"],
  },
  {
    title: "InnerTrinity (MindBodySoul)",
    subtitle: "Holistic wellness & habit platform",
    wide: true,
    client: "Personal project",
    role: "Architect & Full-Stack Developer",
    images: [
      { file: "projects/innertrinity/cover.jpg", w: 1200, h: 675, caption: "Portfolio cover" },
      { file: "projects/innertrinity/architecture.jpg", w: 1200, h: 675, caption: "System architecture" },
      { file: "projects/innertrinity/dashboard.jpg", w: 1200, h: 675, caption: "Member dashboard (design concept)" },
      { file: "projects/innertrinity/login-mobile.jpg", w: 1200, h: 675, caption: "Login and mobile app (design concept)" },
    ],
    summary:
      "A production-grade, 3-app wellness platform spanning Mind, Body and Soul practices (Yoga, Meditation, Breathwork, Mindset, Gym, Nutrition and Wisdom), with personalized onboarding, streak and progress tracking, community challenges, dual payment gateways and a dedicated admin portal.",
    architecture: [
      {
        name: "Member web app",
        text: "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Redux Toolkit, TanStack Query, Axios, React Hook Form + Zod, jose.",
      },
      {
        name: "Backend API",
        text: "NestJS 11, TypeScript, PostgreSQL, TypeORM, Redis (ioredis) + BullMQ, Passport JWT, Helmet, @nestjs/throttler, Swagger, Sentry, Cloudinary, PDFKit, Razorpay.",
      },
      {
        name: "Admin portal",
        text: "Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Redux Toolkit, React Hook Form + Zod, jose.",
      },
    ],
    highlights: [
      "Architected and built the 3-application platform (member web app, admin portal and NestJS REST API) backed by PostgreSQL (TypeORM) and Redis/BullMQ.",
      "Engineered a Backend-Driven UI (BDUI) engine with dynamic navigation (SectionRenderer, /pages/:slug and /navigation APIs), so admins update layouts, hero sections, carousels and sidebar routes without redeploying the frontend.",
      "Implemented hardened authentication: HttpOnly cookie JWT access/refresh token rotation, Edge middleware verification with jose, dynamic CSP headers, Helmet, route-level rate limiting, and same-origin /api rewrites for mobile browser (iOS Safari) compatibility.",
      "Built a dual payment and invoicing system: Razorpay with raw-body webhook signature verification, plus a Direct UPI QR flow with automated UTR bank reconciliation, lifetime subscription gating and PDFKit invoice generation.",
      "Developed the wellness and engagement suite: interactive practice programs, daily journeys, streak and weekly goal tracking, community challenges, 8-step onboarding personalization and an ambient soundscape audio dock.",
      "Added async jobs and media handling with BullMQ + Redis queues, Cloudinary uploads and Sentry error monitoring.",
      "Built an admin dashboard to manage users, subscriptions and transactions, navigation, journeys, challenges and wisdom content.",
    ],
    tags: [
      "Next.js 16", "React 19", "TypeScript", "NestJS 11", "PostgreSQL", "TypeORM", "Redis", "BullMQ",
      "Tailwind CSS v4", "Redux Toolkit", "TanStack Query", "Razorpay", "Cloudinary", "JWT / Edge Middleware",
      "Sentry", "Docker",
    ],
  },
  {
    title: "Finishr (StrideMilestone)",
    logo: "projects/finishr/logo.svg",
    subtitle: "Gamified fitness & marathon platform",
    wide: true,
    client: "Personal project",
    role: "Architect & Full-Stack Developer",
    summary:
      "A full-stack, gamified fitness ecosystem that turns everyday walking and running into milestone-driven virtual marathons. Runners buy marathon challenges on mobile, track workouts live with GPS and pedometer sensors, climb distance leaderboards, and unlock digital badges and real, shippable physical medals.",
    architecture: [
      {
        name: "Shared monorepo",
        text: "npm workspaces with shared TypeScript interfaces, enums and Zod schemas used by mobile, web and backend for end-to-end type safety.",
      },
      {
        name: "Mobile app",
        text: "React Native (Expo) with secure JWT session storage, live GPS and step tracking, offline workout caching, a trophy room, a physical medal claim flow and dynamic diurnal themes.",
      },
      {
        name: "Backend engine",
        text: "NestJS 10, PostgreSQL 16, TypeORM and Redis: modular REST API with USER vs ADMIN role guards, milestone evaluation, Razorpay/Stripe payments, Shiprocket logistics, SSE notifications and AI chat support.",
      },
      {
        name: "Admin dashboard & landing site",
        text: "Next.js 14 and Tailwind CSS: manage marathons, pricing, reward rules and shipment fulfillment, plus a static-exportable marketing site.",
      },
      {
        name: "DevOps & quality",
        text: "Docker Compose, GitHub Actions CI checks and Jest unit and integration tests across workspaces.",
      },
    ],
    highlights: [
      "Architected a full-stack npm workspaces monorepo (mobile, admin, landing web, backend and shared packages) with shared TypeScript contracts, enums and Zod validation schemas for end-to-end type safety.",
      "Built a cross-platform mobile runner app with React Native (Expo), real-time GPS (expo-location) and pedometer (expo-sensors) workout tracking, anti-cheat validation, offline session caching and dynamic diurnal theming.",
      "Engineered a modular NestJS and PostgreSQL backend with JWT/RBAC authentication, an automated milestone and age-graded medal evaluation engine, runner distance leaderboards, real-time SSE/push notifications and AI-assisted support chat.",
      "Integrated end-to-end commerce and fulfillment workflows connecting Razorpay/Stripe payments with Shiprocket courier logistics to automate physical medal claims and shipment tracking.",
      "Developed a Next.js 14 admin dashboard and landing site for marathon lifecycle management, reward rule configuration, sales oversight and fulfillment queue management, backed by Docker and GitHub Actions CI.",
    ],
    tags: [
      "TypeScript", "React Native (Expo)", "Next.js 14", "NestJS 10", "PostgreSQL 16", "TypeORM", "Redis",
      "Redux Toolkit", "Tailwind CSS", "Zod", "Razorpay", "Stripe", "Shiprocket", "Docker", "GitHub Actions", "Jest",
    ],
  },
  {
    title: "Restaurant Management System",
    subtitle: "AI-driven restaurant automation",
    client: "Personal project",
    role: "Architect & Full-Stack Developer",
    status: "In progress",
    summary:
      "A fully automatic restaurant management system that uses LLM agents and retrieval-augmented generation (RAG) to automate day-to-day restaurant operations. Currently under active development.",
    highlights: [
      "Building the system around LangChain and RAG so operations can be handled automatically.",
    ],
    tags: ["LangChain", "RAG", "AI Agents"],
  },
  {
    title: "Job Portal Extractor & Automation",
    subtitle: "LinkedIn and job portal data extraction",
    client: "Personal project",
    role: "Architect & Full-Stack Developer",
    status: "In progress",
    summary:
      "A tool that extracts job listings from LinkedIn and other job portals and automates the follow-up process end to end. Currently under active development.",
    highlights: [
      "Building extractors for LinkedIn and other job portals, organised as a monorepo.",
      "Automating the process that follows extraction.",
    ],
    tags: ["Data Extraction", "Automation", "Monorepo"],
  },
];
