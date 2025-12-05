# Strapi + Next.js Blog CMS

A full-stack blog CMS application built with Strapi (headless CMS) and Next.js (frontend).

## Project Structure

```
strapi-both/
├── my-strapi-project/     # Strapi backend (CMS)
└── strapi-next-js/        # Next.js frontend
```

## Prerequisites

- **Node.js**: >=20.0.0 <=24.x.x
- **npm**: >=6.0.0
- **Git**

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/rutvikmandani/strapi-both.git
cd strapi-both
```

### 2. Install Dependencies

#### Install Strapi Backend Dependencies

```bash
cd my-strapi-project
npm install
```

#### Install Next.js Frontend Dependencies

```bash
cd ../strapi-next-js
npm install
```

### 3. Start the Projects

You need to run both projects simultaneously. Open two terminal windows/tabs.

#### Terminal 1: Start Strapi Backend

```bash
cd my-strapi-project
npm run dev
```

The Strapi admin panel will be available at:
- **Admin Panel**: http://localhost:1337/admin
- **API**: http://localhost:1337/api

**First Time Setup:**
1. Open http://localhost:1337/admin
2. Create your admin account
3. Configure your content types and permissions

#### Terminal 2: Start Next.js Frontend

```bash
cd strapi-next-js
npm run dev
```

The Next.js application will be available at:
- **Frontend**: http://localhost:3000

### 4. Environment Variables (Optional)

If you need to customize the Strapi URL, create a `.env.local` file in the `strapi-next-js` directory:

```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

## Available Scripts

### Strapi Backend (`my-strapi-project`)

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run seed:example` - Seed example data

### Next.js Frontend (`strapi-next-js`)

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Features

- 🌐 **Multi-language Support**: English and Hindi (हिंदी)
- 📝 **Blog Management**: Create, edit, and manage blog posts via Strapi
- 🎨 **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- 📱 **Responsive Design**: Works on all devices
- 🔍 **SEO Friendly**: Optimized for search engines
- 🚀 **Fast Performance**: Next.js static generation and optimization

## API Endpoints

### Strapi API

- **Blogs**: `GET /api/blogs?populate=*&locale={locale}`
- **Single Blog**: `GET /api/blogs?filters[blog_id][$eq]={blog_id}&locale={locale}&populate=*`
- **Page Data**: `GET /api/page?populate=*&locale={locale}`

## Troubleshooting

### Strapi won't start
- Make sure port 1337 is not already in use
- Check if Node.js version is compatible (>=20.0.0 <=24.x.x)
- Try deleting `node_modules` and running `npm install` again

### Next.js can't connect to Strapi
- Ensure Strapi is running on http://localhost:1337
- Check `NEXT_PUBLIC_STRAPI_URL` environment variable
- Verify Strapi API is accessible at http://localhost:1337/api

### Images not loading
- Ensure Strapi is running and accessible
- Check Next.js image configuration in `next.config.mjs`
- Verify image URLs in Strapi media library

## Development Tips

1. **First Time Setup**: After starting Strapi, create an admin account and configure content types
2. **Content Types**: The project includes Blog, Page, Author, Category, and Article content types
3. **Localization**: Use Strapi's i18n plugin to manage multi-language content
4. **Media**: Upload images through Strapi admin panel, they'll be available in Next.js

## License

This project is private and proprietary.

### Strapi Cred
rutvikmandani2002@gmail.com
Vansh@123
