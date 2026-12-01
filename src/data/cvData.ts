import type { CVProfile } from '../types/cv';

export const cvData: CVProfile = {
  systemMeta: {
    nodeId: 'HARRYITC-NODE-01',
    domain: 'harryitc.io.vn',
    version: 'v2026.12',
    lastUpdated: '2026-12',
  },

  identity: {
    handle: 'HARRY.ITC',
    fullName: {
      vi: 'HARRY ITC',
      en: 'HARRY ITC',
    },
    headline: {
      vi: 'Software & AI Systems Engineer',
      en: 'Software & AI Systems Engineer',
    },
    subHeadline: {
      vi: 'Kiến trúc Hệ thống Phân tán · Ứng dụng AI Agentic · Hạ tầng Cloud Edge',
      en: 'Distributed Systems Architecture · Agentic AI Workflows · Edge Cloud Infrastructure',
    },
    availabilityBadge: {
      vi: 'SẴN SÀNG CHO CƠ HỘI & DỰ ÁN MỚI',
      en: 'AVAILABLE FOR NEW ROLES & ARCHITECTURAL PROJECTS',
    },
    availableForWork: true,
    location: {
      vi: 'TP. Hồ Chí Minh, Việt Nam (Hybrid / Remote)',
      en: 'Ho Chi Minh City, Vietnam (Hybrid / Remote)',
    },
    email: 'contact@harryitc.io.vn',
    phone: '',
    avatarInitials: 'HI',
    avatarUrl: '',
    summary: {
      vi: 'Kỹ sư phần mềm định hướng sản phẩm và hệ thống thông minh, tập trung xây dựng nền tảng web hiệu năng cao, kiến trúc backend bền vững và tích hợp AI Agent vào quy trình nghiệp vụ thực tế. Đề cao tư duy thiết kế hệ thống rõ ràng, trải nghiệm người dùng sắc nét và tự động hóa triển khai trên hạ tầng điện toán biên.',
      en: 'Product-minded Software & AI Systems Engineer focused on building high-performance web platforms, resilient backend architectures, and production-grade Agentic AI workflows. Committed to clean system design, precision UX engineering, and automated edge-cloud delivery.',
    },
    focusAreas: [
      {
        vi: 'Tích hợp LLM, RAG & Hệ thống AI Agent tự hành vào sản phẩm thực tế',
        en: 'Production LLM Integration, RAG Pipelines & Autonomous AI Agents',
      },
      {
        vi: 'Thiết kế Backend API chịu tải cao, bảo mật & tối ưu cơ sở dữ liệu',
        en: 'High-Throughput Backend APIs, Security & Database Optimization',
      },
      {
        vi: 'Kỹ thuật giao diện hiện đại (React / Next.js / TypeScript) đạt chuẩn độ trễ thấp',
        en: 'Modern Frontend Engineering (React / Next.js / TypeScript) with Sub-100ms UX',
      },
    ],
  },

  metrics: [
    {
      id: 'exp',
      value: '03+',
      label: { vi: 'Năm kinh nghiệm', en: 'Years Experience' },
      sublabel: { vi: 'Phát triển Full-Stack & AI', en: 'Full-Stack & AI Engineering' },
    },
    {
      id: 'projects',
      value: '12+',
      label: { vi: 'Hệ thống triển khai', en: 'Shipped Systems' },
      sublabel: { vi: 'Web Platform, API & AI Tools', en: 'Web Platforms, APIs & AI Tools' },
    },
    {
      id: 'latency',
      value: '99.9%',
      label: { vi: 'Độ ổn định mục tiêu', en: 'Target Reliability' },
      sublabel: { vi: 'Cloudflare Edge & Docker CI/CD', en: 'Cloudflare Edge & Docker CI/CD' },
    },
    {
      id: 'automation',
      value: 'AI-First',
      label: { vi: 'Phương pháp kỹ thuật', en: 'Engineering Workflow' },
      sublabel: { vi: 'Spec-driven & Kiểm thử tự động', en: 'Spec-Driven & Automated QA' },
    },
  ],

  socials: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/harryitc',
      handle: '@harryitc',
      platform: 'github',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/harryitc',
      handle: 'in/harryitc',
      platform: 'linkedin',
    },
    {
      id: 'website',
      label: 'Domain',
      url: 'https://harryitc.io.vn',
      handle: 'harryitc.io.vn',
      platform: 'globe',
    },
  ],

  skillGroups: [
    {
      id: 'ai-engineering',
      code: 'MOD-01',
      category: {
        vi: 'AI Engineering & Agentic Workflows',
        en: 'AI Engineering & Agentic Workflows',
      },
      summary: {
        vi: 'Xây dựng luồng xử lý LLM, truy xuất tri thức và tự động hóa tác vụ thông minh.',
        en: 'Designing LLM pipelines, structured retrieval, and autonomous tool-use workflows.',
      },
      items: [
        { name: 'LLM Orchestration & Prompting', level: 'Core', highlight: true },
        { name: 'RAG & Vector Search (pgvector)', level: 'Production', highlight: true },
        { name: 'MCP Servers & Agent Tooling', level: 'Core', highlight: true },
        { name: 'OpenAI / Gemini / Claude SDKs', level: 'Production' },
        { name: 'Python / FastAPI AI Services', level: 'Advanced' },
        { name: 'Structured Outputs & Eval', level: 'Advanced' },
      ],
    },
    {
      id: 'backend-architecture',
      code: 'MOD-02',
      category: {
        vi: 'Backend, API & Cơ sở dữ liệu',
        en: 'Backend, APIs & Data Systems',
      },
      summary: {
        vi: 'Thiết kế dịch vụ phân tách tầng rõ ràng, toàn vẹn dữ liệu và xác thực an toàn.',
        en: 'Clean-layered services, transactional integrity, and secure API contracts.',
      },
      items: [
        { name: 'Node.js / TypeScript', level: 'Core', highlight: true },
        { name: 'PostgreSQL & SQL Optimization', level: 'Core', highlight: true },
        { name: 'RESTful API & OpenAPI Spec', level: 'Production', highlight: true },
        { name: 'Redis (Caching, Queues, Sessions)', level: 'Production' },
        { name: 'Authentication (JWT, OAuth2, RBAC)', level: 'Production' },
        { name: 'CQRS & Clean Architecture', level: 'Advanced' },
      ],
    },
    {
      id: 'frontend-systems',
      code: 'MOD-03',
      category: {
        vi: 'Frontend & Hệ thống Giao diện',
        en: 'Frontend & Design Systems',
      },
      summary: {
        vi: 'Giao diện tốc độ cao, chuẩn khả năng tiếp cận WCAG và kiến trúc Design Token.',
        en: 'Accessible, token-driven interfaces engineered for zero layout shift and speed.',
      },
      items: [
        { name: 'React 19 / Next.js (App Router)', level: 'Core', highlight: true },
        { name: 'TypeScript (Strict Mode)', level: 'Core', highlight: true },
        { name: 'Tailwind CSS & Design Tokens', level: 'Production', highlight: true },
        { name: 'shadcn/ui & Radix Primitives', level: 'Production' },
        { name: 'SSR / ISR & Technical SEO', level: 'Production' },
        { name: 'State Management & React Query', level: 'Advanced' },
      ],
    },
    {
      id: 'cloud-devops',
      code: 'MOD-04',
      category: {
        vi: 'Cloudflare Edge, DevOps & Công cụ',
        en: 'Cloudflare Edge, DevOps & Tooling',
      },
      summary: {
        vi: 'Triển khai tự động, container hóa môi trường và giám sát vận hành production.',
        en: 'Edge deployment, containerized environments, and automated quality gates.',
      },
      items: [
        { name: 'Cloudflare Workers, Pages, D1, R2', level: 'Core', highlight: true },
        { name: 'Docker & Docker Compose', level: 'Production', highlight: true },
        { name: 'GitHub Actions CI/CD', level: 'Production' },
        { name: 'Linux Server Administration', level: 'Advanced' },
        { name: 'Playwright / Vitest Automated Testing', level: 'Advanced' },
        { name: 'Git Worktrees & Monorepo Workflows', level: 'Production' },
      ],
    },
  ],

  experiences: [
    {
      id: 'exp-current',
      period: {
        vi: '2025 — Hiện tại',
        en: '2025 — Present',
      },
      role: {
        vi: 'Full-Stack & AI Systems Engineer',
        en: 'Full-Stack & AI Systems Engineer',
      },
      company: {
        vi: '[Tên Công ty / Dự án Độc lập — Điền tại cvData.ts]',
        en: '[Company Name / Independent Consulting — Edit in cvData.ts]',
      },
      location: {
        vi: 'TP. Hồ Chí Minh',
        en: 'Ho Chi Minh City',
      },
      employmentType: {
        vi: 'Toàn thời gian',
        en: 'Full-time',
      },
      current: true,
      summary: {
        vi: 'Chủ trì thiết kế kiến trúc và phát triển các nền tảng web đa phân hệ kết hợp quy trình tự động hóa bằng AI Agent.',
        en: 'Leading architecture and end-to-end delivery of multi-portal web platforms integrated with AI-assisted engineering workflows.',
      },
      achievements: [
        {
          vi: 'Thiết kế kiến trúc backend phân tầng rõ ràng (API hợp đồng OpenAPI tự động đồng bộ kiểu dữ liệu sang Frontend), giảm lỗi tích hợp giữa các phân hệ.',
          en: 'Architected clean-layered backend services with automated OpenAPI-to-TypeScript contract generation across multiple web portals.',
        },
        {
          vi: 'Xây dựng hệ thống Design System & UI/UX Knowledge Base chuẩn hóa, giúp tăng tốc độ phát triển giao diện mới và đảm bảo trải nghiệm đồng nhất.',
          en: 'Established a shared Design System and structured UI/UX Knowledge Base, accelerating feature delivery and visual consistency.',
        },
        {
          vi: 'Tối ưu hóa quy trình build & triển khai trên Cloudflare Workers/Edge và Docker, rút ngắn thời gian phát hành bản dựng mới xuống còn vài chục giây.',
          en: 'Streamlined Cloudflare Workers Edge & Docker CI/CD pipelines, cutting deployment turnaround to under a minute.',
        },
      ],
      techStack: [
        'TypeScript',
        'Next.js',
        'React',
        'Node.js',
        'PostgreSQL',
        'Redis',
        'Cloudflare Workers',
        'AI Agents',
      ],
    },
    {
      id: 'exp-prev-1',
      period: {
        vi: '2023 — 2025',
        en: '2023 — 2025',
      },
      role: {
        vi: 'Software Developer (Backend & Web)',
        en: 'Software Developer (Backend & Web)',
      },
      company: {
        vi: '[Tên Công ty / Tổ chức trước đó — Điền tại cvData.ts]',
        en: '[Previous Company / Organization — Edit in cvData.ts]',
      },
      location: {
        vi: 'Việt Nam',
        en: 'Vietnam',
      },
      employmentType: {
        vi: 'Toàn thời gian',
        en: 'Full-time',
      },
      summary: {
        vi: 'Phát triển các ứng dụng web quản trị nghiệp vụ, cổng thông tin khách hàng và tích hợp dịch vụ bên thứ ba.',
        en: 'Developed business management web applications, customer portals, and third-party service integrations.',
      },
      achievements: [
        {
          vi: 'Xây dựng các phân hệ quản lý dữ liệu lớn với bộ lọc trên URL, phân trang tối ưu chỉ mục SQL và phân quyền truy cập chặt chẽ.',
          en: 'Built data-intensive management modules with URL-synced filtering, indexed SQL pagination, and strict role-based access control.',
        },
        {
          vi: 'Cải thiện điểm Core Web Vitals và khả năng hiển thị trên thiết bị di động cho các trang hướng tới người dùng cuối.',
          en: 'Improved Core Web Vitals, SSR SEO metadata, and mobile responsiveness across customer-facing web properties.',
        },
      ],
      techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
    },
  ],

  projects: [
    {
      id: 'proj-ai-knowledge',
      code: 'SYS-01',
      name: 'Agentic UI/UX Knowledge & Delivery Engine',
      tagline: {
        vi: 'Hệ thống tri thức thiết kế & quy trình ra quyết định chuẩn hóa cho AI Coding Agents',
        en: 'Structured design decision framework and retrieval architecture for AI Coding Agents',
      },
      category: 'ai',
      status: 'ACTIVE',
      role: {
        vi: 'System Architect & Creator',
        en: 'System Architect & Creator',
      },
      period: '2026',
      description: {
        vi: 'Bộ khung tri thức cấu trúc hóa nguyên tắc UX, kiến trúc thông tin, component guidelines và mô hình ưu tiên ngữ cảnh dự án giúp AI Agent tạo giao diện đạt chuẩn sản phẩm thực tế.',
        en: 'Structured knowledge architecture combining UX laws, component specs, and project-context precedence models to guide AI agents toward production-grade UI.',
      },
      impactMetrics: [
        {
          vi: 'Chuẩn hóa mô hình 4 bước WHY → WHEN → HOW → VERIFY kèm sơ đồ kiến trúc trực quan.',
          en: 'Standardized WHY → WHEN → HOW → VERIFY decision pipeline with visual architecture diagrams.',
        },
        {
          vi: 'Tái sử dụng xuyên suốt nhiều dự án độc lập mà không rò rỉ quy tắc thương hiệu riêng.',
          en: 'Reusable across multi-app ecosystems with clean separation between shared knowledge and project tokens.',
        },
      ],
      techStack: ['AI Context Engineering', 'Design Systems', 'JSON Schema', 'Mermaid', 'WCAG 2.1'],
      liveUrl: '',
      repoUrl: 'https://github.com/harryitc',
    },
    {
      id: 'proj-multi-portal',
      code: 'SYS-02',
      name: 'Multi-Portal Enterprise Web Ecosystem',
      tagline: {
        vi: 'Nền tảng đa website độc lập kết nối chung lõi API hợp đồng chặt chẽ & xử lý giao dịch',
        en: 'Multi-site web platform backed by a unified contract-first API, PostgreSQL & Redis',
      },
      category: 'platform',
      status: 'PRODUCTION',
      role: {
        vi: 'Lead Full-Stack Engineer',
        en: 'Lead Full-Stack Engineer',
      },
      period: '2025 — 2026',
      description: {
        vi: 'Hệ thống gồm cổng người dùng công khai chuẩn SEO SSR, phân hệ nghiệp vụ chuyên biệt trên di động và trang quản trị trung tâm với kiểm soát đối soát chặt chẽ.',
        en: 'End-to-end platform spanning SSR SEO public portals, mobile-first operational workspaces, and a centralized administrative console.',
      },
      impactMetrics: [
        {
          vi: 'Tự động sinh kiểu TypeScript từ OpenAPI giúp đồng bộ 100% hợp đồng dữ liệu Backend ↔ Frontend.',
          en: '100% type-safe Backend-to-Frontend integration via automated OpenAPI code generation.',
        },
        {
          vi: 'Thiết kế cơ sở dữ liệu đa schema độc lập trách nhiệm, hỗ trợ audit log và xử lý hàng đợi nền.',
          en: 'Multi-schema PostgreSQL architecture with full audit trails and background job processing.',
        },
      ],
      techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'Tailwind CSS'],
      liveUrl: '',
      repoUrl: '',
    },
    {
      id: 'proj-edge-dossier',
      code: 'SYS-03',
      name: 'HarryITC Neural Dossier (harryitc.io.vn)',
      tagline: {
        vi: 'Website CV tương tác chạy trên mạng biên toàn cầu Cloudflare Workers',
        en: 'Edge-deployed interactive engineer dossier with built-in AI command terminal & A4 print engine',
      },
      category: 'cloud',
      status: 'PRODUCTION',
      role: {
        vi: 'Owner & Engineer',
        en: 'Owner & Engineer',
      },
      period: '2026',
      description: {
        vi: 'Hồ sơ kỹ thuật cá nhân thiết kế theo ngôn ngữ Cybernetic HUD, hỗ trợ chuyển đổi song ngữ VI/EN tức thì, truy vấn nhanh bằng dòng lệnh và xuất bản in A4 sạch gọn.',
        en: 'Personal engineering dossier built with Cybernetic HUD tokens, instant VI/EN localization, command-palette querying, and clean A4 PDF print formatting.',
      },
      impactMetrics: [
        {
          vi: 'Phân phối tĩnh từ Cloudflare Edge với độ trễ toàn cầu cực thấp và điểm hiệu năng tối đa.',
          en: 'Sub-50ms global TTFB powered by Cloudflare Workers Static Assets.',
        },
        {
          vi: 'Kiến trúc dữ liệu đơn nguồn (cvData.ts) cho phép cập nhật toàn bộ hồ sơ trong vài phút.',
          en: 'Single-source data model (cvData.ts) enabling effortless content updates and zero-drift bilingual output.',
        },
      ],
      techStack: ['React 19', 'Vite', 'Tailwind CSS v4', 'Cloudflare Workers', 'Wrangler'],
      liveUrl: 'https://harryitc.io.vn',
      repoUrl: '',
    },
  ],

  education: [
    {
      id: 'edu-1',
      period: '2020 — 2024',
      degree: {
        vi: 'Cử nhân / Kỹ sư Công nghệ Thông tin',
        en: 'B.Sc. / B.Eng. in Information Technology',
      },
      institution: {
        vi: '[Tên Trường Đại học của bạn — Điền tại cvData.ts]',
        en: '[Your University Name — Edit in cvData.ts]',
      },
      details: {
        vi: 'Tập trung chuyên sâu vào Kỹ thuật Phần mềm, Cấu trúc dữ liệu & Giải thuật, Cơ sở dữ liệu và Kiến trúc Hệ thống Web.',
        en: 'Focused on Software Engineering, Algorithms & Data Structures, Database Systems, and Web Architecture.',
      },
    },
  ],

  certifications: [
    {
      id: 'cert-1',
      year: '2026',
      name: {
        vi: '[Chứng chỉ Chuyên môn / Cloud / AI — Điền tại cvData.ts]',
        en: '[Cloud / AI / Software Certification — Edit in cvData.ts]',
      },
      issuer: 'Cloudflare / AWS / Google / Coursera',
      credentialUrl: '',
    },
    {
      id: 'cert-2',
      year: '2025',
      name: {
        vi: '[Chứng chỉ Ngoại ngữ / Giải thưởng Kỹ thuật — Điền tại cvData.ts]',
        en: '[Language Proficiency / Engineering Award — Edit in cvData.ts]',
      },
      issuer: 'Organization / Contest',
      credentialUrl: '',
    },
  ],
};
