# CampusConnect

CampusConnect helps students find things happening nearby, meet a study crew, and pass along the resources that made a difference.

## What works in this demo

- Browse sample campus events and sort them by start time or popularity.
- Search event titles, clubs, venues, and descriptions; filter by type or your RSVPs.
- Open event details and RSVP. Your choices persist in this browser.
- Join or leave study groups, with membership saved locally.
- Host an event and add it to the current browser's demo calendar.
- Copy practical study, event-hosting, and project-kickoff checklists.

The current build uses sample content and browser-local storage. It has no account system or shared backend yet, so events and RSVPs are only visible in the browser where they were created.

## Run locally

Open `index.html` directly or serve this folder with any static file server. No package install or build step is required.

## Deploy

The app is a static site and can be deployed from the repository root on Vercel. No environment variables are required.

## Next build steps

1. Replace the sample calendar with a database-backed event API.
2. Add sign-in and profiles before sharing RSVPs across devices.
3. Give organizers an edit and moderation flow.
4. Add real resource uploads with clear ownership and access rules.

