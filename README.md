This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Hostinger

This is a Next.js Node.js application. It must be hosted on a Hostinger plan that supports Node.js or on a VPS; a plain static website plan is not sufficient.

1. Push the project to a GitHub repository.
2. In Hostinger, open **Websites > Manage > Domains** and point the domain to the correct website.
3. For Hostinger Web or Cloud Hosting, open **Advanced > Node.js** (or **Websites > Manage > Deployments**), create a Node.js application, and connect the GitHub repository.
4. Set the Node.js version to 22 or later.
5. Set the application root to the repository folder and the startup command to `npm run start -- --hostname 0.0.0.0 --port 3000`.
6. Set the build command to `npm run build`, the install command to `npm install`, and the application port to `3000`.
7. Deploy and enable HTTPS from Hostinger's SSL settings.

For Hostinger VPS hosting, upload the repository and run:

```bash
npm install
npm run build
npm run start -- --hostname 0.0.0.0 --port 3000
```
