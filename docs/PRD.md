# PRD: Find Rats

Date: 2026-06-17
Status: Draft v1
Working product name: Find Rats
Public positioning: neutral open-source small-business tool
Primary output: downloadable Excel workbook plus an on-page mini go-to-market plan

## 1. Summary

Build and publish a free, open-source web tool that helps small U.S. businesses generate a practical lead-generation workbook and mini go-to-market plan. The tool is named Find Rats and is aimed at service businesses that need more customers but do not have a sales team: photographers, wedding/event vendors, event planners, boutique consulting agencies, local creative studios, home/service professionals, and small B2B agencies.

The first strategy pattern comes from a wedding and event photography/videography business moving beyond only direct-to-consumer outreach. The tool should help businesses build referral engines with planners, venues, churches, temples, florists, beauty teams, event planners, publications, directories, past clients, and other trusted partners who can repeatedly refer work.

The product should not be a generic "AI lead list." It should generate a structured, strategy-led workbook: target verticals, why each category matters, lead rows, outreach waves, email/DM scripts, referral program ideas, free-tool recommendations, and a practical approach playbook.

## 2. Why This Matters

Small businesses are economically important but stretched. Current research shows that they need customers, low-cost marketing help, trusted partner networks, and time-saving workflows.

Key research inputs:

- The SBA Office of Advocacy reported in June 2025 that the U.S. has 36.2 million small businesses, accounting for almost 46 percent of private-sector employment, and that small businesses created approximately 9 out of every 10 net new jobs from March 2023 to March 2024.
- The Federal Reserve's 2026 Report on Employer Firms, based on the 2025 Small Business Credit Survey, says reaching customers and growing sales was the most commonly reported operational challenge for employer firms. Rising costs were the most common financial challenge.
- NFIB's May 2026 Small Business Economic Trends report shows continued pressure from uncertainty, labor costs, inflation, supply chain disruptions, and weaker sales expectations.
- Recent small-business surveys also point to owners wearing many hats, especially marketing, social media, sales, and creative work. Owners want help but often cannot afford full-service agencies.
- A 2025 small-business/freelancer survey reported that 79 percent of respondents considered trusted partners and vendors important to success. That strongly supports a partner/referral-led GTM workflow rather than only cold prospecting.

Product implication: the tool should be fast, practical, low-cost, and partner-oriented. It should help owners decide who to approach, why, in what order, and with what message.

## 3. Problem Statement

Small service-business owners often know they need more leads, but they do not know:

- Which verticals or partner categories are most likely to send repeat work.
- How to prioritize local businesses, venues, publications, and community organizations.
- What to say in outreach without sounding generic.
- How to turn past clients into a structured referral channel.
- Which free tools can help them continue prospecting without hiring a sales team.
- How to organize leads in a way that supports action, follow-up, and measurement.

Existing tools usually fall into one of two gaps:

- They provide raw contact data without a GTM strategy.
- They provide strategy advice without an actionable spreadsheet.

This product should bridge those gaps.

## 4. Goals

- Generate a useful mini-GTM workbook in under 10 minutes.
- Support multiple small-business types, starting with photography/videography, event planning, and boutique consulting.
- Export a polished Excel workbook that small-business owners can use immediately.
- Save and reopen workbooks locally without an account.
- Make the experience publishable as an open-source side project on GitHub.
- Keep the MVP usable without a paid backend or private API, with optional user-provided backup.
- Encourage ethical, personalized outreach instead of bulk spam.
- Give users a realistic next step: free Apollo.io, Google Business Profile, a free CRM, Google Sheets, and other low-cost tools.

## 5. Non-Goals

- No bulk email sending in the MVP.
- No promise that generated contact data is accurate without user verification.
- No scraping behind logins, bypassing paywalls, or collecting personal data from non-public sources.
- No automatic publishing of real lead lists into the open-source repo.
- No replacement for legal advice on email, privacy, telemarketing, or data licensing.
- No required server-side storage of user business data in the MVP.

## 6. Target Users

### Primary

