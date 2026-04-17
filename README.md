# Bazi - Modern SaaS Platform

![App Preview](https://imgix.cosmicjs.com/7fbba4b0-3a29-11f1-bfe6-41d09b3fa899-autopilot-photo-1438761681033-6461ffad8d80-1776408533622.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern Next.js website for Bazi - showcasing features, pricing, documentation, and testimonials powered by Cosmic CMS.

## Features

- 🎨 Modern, responsive design with Tailwind CSS
- ⚡ Server-side rendering with Next.js 16 App Router
- 📱 Fully mobile-responsive layouts
- 🌟 Featured testimonials with star ratings
- 💰 Beautiful pricing tier comparisons
- 📚 Categorized documentation system
- 🎯 Feature showcase with icons and images
- 🚀 Optimized images via imgix
- 🔒 Type-safe with TypeScript

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69e1d772483be442c01880d0&clone_repository=69e1d891483be442c0188112)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a SaaS product website with features, pricing tiers, documentation pages, and customer testimonials."

### Code Generation Prompt

> Build a Next.js application for an online business called "Bazi". The content is managed in Cosmic CMS with the following object types: features, pricing-tiers, documentation-pages, testimonials. Create a beautiful, modern, responsive design with a homepage and pages for each content type.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Cosmic SDK** - Headless CMS integration
- **React 19** - Latest React features

## Getting Started

### Prerequisites

- Bun (latest version)
- A Cosmic account with bucket access

### Installation

1. Clone the repository
2. Install dependencies:
```bash
bun install
```

3. Set up environment variables in `.env.local`:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun run dev
```

## Cosmic SDK Examples

```typescript
// Fetch all features ordered by display_order
const response = await cosmic.objects
  .find({ type: 'features' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch pricing tiers
const tiers = await cosmic.objects
  .find({ type: 'pricing-tiers' })
  .depth(1)

// Fetch featured testimonials
const testimonials = await cosmic.objects
  .find({ type: 'testimonials', 'metadata.featured': true })
  .depth(1)
```

## Cosmic CMS Integration

This app integrates with 4 content types:

- **Features** - Product features with icons and images
- **Pricing Tiers** - Subscription plans with features lists
- **Documentation Pages** - Help content organized by category
- **Testimonials** - Customer reviews with ratings

## Deployment Options

Deploy easily to Vercel, Netlify, or any platform supporting Next.js. Set environment variables in your hosting platform's dashboard.

<!-- README_END -->