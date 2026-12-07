# harshithannabathula

Personal portfolio site

## Development setup

1. Install dependencies

   ```sh
   npm install
   ```

2. Start the development server

   ```sh
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) with your browser to see the result

## Tech Stack

- **Framework**: Next.js with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Typography**: Inter (sans) and Source Serif 4 (serif) via `next/font`
- **Content**: Markdown with gray-matter frontmatter parsing
- **Rendering**: react-markdown with remark-gfm, KaTeX math and highlight.js code highlighting
- **Themes**: Automatic dark/light mode via CSS `prefers-color-scheme`

## Content Management

- **Homepage text** (bio, links, email): edit `src/app/page.tsx` and `src/app/components/home/CopyEmail.tsx`
- **Work experience**: add a markdown file to `content/work/` (frontmatter: `company`, `position`, `startDate`, `endDate` or `"present"`, `companyUrl`, `skills`); sorted newest first
- **Projects**: add a markdown file to `content/projects/` (frontmatter: `title`, `timestamp`, `summary`, optional `badge`, `featured`, `imageUrl`, `tags`); the body becomes the project's write-up page at `/projects/<file-name>`. The homepage shows the top three
- **Resume**: put it at `public/resume.pdf`
