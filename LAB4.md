# COMP229 Lab Assignment 4

This working copy starts from the Lab 3 submission archive. The existing production build serves the Vite frontend through Express and uses MongoDB.

## Local run on macOS

From Terminal, run `bash Run_Lab4_Local.command` from this folder. The runner installs dependencies, builds the app, runs unit and backend tests, starts a disposable local database, and runs Cypress. Allow internet access for npm, Cypress, and the initial MongoDB download. Logs and Cypress artifacts go in `Evidence/`. The app stays up after the tests so you can record the demonstration. Press Control+C in Terminal when done.

## Unit and browser testing

1. Run `node --test tests/contact.test.js`. Capture the terminal output showing the two passing contact-form tests.
2. For the local full-stack demo, run `npm ci`, `npm run build`, and `node scripts/preview-lab.js`. Open http://127.0.0.1:3003. The preview uses a disposable MongoDB database.
3. In another terminal, run `npx cypress run`. Save the Cypress result screen, video, and screenshots. The spec tests navigation and workspace access, then sends a fictional contact message through the local backend. The contact submission is skipped when targeting a hosted URL.
4. Set `CYPRESS_BASE_URL` to the verified deployment URL and rerun Cypress to check public navigation on the hosted release.

## Performance

The About page now uses a resized WebP portrait (37,528 bytes, compared with the original PNG at approximately 2.6 MB). The workspace dashboard loads only when its route is opened. The Vite build reported an entry JavaScript chunk of 271.20 kB after splitting, compared with 276.90 kB before. Use an equivalent device profile and fresh browser cache for before-and-after Lighthouse measurements.

## Deployment demonstration

Verify the GitHub default branch and the branch Render is configured to deploy. Deploy the tested baseline and capture its page. Create a new branch from that release, add visible portfolio content, open a pull request into the default branch, and capture the same page after the merged revision goes live. Check the health endpoint, public navigation, and database-backed behavior with the appropriate environment. The existing `render.yaml` config expects MongoDB and application settings to be supplied through the hosting dashboard.

Submit the live URL, GitHub source URL or source-only ZIP, a Word document with the screenshots, the Cypress recording and test code, and the walkthrough showing the app running locally and on the live site.