- Solo or small-team service businesses in the U.S.
- Owners/operators who do their own sales and marketing.
- Businesses that can grow through referrals, retainers, local partnerships, or recurring B2B relationships.

### Example segments

- Wedding and event photography/videography studios.
- Event planners and coordinators.
- Boutique consulting agencies.
- Creative agencies and brand studios.
- Florists, makeup artists, decorators, DJs, caterers, and adjacent event vendors.
- Local professional services such as accountants, coaches, designers, and small agencies.

### User traits

- Limited time.
- Limited budget.
- Comfortable with spreadsheets.
- Wants leads and scripts, not long theory.
- May use AI, but needs structure and confidence.

## 7. Example Strategy Pattern

The public app should not rely on a named company case study. It should use neutral presets and synthetic examples so any small business owner can see themselves in the workflow.

Example photography/event strategy:

- Move beyond only direct-to-couple outreach.
- Build a B2B referral engine with recurring partner categories.
- Prioritize partners with trust and proximity to purchase decisions: planners, venues, ceremony coordinators, cultural/religious venues, florists, beauty teams, and publications.
- Add an editable referral program for past clients and trusted partners, such as a $500 thank-you reward when the economics support it.
- Offer B2B retainer-style packages for planners, venues, churches, and event organizations, such as monthly content coverage, preferred vendor media packages, venue reels, and event recap assets.
- Use press/publication submissions for credibility and evergreen SEO.

Any public example data should be synthetic or permission-safe, not a real raw lead list.

## 8. Sample Workbook Findings

The provided sample workbook is a strong model for the product output.

Observed workbook structure:

- 8 tabs total.
- Categories tab with vendor ecosystem categories.
- 5 lead-list tabs organized by market and vertical.
- Email Templates tab.
- Approach Playbook tab.
- 138 lead rows across the lead-list tabs.

Core lead-list columns:

- Number
- Vendor / Studio
- Market
- Category
- Contact Name
- Email
- Instagram
- Website
- Why They Matter
- Approach
- Wave
- Status
- Priority
- Notes

Observed strategic categories:

- Wedding planners.
- South Asian wedding planners.
- Luxury venues.
- Churches and ceremony coordinators.
- Temples, gurdwaras, and cultural/religious venues.
- Florists and floral designers.
- Makeup artists and beauty teams.
- Creative/unexpected local vendor categories.
- Press, publications, directories, and platforms.

Observed workflow concepts:

- Tiered priorities such as anchor, network, and amplifier.
- Outreach waves by month.
- Approach types such as in-person first, email plus Instagram warm-up, Instagram DM first, styled shoot offer, temple/gurdwara special approach, and press submission.
- Status tracking with a clear "not started" baseline.
- Templates tailored by partner category, not generic blasts.

MVP implication: preserve this structure, but generalize it so different business types can receive tailored category maps and workbook tabs.

## 9. Product Experience

### First screen

The first screen should be the actual generator, not a marketing landing page. The user should immediately see inputs and a preview of the workbook they will receive.

### User flow

1. User selects business type.
2. User enters business name, website, city/markets, core offer, average project value, and ideal customer.
3. User chooses goal: more direct customers, more referral partners, retainers, press/credibility, or all of the above.
4. User selects lead source mode.
5. User reviews recommended verticals and can add/remove categories.
6. User generates the mini-GTM preview.
7. User downloads Excel workbook.
8. User sees recommended next actions and free tools.

### Lead source modes

Mode 1: Strategy-only, no API required

- Generates category map, sample rows, search queries, outreach waves, templates, and playbook.
- Best for GitHub Pages MVP.
- No live contact scraping.

Mode 2: CSV import

- User exports leads from Apollo, Google Maps research, HubSpot, Zoho, or another source.
- Tool cleans, categorizes, scores, and formats the data into the workbook.
- Best near-term enhancement because it avoids backend scraping.

Mode 3: Optional user-provided API keys

- User can provide keys for approved APIs, such as Google Places or a search provider.
- Keys stay local where possible.
- This is not required for MVP.

Mode 4: Hosted enrichment

- Serverless backend enriches leads using compliant providers.
- Later phase only, because it introduces cost, secrets, rate limits, and privacy responsibilities.

