# Nottam

**Nottam (നോട്ടം — "a look, a watch")** keeps watch over official Kerala university and government websites and alerts students and job seekers the moment something changes: results, timetables, PSC notifications, scholarships.

> Not an official app. Nottam is not affiliated with any university or government body. Always verify details on the official source linked in each alert.

## Why

Kerala students and PSC aspirants refresh the same slow, scattered websites every day waiting for results and notifications, and missing a last date has real consequences. Nottam does the watching for them.

## Features (MVP)

- **Pick topics, not URLs.** Choose your university, course and semester, plus topics like Results, Timetables, PSC degree level or Scholarships.
- **Change detection.** Curated sources are checked every 15–30 minutes.
- **AI summaries.** Each new notice gets a short summary in English and Malayalam, with key dates pulled out.
- **Push notifications.** Alerts arrive within minutes of a notice going live.
- **Deadline reminders.** Get reminded before revaluation, PSC confirmation or fee deadlines.
- **Source link on every alert** so users can verify it.

## How it works

```
Official sites ──> Scheduled scrapers ──> Change detector
                                               │
Push to app  <── Database + API  <── AI summarizer
```

Each source is scraped once, each new notice is summarized once, and one topic push reaches every subscriber, so costs stay flat as users grow.

## Tech stack

| Layer | Choice |
| --- | --- |
| Mobile app | React Native (Expo) |
| Backend API | Python, FastAPI |
| Scrapers | httpx, BeautifulSoup, Playwright |
| Scheduler | Cron / background worker |
| Database & auth | Supabase (Postgres) |
| AI summaries | LLM API |
| Push | Firebase Cloud Messaging |
| DevOps | Docker, GitHub Actions |

## Project structure (planned)

```
nottam/
├── app/          # React Native mobile app
├── backend/      # FastAPI service
│   ├── scrapers/ # one scraper per source
│   ├── services/ # change detection, summaries, push
│   └── api/
├── docker/
└── .github/workflows/
```

## Getting started

> Setup instructions will be added as the code lands.

```bash
git clone https://github.com/<your-username>/nottam.git
cd nottam
```

## Roadmap

- [ ] MVP: MG University + Kerala PSC sources, topic picker, feed, AI summaries, push alerts
- [ ] More sources: Kerala University, Calicut, Kannur, KTU, scholarship portals
- [ ] Deadlines tab, saved alerts
- [ ] Pro tier: instant alerts, WhatsApp delivery, custom URLs
- [ ] Other states, web version

## Author

**Sivadev S.S** — built in Kerala.

## License

MIT (add a `LICENSE` file).
