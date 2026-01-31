# Modern Digital Agency

![Digital Agency Preview](https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=300&fit=crop&auto=format)

A sleek, modern digital agency website built with Next.js 16, featuring a minimal design with a sophisticated blue color palette. Showcases services, team members, and customer testimonials in an elegant, professional layout.

## Features

- 🎨 Modern, minimal design with blue color palette
- 📱 Fully responsive across all devices
- ⚡ Server-side rendering for optimal performance
- 🔍 SEO optimized with meta tags
- 🎯 Clear call-to-action sections
- 👥 Dynamic team member profiles
- 🛠️ Service showcase with icons
- 💬 Customer testimonials section
- 🚀 Built with Next.js 16 and TypeScript

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](http://localhost:3040/projects/new?clone_bucket=697e3f147a65a1cabaf8e0c3&clone_repository=697e41217a65a1cabaf8e114)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create a complete content model for: A digital agency with services, team, and customers. Use the install_content_model action to create ALL object types AND demo content in one step. Include: 1. All necessary object types with appropriate metafields 2. 2-3 demo objects for each type with realistic content 3. Unsplash image URLs for thumbnails and file metafields."

### Code Generation Prompt

> "Next.js Modern and minimal blue color"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS
- [Inter Font](https://fonts.google.com/specimen/Inter) - Modern typography

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with your bucket configured

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables (see Environment Variables section)
4. Run the development server:
   ```bash
   bun dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

Create a `.env.local` file with:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

## Cosmic SDK Examples

### Fetching Services

```typescript
const { objects: services } = await cosmic.objects
  .find({ type: 'services' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Team Members

```typescript
const { objects: team } = await cosmic.objects
  .find({ type: 'team-members' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This project uses the [Cosmic JavaScript SDK](https://www.cosmicjs.com/docs) to fetch content. The integration includes:

- Server-side data fetching in Next.js Server Components
- Type-safe API responses with TypeScript interfaces
- Automatic image optimization via imgix
- Error handling for empty results

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Connect repository in Netlify
3. Set build command: `bun run build`
4. Set publish directory: `.next`
5. Add environment variables
6. Deploy!

<!-- README_END -->