## 10. MVP Functional Requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| FR-001 | User can enter business profile, markets, service type, and GTM goal. | P0 |
| FR-002 | Tool recommends verticals based on business type and market strategy. | P0 |
| FR-003 | User can edit verticals before generation. | P0 |
| FR-004 | Tool generates a mini-GTM preview with priority categories, outreach waves, and key plays. | P0 |
| FR-005 | Tool exports a polished Excel workbook. | P0 |
| FR-006 | Workbook includes lead tabs, templates, referral program, playbook, free tools, and sources/compliance. | P0 |
| FR-007 | Tool supports a custom business preset and custom vertical input. | P0 |
| FR-008 | Tool supports at least ten business presets across services, events, consulting, local businesses, real estate, wellness, food, nonprofits, and venues. | P0 |
| FR-009 | User can download the workbook without account creation. | P0 |
| FR-010 | App can be published from GitHub Pages as a static site. | P0 |
| FR-011 | User can import a CSV of leads and map columns. | P1 |
| FR-012 | Tool can score imported leads by fit, proximity, category, and partnership potential. | P1 |
| FR-013 | Tool can generate search queries for each vertical and market. | P1 |
| FR-014 | User can choose outreach tone: polished, warm, direct, community-first, luxury, casual. | P1 |
| FR-015 | User can customize referral reward rules. | P1 |
| FR-016 | Optional BYO AI key can generate richer templates and rationale. | P2 |
| FR-017 | Optional BYO API keys can fetch live business data. | P2 |

## 11. Workbook Output Specification

### Tab 1: Start Here

Purpose: explain how to use the workbook and what to do first.

Contents:

- Business name.
- Markets.
- GTM goal.
- Generated date.
- Recommended first 7 days.
- Workbook navigation.
- Compliance reminder.

### Tab 2: Business Inputs

Purpose: store assumptions used by the generator.

Fields:

- Business type.
- Core offer.
- Average project value.
- Ideal customer.
- Markets.
- Referral reward.
- Preferred channels.
- Existing assets.
- Notes.

### Tab 3: Category Map

Purpose: show all recommended lead verticals.

Columns:

- Category.
- Partner or direct lead.
- Why it matters.
- Expected lead quality.
- Expected volume.
- Best approach.
- Recommended wave.
- Example search queries.
- Free tools to use.

### Tab 4+: Lead Tabs by Market or Vertical

Default columns:

- Number.
- Business / Organization.
- Market.
- Category.
- Contact Name.
- Contact Title.
- Email.
- Phone.
- Address.
- Instagram.
- LinkedIn.
- Website.
- Source URL.
- Why They Matter.
- Offer Angle.
- Approach.
- Wave.
- Status.
- Priority.
- Confidence.
- Last Verified.
- Notes.

Statuses:

- Not Started.
- Warmed.
- Contacted.
- Followed Up.
- Meeting Booked.
- Partnered.
- Nurture.
- Not Fit.

Priorities:

- Tier 1 - Anchor.
- Tier 2 - Network.
- Tier 3 - Amplifier.

Approach types:

- In Person First.
- Email + Social Warm.
- DM First.
- Call First.
- Referral Ask.
- Community/Event First.
- Press Submission.
- Directory/Profile Optimization.
- Co-Marketing Offer.
- Retainer Pitch.

### Outreach Waves

Purpose: make outreach feel manageable.

Columns:

- Wave.
- Timing.
- Target categories.
- Number of leads.
- Channel.
- Warm-up action.
- Send action.
- Follow-up action.
- Success metric.

Example:

- Wave 1: Tier 1 anchors in local market.
- Wave 2: high-fit complementary partners.
- Wave 3: press/directories/community organizations.
- Wave 4: expansion markets or lower-priority categories.

### Email Templates

Template categories:

- Luxury planner / high-trust referral partner.
- Local venue / preferred vendor list.
- Church or ceremony coordinator.
- Cultural/religious venue.
- Florist/beauty/co-marketing partner.
- Boutique consulting referral partner.
- Press/publication submission.
- Past client referral ask.
- Retainer pitch.
- Follow-up.

