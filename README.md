# SG Toolbox - The Singaporean Super App 🇸🇬

SG Toolbox is a massive Next.js application designed to provide 1000+ localized calculators and tools for Singaporeans. It covers everything from HDB Renovation and Car Loans to Business Setup and Wedding Planning.

## 🚀 Features

- **1000+ Tools**: Dynamically generated pages for Finance, Automotive, Business, Renovation, and 6 other niches.
- **Smart Workbench**: Real-time search and filtering on the homepage.
- **SEO Engine**: 
  - Dynamic Sitemap (`/sitemap.xml`) covering all 1000 URLs.
  - JSON-LD Schema Markup (SoftwareApplication & FAQPage) injected automatically.
  - Optimized Metadata for every single tool.
- **Mastery Guides**: Hub-and-Spoke content strategy linking guides to tools.
- **PWA Ready**: Installable on mobile devices via `manifest.json`.

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animation**: Framer Motion

## 📂 Project Structure

```
├── app/
│   ├── calculators/       # Dedicated tool directory page
│   ├── guides/            # Mastery Guides (Hub-and-Spoke SEO)
│   ├── tools/             # DYNAMIC TOOL PAGES [category]/[slug]
│   │   └── [category]/[slug]/page.tsx  <-- The Core Engine
│   ├── layout.tsx         # Main layout with font optimization
│   ├── page.tsx           # Homepage with Smart Workbench
│   └── sitemap.ts         # Generates 1000+ URLs automatically
├── components/
│   ├── CalculatorEngine.tsx # The logic router (switches based on tool ID)
│   ├── ToolsWorkbench.tsx   # The Search/Filter UI component
│   └── ToolFAQ.tsx          # Dynamic FAQ generator
├── lib/
│   ├── tools.ts           # CENTRAL REGISTRY of all 1000+ tools
│   ├── guides.ts          # Content for guides
│   ├── automotive/        # Automotive niche definitions
│   ├── business/          # Business niche definitions
│   └── ... (other niches)
└── public/
    └── images/            # Static assets
```

## 📝 How to Add a New Tool

1.  **Define the Tool**: Add the tool entry in the appropriate niche file (e.g., `lib/business/tools.ts`).
    ```typescript
    { 
      id: "new-tool-id", 
      title: "New Tool Title", 
      desc: "Description...", 
      icon: SomeIcon, 
      href: "/tools/business/new-tool-id" 
    }
    ```
2.  **Add Logic**: Update `components/CalculatorEngine.tsx` locally or create a new calculator component in `lib/business/calculators/`.
3.  **Done**: The tool will automatically appear in:
    - Homepage Search (`ToolsWorkbench`)
    - Sitemap (`sitemap.xml`)
    - Dynamic Routing (`app/tools/...`)

## 🚢 Deployment

1.  Push to GitHub.
2.  Connect to **Vercel** or **Netlify**.
3.  Build Command: `npm run build`
4.  Output Directory: `.next` (default)

## 📄 License

Proprietary software. All rights reserved.
