# Personal website and CV, from one file

A portfolio website you can make your own. You fill in one file, and it gives you:

- a website with your projects, experience, education and certifications
- a page for each project, with room for your own architecture diagram
- a CV as a PDF, built from the same information, so the two always match

See it live: [personal-website-charbel.vercel.app](https://personal-website-charbel.vercel.app)

## Make it yours

You need a free [GitHub](https://github.com) account and [Node.js](https://nodejs.org) 20.9 or newer.

### 1. Get your own copy

Press **Use this template** at the top of this page on GitHub, then **Create a new repository**. Name it `personal_website` and download it:

```bash
git clone https://github.com/YOUR-USERNAME/personal_website.git
cd personal_website
npm install
```

### 2. Clear the current content

```bash
npm run start-fresh
```

This replaces the current owner's content with a short example, removes their diagrams and empties `public/images`.

### 3. Add your information

Open `src/data/portfolio.json` and replace the example with your own details.

| Part | What it's for |
| --- | --- |
| `personalInfo` | Your name, role, contact details, headline and bio |
| `experience` | Your jobs, newest first |
| `education` | Your studies |
| `projects` | Your projects |
| `skills`, `languages` | Shown in the CV |
| `certifications` | Your certificates |
| `services` | What you offer, on the home page |

Good to know:

- Don't need a part? Leave its list empty (`[]`) and it disappears.
- Your phone number is optional. If you add it, it appears in the public CV.
- In `projects`, `slug.current` is the page's address, so use small letters and dashes. `"featured": true` shows the project on the home page, and `"in_cv": true` adds it to the CV.
- `steps`, `highlights`, `context` and `project_url` are optional.
- Is one of your projects a real product in use? Add `"live": true` and a short `context`, and put it first. It gets a larger card and a green badge.
- In `experience`, lines in `cv_achievements` appear only in the CV. The file itself is public if your repository is, so don't write anything private in it.
- Service icons can be `Users`, `Brain`, `Terminal` or `Globe`.

### 4. Add your images

Put them in `public/images`, then write their path in the file, starting with `/images/`:

```json
"profile_photo": "/images/me.jpg"
```

| Where | Field | Best size |
| --- | --- | --- |
| Your photo | `personalInfo.profile_photo` | Square |
| A project | `images`, a list | 1600 x 900 |
| A company or certificate | `logo` | Square |

All images are optional.

### 5. Draw your diagrams (optional)

Each project can have its own diagram, written in HTML, in `src/diagrams`.

1. Copy `example-project.tsx` and name it after your project's `slug`, for example `my-app.tsx`.
2. Change the boxes and arrows. The building blocks are in `parts.tsx`, and you can use any HTML you like.
3. Add it to the list in `src/diagrams/index.ts`.

For a quick one without HTML, fill in `architecture` in `portfolio.json` instead. The format is in `src/types/portfolio.ts`. A project with neither simply has no diagram.

### 6. Look at it

```bash
npm run dev
```

Open [localhost:3000](http://localhost:3000) for the site and [localhost:3000/cv.pdf](http://localhost:3000/cv.pdf) for your CV.

Then run `npm run build`. If something is missing in your file, this tells you what.

## Put it online for free

1. Save your changes to GitHub:

   ```bash
   git add -A
   git commit -m "Add my information"
   git push
   ```

2. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
3. Choose your repository and press **Deploy**. You don't need to change any settings.

You get a public link in a minute or two. After that, every push to GitHub updates the site and the CV.

**Your own domain:** in Vercel, open your project, then **Settings** and **Domains**.

## Turn on the contact form (optional)

Without this step, the contact page shows your email address and no form.

1. Create an account at [resend.com](https://resend.com) **with the same email as in your file**. On the free test sender, Resend delivers only to that address.
2. Create an API key.
3. In Vercel, open **Settings**, then **Environment Variables**, and add `RESEND_API_KEY` with your key.
4. Deploy again: **Deployments**, then **Redeploy**.

To try it on your computer, copy `env.example` to `.env.local` and put the key there.

## Change the look

- **Colours:** the variables at the top of `src/app/globals.css`. `--primary` is the main one.
- **CV layout:** `src/components/CvDocument.tsx`.
- **Your own CV file:** put it in `public`, for example `public/my-cv.pdf`, and set `"cv_url": "/my-cv.pdf"` in `personalInfo`.

The CV's built-in font covers English and Western European letters. For others, such as Arabic, [register a font](https://react-pdf.org/fonts) in the CV layout file.

## Built with

Next.js, React, TypeScript, Tailwind CSS and react-pdf. Free to use under the [MIT License](LICENSE).