Rules:

- No generic cold blast templates.
- Every template includes a personalization placeholder.
- Every template includes a clear reason for the partnership.
- Commercial email templates include a compliance reminder.

### DM and Call Scripts

Purpose: help owners use social and phone outreach without overthinking.

Scripts:

- Instagram warm-up comment examples.
- Short DM.
- Follow-up DM.
- Phone opener.
- In-person intro.
- Event/networking intro.

### Referral Program

Purpose: turn old clients and trusted partners into a channel.

Example fixed-reward rule:

- $500 referral reward after the referred client books and pays deposit, when appropriate for project economics.

Generic rule:

- Recommend a referral reward based on business economics, commonly a fixed amount or a percentage of gross margin.

Columns:

- Referrer.
- Relationship.
- Referral date.
- Referred lead.
- Project value.
- Status.
- Reward due.
- Paid date.
- Thank-you action.

### Free Tools Guide

Purpose: tell users how to continue after downloading the workbook.

Recommended tools:

- Google Business Profile: free listing on Google Search and Maps.
- Apollo.io: free/starter path and trials with limited credits for B2B prospecting; pricing and credit terms should link to the live pricing page.
- HubSpot CRM: free CRM starting point for contact and deal tracking.
- Zoho CRM: free CRM option for very small teams.
- Google Sheets: simple shared tracking if Excel is too much.
- Zapier: free automation tier for simple workflows.
- Canva: free creative/design tool for basic marketing assets.

### Approach Playbook

Purpose: explain what to do by category.

Sections:

- How to approach planners.
- How to approach venues.
- How to approach churches and religious/cultural venues.
- How to approach florists and beauty teams.
- How to approach press/publications.
- How to ask past clients for referrals.
- How to pitch retainers.
- What not to do.

### Sources and Compliance

Purpose: make the workbook auditable and safer to use.

Contents:

- Data sources used.
- Generated date.
- Confidence levels.
- User verification checklist.
- CAN-SPAM reminder.
- Privacy reminder.
- "Do not send bulk unsolicited emails from this workbook" notice.

## 12. Business Preset Logic

### Photography / Videography

Recommended categories:

- Wedding planners.
- Event planners.
- Venues.
- Churches and ceremony coordinators.
- Temples, gurdwaras, mosques, synagogues, and cultural venues.
- Florists.
- Bridal makeup and hair.
- Caterers.
- DJs and entertainment.
- Bridal boutiques.
- Jewelry stores.
- Corporate event teams.
- Publications and directories.
- Past clients.

Recommended plays:

- Preferred vendor list pitch.
- Styled shoot or co-marketing offer.
- Venue content retainer.
- Church/community event retainer.
- $500 past-client referral program.
- Press submission for credibility.

### Event Planner

Recommended categories:

- Venues.
- Corporate HR/admin teams.
- Nonprofits and gala committees.
- Schools and alumni groups.
- Churches/community centers.
- Photographers/videographers.
- Caterers.
- Florists/decor.
- DJs/AV vendors.
- Real estate brokerages.
- Chambers of commerce.

Recommended plays:

- Venue referral partner pitch.
- Corporate event package.
- Nonprofit gala package.
- Seasonal planning retainer.

### Boutique Consulting Agency

Recommended categories:

- Complementary agencies.
- Accountants/bookkeepers.
- Fractional CFOs/COOs.
- Law firms serving SMBs.
- Coworking spaces.
- Startup accelerators.
- Local chambers.
- Industry associations.
- Podcasts/newsletters.
- Software implementation partners.

Recommended plays:

- Referral swap.
- Audit offer.
- Workshop/webinar partnership.
- Retainer pitch.
- Case-study-led email.

## 13. Lead Scoring Model

Initial deterministic scoring should be transparent and editable.

Score inputs:

- Category fit: 0-30.
- Market fit: 0-20.
- Partnership leverage: 0-20.
- Evidence quality: 0-15.
- Outreach accessibility: 0-10.
- Strategic diversity: 0-5.

Priority mapping:

