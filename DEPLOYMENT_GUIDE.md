# BioPatch AI — Deployment & Google Search Indexing Guide

This guide will walk you through deploying your **BioPatch AI** application to the cloud and indexing it so that it appears at the top of Google search results for **"biopatch ai"**.

---

## Part 1: Cloud Deployment

Your project is built with **TanStack Start** and React, and is natively configured to run on **Cloudflare Pages** (evidenced by the pre-configured `@cloudflare/vite-plugin` and `wrangler.jsonc` file).

Here are the step-by-step instructions to deploy it using Cloudflare Pages, followed by alternative options like Vercel and Netlify.

### Option A: Cloudflare Pages (Recommended & Native)

Cloudflare Pages is the fastest and most secure serverless platform for this stack.

#### Step 1: Push Your Code to GitHub/GitLab
If you haven't already, initialize a Git repository and push your project to a platform like GitHub:
```bash
git init
git add .
git commit -m "feat: setup SEO and build configuration"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/biopatch-ai.git
git push -u origin main
```

#### Step 2: Connect to Cloudflare Pages
1. Sign in to your [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Navigate to **Workers & Pages** in the left sidebar and click **Create application** -> **Pages** -> **Connect to Git**.
3. Select your GitHub repository (`biopatch-ai`).
4. Set the following build settings:
   - **Framework Preset**: `None` (or `Vite` if prompted, but we will specify commands manually)
   - **Build Command**: `npm run build` (or `bun run build` if using bun)
   - **Build Output Directory**: `.output` (TanStack Start builds its worker and assets here)
5. Click **Save and Deploy**. Cloudflare will compile and deploy your site to a free subdomain, e.g., `https://tanstack-start-app.pages.dev`.

---

### Option B: Vercel (Alternative)

If you prefer Vercel, it fully supports TanStack Start applications:

1. Import your repository into the [Vercel Dashboard](https://vercel.com/new).
2. Vercel will automatically detect the **TanStack Start** framework.
3. Keep the default build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `.output`
4. Click **Deploy**. Vercel will launch your site at `https://biopatch-ai.vercel.app`.

---

## Part 2: Linking a Custom Domain (Critical for SEO)

To rank on Google for **"biopatch ai"**, a custom domain like `biopatch.ai` or `biopatch-ai.com` is highly recommended. 

1. Purchase a domain from a registrar (e.g., Namecheap, GoDaddy, Cloudflare Registrar).
2. In your hosting platform (Cloudflare Pages or Vercel), navigate to **Settings** -> **Custom Domains**.
3. Add your custom domain (e.g., `biopatch.ai`).
4. Update your DNS settings at your domain registrar as instructed by the host (usually adding a CNAME record pointing to your Pages/Vercel URL).

> [!IMPORTANT]
> Once your custom domain is live, open `public/robots.txt` and `public/sitemap.xml` in your project and update `https://biopatch.ai/` with your exact custom domain (e.g., `https://www.biopatch-ai.com/`). This ensures Google indexes the correct domain!

---

## Part 3: Submitting to Google Search Console (Immediate Indexing)

To make Google index your site immediately and display it when someone searches for **"biopatch ai"**, you must submit your sitemap directly to Google.

### Step 1: Add Your Site to Google Search Console
1. Go to [Google Search Console](https://search.google.com/search-console).
2. Log in with your Google account.
3. Under **Property type**, choose **URL prefix** and enter your live URL (e.g., `https://biopatch.ai/`).
4. Verify ownership. The easiest way is **HTML tag verification**:
   - Copy the `<meta name="google-site-verification" content="..." />` tag provided by Google.
   - Open [src/routes/__root.tsx](file:///c:/Users/bsowm/OneDrive/Desktop/project-1/src/routes/__root.tsx) and add it to the `meta` array in the `head` config:
     ```typescript
     { name: "google-site-verification", content: "YOUR_VERIFICATION_STRING_HERE" }
     ```
   - Build and redeploy the site, then click **Verify** in Search Console.

### Step 2: Submit Your Sitemap
1. In the left sidebar of Google Search Console, click on **Sitemaps**.
2. Under **Add a new sitemap**, type `sitemap.xml`.
3. Click **Submit**.

Google will immediately queue your website for crawling. Within 24-48 hours, searching for **"biopatch ai"** or your brand keywords will display your deployed site!

---

## Part 4: Technical SEO Check (Already Configured)

To ensure high indexing quality, we have already implemented the following in your codebase:
1. **Robots.txt & Sitemap.xml**: Added to `public/` to guide Google bot efficiently and save crawl budget.
2. **Public Route Access**: Permitted guest access to `/about` and `/contact` without forced login redirection, so Google bot can read your rich project text and research details.
3. **Structured Data (JSON-LD)**: Injected custom schema defining `BioPatch AI` as a premium Medical Web Application directly in the document `<head>`.
4. **Rich Meta Tags**: Enhanced keywords, Open Graph, and Twitter metadata to ensure high search ranking relevancy.
