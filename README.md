# CampusConnect

<div align="center">

### Your campus, a little closer.

CampusConnect is a focused campus community hub for discovering events, finding study groups, and passing along resources that help people show up and make progress together.

[![Live demo](https://img.shields.io/badge/Live_demo-Visit_CampusConnect-173f35?style=for-the-badge&logo=vercel&logoColor=white)](https://campusconnect-ponnivalavanponnivalavan608-5082.vercel.app/)
[![Repository](https://img.shields.io/badge/GitHub-Public_repo-111827?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Srikousick1224/campusconnect)
[![Status](https://img.shields.io/badge/Status-Active_demo-f1f5e9?style=for-the-badge)](#demo-scope)

</div>

<br />

> A calm, useful home for the small plans that make campus feel like yours.

## Why it exists

Campus information is usually scattered across group chats, posters, club pages, and half-remembered links. CampusConnect brings the most useful parts into one simple flow:

1. **Find a plan** that matches your time and interests.
2. **Bring people in** with an RSVP or a study-group join.
3. **Pass it on** with practical guides and checklists.

The interface is intentionally lightweight and welcoming. It gives students enough context to decide quickly without turning every event into another noisy feed.

## What you can do

| Area | Experience |
| --- | --- |
| **Discover** | Browse upcoming events with clear dates, locations, hosts, categories, and attendance counts. |
| **Search** | Search event titles, clubs, venues, and descriptions from one prominent search field. |
| **Filter & sort** | Narrow the calendar by Social, Workshops, Study, Clubs, or events you are attending. Sort by soonest or popularity. |
| **RSVP** | RSVP to an event and keep the choice saved in the current browser. |
| **Study groups** | Join or leave small groups built around courses, projects, and low-pressure study sprints. |
| **Host** | Add a local event with a title, category, date, time, location, and short description. |
| **Resources** | Copy ready-to-use study, hosting, and project kickoff checklists. |

## Product highlights

- **Fast first impression:** the hero immediately answers what the product is for and gives the user a direct search path.
- **Useful empty states:** filtering and search explain what to try when the calendar has no match.
- **Responsive by default:** the layout adapts from wide desktop cards to a compact mobile flow.
- **Keyboard and screen-reader friendly:** semantic landmarks, labels, focus styles, dialog controls, and a skip link are included.
- **No account wall:** the demo is usable immediately, so the core experience can be tried in seconds.

## Demo scope

This repository is a polished front-end demo using sample campus data. It is deliberately honest about what is and is not connected:

- Events, RSVPs, group membership, and hosted events are stored in `localStorage`.
- Changes are visible only in the browser where they were made.
- There is no authentication, shared database, email notification, or organizer moderation yet.
- Event dates are generated relative to the current date so the demo stays fresh when opened later.

## Built with

| Layer | Choice |
| --- | --- |
| Markup | Semantic HTML5 |
| Styling | Plain CSS with custom properties, responsive grid, and reduced-motion support |
| Interaction | Vanilla JavaScript in a single client-side file with browser `localStorage` |
| Hosting | Vercel static deployment |
| Source control | GitHub, public repository |

There are no runtime dependencies, package installs, or build commands. The site is intentionally easy to inspect, fork, and extend.

## Run it locally

### Option A: open the file

Open `index.html` in a browser.

### Option B: use a local static server

```bash
git clone https://github.com/Srikousick1224/campusconnect.git
cd campusconnect

# Any static server works. For example:
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Deploy to Vercel

### One click

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/Srikousick1224/campusconnect)

### From the Vercel dashboard

1. Import `Srikousick1224/campusconnect`.
2. Keep the framework preset as **Other**.
3. Leave the build command empty.
4. Set the output directory to the repository root (`.`).
5. Deploy.

The included [`vercel.json`](./vercel.json) keeps the static routing configuration explicit. No environment variables are required for this demo.

## Project structure

```text
.
├── index.html       # Page structure, dialogs, forms, and accessible labels
├── styles.css       # Visual system and responsive layout
├── script.js        # Events, filters, RSVP, groups, host flow, and copy actions
├── favicon.svg      # CampusConnect mark
├── vercel.json      # Static deployment configuration
└── README.md        # Project guide
```

## Roadmap

The next version would turn this demo into a shared product in this order:

- [ ] Add authentication and student profiles.
- [ ] Move events and RSVPs into a database-backed API.
- [ ] Add organizer permissions, editing, and moderation.
- [ ] Add calendar export and reminders.
- [ ] Add image uploads with ownership and access rules.
- [ ] Add real resource submissions with reporting and review.
- [ ] Add analytics for event discovery and attendance without exposing personal data.

## Design principles

CampusConnect is guided by a few simple product decisions:

- **Show the next useful action.** Search, filter, RSVP, and join are always close to the content they affect.
- **Make context visible.** Time, place, host, category, and attendance stay together on event cards.
- **Keep the social pressure low.** Study groups are framed as invitations to make progress, not popularity contests.
- **Respect the demo boundary.** Local-only behavior is explained in the UI and here in the README.

## Contributing

Ideas and improvements are welcome. For a small change:

1. Fork the repository.
2. Create a branch: `git checkout -b improve-event-flow`.
3. Make the change and open a pull request with a short explanation and screenshots when the UI changes.

## License

This repository is currently shared as a public demo. Add a license file before accepting external contributions or distributing a derived version.

<div align="center">

Built for the people who make campus feel like home.

</div>

