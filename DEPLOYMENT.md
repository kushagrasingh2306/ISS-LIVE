# Deployment Guide

This document outlines the steps to deploy the ISS & News Dashboard to popular hosting platforms like Vercel or Netlify.

## Environment Variables

Before deploying, ensure you have your API keys ready. You will need to add these exactly as they appear in your local `.env` file to your deployment platform's Environment Variables settings:

- `VITE_NEWS_API_KEY`: Your key from NewsAPI.org.
- `VITE_HF_TOKEN`: Your Hugging Face token.

## Deploying to Vercel

Vercel is the creator of Next.js but has first-class support for Vite React apps.

1. **Push your code to GitHub** (or GitLab/Bitbucket).
2. Go to [Vercel](https://vercel.com/) and sign in.
3. Click **Add New** > **Project**.
4. Import your repository.
5. In the **Configure Project** section:
   - **Framework Preset**: Vercel should auto-detect **Vite**.
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Expand the **Environment Variables** section and add both `VITE_NEWS_API_KEY` and `VITE_HF_TOKEN`.
7. Click **Deploy**. Vercel will build and serve your app globally.

## Deploying to Netlify

Netlify is another excellent option for deploying frontend applications.

1. **Push your code to GitHub**.
2. Go to [Netlify](https://www.netlify.com/) and sign in.
3. Click **Add new site** > **Import an existing project**.
4. Connect to your GitHub account and select your repository.
5. In the **Build settings**:
   - **Base directory**: (leave empty)
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click **Show advanced** and click **New variable** to add your `VITE_NEWS_API_KEY` and `VITE_HF_TOKEN`.
7. Click **Deploy site**.

Once complete, your live ISS & News Dashboard will be up and running on the web!