- 80-100: Tier 1 - Anchor.
- 55-79: Tier 2 - Network.
- 30-54: Tier 3 - Amplifier.
- Below 30: Not prioritized.

The workbook should show the reason for the score in plain English. A small-business owner should be able to disagree with the model and adjust the priority manually.

## 14. AI Behavior

The product can use AI for:

- Categorizing lead verticals.
- Generating "why this lead matters."
- Writing outreach templates.
- Suggesting referral programs.
- Generating search queries.
- Turning an imported CSV into a cleaner GTM workbook.

The product should not use AI to:

- Invent fake contact details.
- Present unverified emails or phone numbers as confirmed.
- Encourage spam.
- Claim a lead is a fit without explaining why.

Required AI guardrails:

- Every generated contact row must have source/confidence fields.
- If data is not verified, label it clearly.
- Prefer business-level contact channels over personal contact details.
- Include a "verify before outreach" reminder.
- Generate personalized, low-volume outreach guidance.

## 15. Compliance and Trust

The tool must be trust-first because it deals with outreach data.

Rules:

- Do not store user data by default.
- Do not require account creation in MVP.
- Do not commit real lead/contact lists to the public GitHub repo.
- Use synthetic demo data in the open-source sample workbook.
- Include source URLs and confidence levels in generated workbooks.
- Include CAN-SPAM reminders for email outreach.
- Include opt-out language guidance in commercial email templates.
- Remind users not to misrepresent themselves.
- Remind users to respect platform terms when using LinkedIn, Instagram, Apollo, Google Maps, or similar tools.

CAN-SPAM basics to surface:

- Do not use false or misleading header information.
- Do not use deceptive subject lines.
- Identify commercial messages when required.
- Include a valid physical postal address.
- Provide a clear opt-out path for future marketing email.
- Honor opt-out requests promptly.

## 16. Technical Recommendation

### MVP stack

- Static HTML.
- Static CSS.
- Vanilla JavaScript.
- Browser-native XLSX generation.
- Local browser state by default.
- Optional Cloudflare Workers + D1 workbook backup.
- GitHub Pages deployment from the main branch root.

Why this stack:

- Works as a static site.
- Can be open sourced easily.
- Avoids server cost.
- Avoids exposing private API keys.
- Supports real Excel styling better than a plain CSV export.
- Keeps user data in the browser unless the user adds a backup URL.

### Future stack options

- Cloudflare Workers, Netlify, or Vercel functions for optional enrichment.
- Supabase for optional saved projects.
- User-provided API keys for AI/search enrichment.
- OpenAI-compatible provider abstraction if AI generation becomes part of the hosted product.

## 17. Data Architecture

Core objects:

```ts
type BusinessProfile = {
  businessName: string;
  website?: string;
  businessType: string;
  markets: string[];
  coreOffer: string;
  averageProjectValue?: number;
  idealCustomer?: string;
  goals: string[];
  referralReward?: number;
  tone: string;
};

type LeadCategory = {
  name: string;
  segment: "partner" | "direct" | "press" | "community" | "past_client";
  whyItMatters: string;
  bestApproach: string;
  defaultWave: string;
  searchQueries: string[];
};

type Lead = {
  businessName: string;
  market: string;
  category: string;
  contactName?: string;
  contactTitle?: string;
  email?: string;
  phone?: string;
  address?: string;
  instagram?: string;
  linkedIn?: string;
  website?: string;
  sourceUrl?: string;
  whyTheyMatter: string;
  offerAngle: string;
  approach: string;
  wave: string;
  status: string;
  priority: string;
  confidence: "High" | "Medium" | "Low" | "Unverified";
  lastVerified?: string;
  notes?: string;
};
```

## 18. Success Metrics

Product activation:

- 60 percent of visitors start the generator.
- 40 percent complete the form.
- 30 percent download a workbook.
- 20 percent click a recommended free-tool link.

Output quality:

- Workbook generates successfully for the first three business presets.
- Workbook has no blank required tabs.
- User can understand next 7 days of action without reading documentation.
- Lead rows include category, why-it-matters, approach, wave, status, and priority.

