export const profile = {
  name: "Alex Johnson",
  role: "Full Stack Developer",
  bio: "I build things for the web. Passionate about Next.js, TypeScript and clean code.",
  location: "San Francisco, CA",
  email: "alex@example.com",
  twitter: "https://twitter.com/alexjohnson",
  github: "https://github.com/alexjohnson",
  avatar: "AJ",
};

export const posts = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js 16",
    excerpt: "Everything you need to know to start building with the latest version of Next.js, including the new App Router and Server Components.",
    date: "Jun 15, 2026",
    category: "Next.js",
    readTime: "5 min read",
    content: `
Next.js 16 brings exciting new features including improved Turbopack support, better TypeScript integration, and performance improvements across the board.

## What's New

The App Router is now the default way to build Next.js applications. It uses React Server Components by default, which means less JavaScript sent to the client.

## Getting Started

To create a new Next.js 16 project, run:

\`\`\`bash
npx create-next-app@latest my-app --typescript --tailwind --app
\`\`\`

## Key Concepts

**Server Components** run on the server and don't send JavaScript to the client. This makes your app faster and more efficient.

**Client Components** use the \`"use client"\` directive and run in the browser. Use them for interactive UI.

## Conclusion

Next.js 16 is a significant step forward for the framework. The App Router makes it easier to build fast, scalable applications.
    `.trim(),
  },
  {
    slug: "tailwind-css-tips",
    title: "10 Tailwind CSS Tips I Use Every Day",
    excerpt: "Practical Tailwind CSS tricks that will speed up your development workflow and help you write cleaner, more maintainable styles.",
    date: "Jun 10, 2026",
    category: "CSS",
    readTime: "4 min read",
    content: `
Tailwind CSS has changed the way I write styles. Here are 10 tips I use every single day.

## 1. Use @apply for repeated patterns

If you find yourself repeating the same classes, extract them with \`@apply\`.

## 2. Group hover states

Use \`group\` and \`group-hover:\` to trigger styles on children when hovering a parent.

## 3. Custom colors in tailwind.config

Extend the default color palette to match your brand.

## 4. Use clsx or cn for conditional classes

This keeps your JSX clean when applying classes conditionally.

## 5. Responsive-first

Always design mobile first and add responsive prefixes for larger screens.

## Conclusion

These tips have saved me countless hours. Start applying them today and see the difference.
    `.trim(),
  },
  {
    slug: "typescript-best-practices",
    title: "TypeScript Best Practices in 2026",
    excerpt: "A practical guide to writing better TypeScript code, covering types, interfaces, generics, and common patterns used in production apps.",
    date: "Jun 5, 2026",
    category: "TypeScript",
    readTime: "6 min read",
    content: `
TypeScript is now the standard for large-scale JavaScript applications. Here are the best practices I follow.

## Use strict mode

Always enable \`strict: true\` in your tsconfig. It catches more bugs at compile time.

## Prefer interfaces over types for objects

Interfaces are more readable and support declaration merging.

## Use generics wisely

Generics make your code reusable without sacrificing type safety.

## Avoid any

Using \`any\` defeats the purpose of TypeScript. Use \`unknown\` instead and narrow the type.

## Conclusion

Following these practices will make your TypeScript code more robust and easier to maintain.
    `.trim(),
  },
  {
    slug: "building-saas-with-nextjs",
    title: "Building a SaaS Product with Next.js",
    excerpt: "A step-by-step guide to building and launching a SaaS application using Next.js, covering auth, payments, and deployment.",
    date: "May 28, 2026",
    category: "SaaS",
    readTime: "8 min read",
    content: `
Building a SaaS product is challenging but rewarding. Next.js is a great choice for the frontend.

## Architecture

Use Next.js App Router for the frontend, with a REST or GraphQL API for the backend.

## Authentication

Use NextAuth.js or Clerk for authentication. Both integrate well with Next.js.

## Payments

Stripe is the go-to payment processor. Their API is developer-friendly and well-documented.

## Deployment

Deploy to Vercel for zero-config deployments that integrate with GitHub.

## Conclusion

With the right tools, you can build and launch a SaaS product in weeks, not months.
    `.trim(),
  },
];

export const projects = [
  {
    title: "SaaSKit",
    desc: "A production-ready landing page template for SaaS products built with Next.js and Tailwind CSS.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://landing-saas-template.vercel.app",
    github: "#",
    featured: true,
  },
  {
    title: "ShopKit",
    desc: "Full-featured e-commerce template with product catalog, cart management and checkout flow.",
    tags: ["Next.js", "Zustand", "Tailwind CSS"],
    link: "https://ecommerce-template-three-beta.vercel.app",
    github: "#",
    featured: true,
  },
  {
    title: "DashKit",
    desc: "Admin dashboard template with dark mode, charts, data tables and collapsible sidebar.",
    tags: ["Next.js", "Recharts", "Tailwind CSS"],
    link: "https://dashboard-template-iota-azure.vercel.app",
    github: "#",
    featured: true,
  },
  {
    title: "CLI Tool",
    desc: "A command-line tool for scaffolding Next.js projects with pre-configured templates.",
    tags: ["Node.js", "TypeScript"],
    link: "#",
    github: "#",
    featured: false,
  },
];

export const categories = ["All", "Next.js", "CSS", "TypeScript", "SaaS"];
