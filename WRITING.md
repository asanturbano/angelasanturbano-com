# Writing at angelasanturbano.com

From this site's folder, run `node write.mjs my-first-essay`. Choose a unique lowercase name with hyphens. Open the resulting text file in drafts. The first five lines hold the title, summary, date, illustration path and a description for screen readers. Put the illustration in art. Separate paragraphs with blank lines and start section headings with ## and a space.

Run the same command again to generate your essay, the homepage and feed.xml. Repeating this replaces the generated version of this essay with your local draft. Keep the original draft on your computer. Drafts are ignored by Git, but generated pages, illustrations and essay sources become public when pushed. Keep unpublished drafts outside any folder you deploy directly.

For custom interactions, edit the HTML fragment in essays instead, then run `node build.mjs`. See decoder and calculator.html for an example. Use the build command for future edits to custom HTML because the text command would overwrite them. Metadata lives in essays.json. Writing appears newest first. Projects and About have their own pages. Edit portfolio entries in projects.json and add matching JPEG screenshots in screens. History entries live in build.mjs.

## Review before publishing

- Open index.html at desktop and phone widths. Follow the featured link and check the illustration and reading layout.
- Adjust both sliders in the Decoder essay with arrow keys. The example should show $4,000 per day and $120,000 over 30 days.
- Check the portfolio, RSS link, keyboard navigation and notebook replay. Check the live feed after deployment.
- Review changes with git diff and git status. Commit the generated pages and sources together. Cloudflare Pages serves main directly. Only merge reviewed changes. The site feed is separate from Substack email delivery.
