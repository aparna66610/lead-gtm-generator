# Lead GTM Generator

Free, static web app for small businesses that need a practical lead-generation workbook and mini go-to-market plan.

## What It Does

- Recommends partner verticals by business type.
- Includes presets for photography, event planning, consulting, local services, event vendors, venues, real estate, wellness, food, nonprofits, and custom businesses.
- Lets users add their own verticals.
- Lets users paste CSV/TSV lead rows from Apollo, Google research, or manual spreadsheets.
- Generates outreach waves and partner plays.
- Creates an Excel workbook with multiple tabs.
- Includes imported leads, research targets, outreach templates, DM/call scripts, referral program guidance, free-tool recommendations, and compliance notes.
- Runs in the browser with no backend and no account.

## What It Does Not Do

- It does not scrape contact data.
- It does not invent emails, phone numbers, social handles, or addresses.
- It does not send bulk email.
- It does not store user data on a server.

Generated lead rows are intentionally marked `Unverified` until a human researches and verifies public sources.
Imported rows keep the email, phone, address, website, social, and source fields supplied by the user.

## Local Use

Open `index.html` in your browser.

If your browser blocks generated file downloads from a direct file link, use a local server:

```bash
python3 -m http.server 5173
```

Then visit `http://localhost:5173`.

## Publishing On GitHub Pages

1. Create a public GitHub repository.
2. Push this folder.
3. In GitHub, go to `Settings -> Pages`.
4. Set `Source` to `Deploy from a branch`, choose `main`, and choose `/ (root)`.

## Responsible Use

This tool is designed for low-volume, personalized, relationship-led outreach. Before contacting anyone, verify public source URLs, respect platform terms, use accurate sender details, and include opt-out language where required.

## Docs

- [PRD](./docs/PRD.md)