Open-source health:

- Public GitHub repo has README, license, contribution guide, privacy note, and responsible-use note.
- GitHub Pages deployment works from main branch.
- First issue list includes data enrichment, CSV import, and AI generation enhancements.

## 19. MVP Release Scope

### Must ship

- Static web app.
- Business profile form.
- Business preset selector.
- Custom business preset and custom vertical input.
- Category recommendation engine.
- Mini-GTM preview.
- Excel workbook export.
- Referral program tab.
- Free tools tab.
- Sources/compliance tab.
- GitHub Pages deployment.
- README and open-source license.

### Should ship

- CSV import.
- Column mapping for imported leads.
- Editable category selection.
- Lead scoring.
- Dark/light theme.
- Mobile-friendly layout.

### Later

- BYO AI key.
- BYO Google Places/search API key.
- Apollo CSV cleanup templates.
- Saved projects.
- Shareable public sample workbooks.
- Multi-language templates.
- CRM export formats.

## 20. Publishing Plan

1. Create public GitHub repo.
2. Add MIT license or another permissive license.
3. Add README with product purpose, screenshots, local setup, and responsible-use warning.
4. Add synthetic sample data only.
5. Configure GitHub Pages to deploy from the `main` branch root.
6. Deploy static app.
7. Share from relevant small-business sites, communities, and founder portfolios as a free tool.
8. Add a neutral "open-source small business GTM generator" note.
9. Invite small businesses to submit feature requests.

Important: do not publish the provided workbook as-is unless every contact row is safe to publish and you are comfortable making it public permanently. The open-source repo should use synthetic or heavily sanitized demo data.

## 21. Risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Users mistake generated leads for verified contacts. | Bad outreach and trust loss. | Add confidence/source fields and verification reminders. |
| Public repo exposes real contact data. | Privacy and reputational risk. | Use synthetic data only. |
| Tool is perceived as spam software. | Brand and platform risk. | No bulk sending, compliance reminders, personalization-first templates. |
| Free-tool pricing changes. | Outdated guidance. | Link to live pricing pages and avoid hardcoding quotas unless verified. |
| Static MVP cannot fetch live leads. | User may expect more automation. | Clearly separate "strategy-only" and "CSV import" modes. |
| AI invents details. | Misleading output. | Do not allow AI to fabricate contact fields; require source/confidence. |

## 22. Open Questions

- Should the MVP include AI at launch, or start deterministic and add BYO AI later?
- Should the tool create Excel only, or also CSV and Google Sheets-ready exports?
- Should we include a "publish my sanitized sample workbook" feature?
- Which first three presets matter most after photography/videography?

## 23. Source Links

- SBA Office of Advocacy, 2025 small business profile release: https://advocacy.sba.gov/2025/06/30/new-advocacy-report-shows-the-number-of-small-businesses-in-the-u-s-exceeds-36-million/
- SBA Office of Advocacy, 2025 profiles: https://advocacy.sba.gov/2025/06/30/2025-small-business-profiles-for-the-states-territories-and-nation/
- Federal Reserve Small Business Credit Survey, 2026 Report on Employer Firms: https://www.fedsmallbusiness.org/reports/survey/2026/2026-report-on-employer-firms
- NFIB Small Business Economic Trends, May 2026: https://www.nfib.com/news/monthly_report/sbet/
- FTC CAN-SPAM compliance guide: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- Google Business Profile: https://www.google.com/business/
- Apollo pricing: https://www.apollo.io/pricing
- HubSpot free CRM: https://www.hubspot.com/products/crm
- Zoho free CRM: https://www.zoho.com/crm/free-crm.html
- Zapier pricing/free tier: https://zapier.com/pricing
- Adobe Express/Talker small-business AI and marketing survey coverage: https://nypost.com/2026/05/21/business/small-business-owners-are-turning-to-ai-to-manage-their-many-companies-survey/
- HP/Talker small-business hurdles survey coverage: https://nypost.com/2025/04/26/lifestyle/business-owners-reveal-their-biggest-hurdles-in-setting-up-shop-in-the-us/
