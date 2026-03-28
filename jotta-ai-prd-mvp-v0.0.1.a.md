# JottaAI — Product Requirements Document (MVP)

### TL;DR

JottaAI is an AI-native tool that lets users scrape text content from public Facebook pages and deliver it automatically to a specified Google Drive folder, all configured via a natural-language chatbox—no settings UI required. The MVP is single-user (for portfolio showcase), built first in Google AI Studio and ported to Google Antigravity, then deployed via Netlify. **Gemini 3.1 Pro** (via Gemini API) powers the AI assistant that guides users in creating, managing, and monitoring ‘Jottas’—scheduled scrape-and-deliver automations.

---

## Goals

### Business Goals

* Ship a robust, working portfolio MVP demonstrating AI-native interface design, agentic workflow, and deep full-stack integration for consulting client acquisition.
* Validate a low-friction subscription model (£0.99/week billed monthly, \~£4.29/month) for personal automation tools.
* Establish JottaAI as the foundation for a broader automation suite.
* Minimise upfront costs using free-tiers for core services (Gemini API, Neon, Netlify, Google OAuth).

### User Goals

* Automate capture of text content from a public Facebook page without manual effort.
* Store and organise content in a Google Drive folder for easy import to NotebookLM.
* Create and manage automations (Jottas) using only natural language prompts (no settings UI).
* View, search, and manage all Jottas directly in chat.
* Ensure Jotta and tag configurations are regularly backed up to Drive.
* Receive notification by push (browser and mobile) and optionally by email for failures or critical issues.
* Factory reset and full backup capabilities.
* Instantly-accessible prompt cheatsheet and settings at any time.

### Non-Goals

* Scraping images, video, or audio (text-only V1).
* Supporting non-Facebook platforms (future roadmap).
* Multi-user/team or organisational accounts (single-user MVP).
* Visual, point-and-click workflow builder—chatbox is the sole interface.

---

## User Stories

* As a solo operator, I want to type “Start a new Jotta” into the chatbox and have the AI guide me through setup, so I never have to use a settings page.
* As a solo operator, I want to assign a Facebook page and a Google Drive folder as source and destination.
* As a solo operator, I want a confirmed, running Jotta before I leave the chat.
* As a solo operator, I want to query and manage all active, inactive, or archived Jottas by prompt.
* As a solo operator, I want to tag Jottas with custom labels and colours, and organise/search by these tags.
* As a solo operator, I want Jotta and tag configurations regularly and automatically backed up.
* As a solo operator, I want clear, timely push (browser and mobile) and optional email notifications for failures or issues.
* As a solo operator, I want errors and bugs sent to specified email addresses.
* As a solo operator, I want my logs backed up to Drive.
* As a solo operator, I want an accessible factory reset when needed, with clear warnings.
* As a solo operator, I want a comprehensive cheatsheet page instantly reachable with a keyboard shortcut.

---

## Prompt Cheatsheet

Accessible at any time from the main interface via `Ctrl+/` or `?`, or from navigation. The cheatsheet is a dedicated page, clearly categorised, listing every available prompt, command, option, and setting in JottaAI. Natural language variations are accepted; these are examples, not rigid syntax.

### Jotta Management

| Prompt | Description | Example |
| --- | --- | --- |
| "New Jotta" / "Start a new Jotta" | Begin new Jotta setup | "Start a new Jotta" |
| "Show me all my Jottas" | List all Jottas by status | "Show me all my Jottas" |
| "Show me all active Jottas" | List only active Jottas | "Show me all active Jottas" |
| "Show me all inactive Jottas" | List only inactive Jottas | "Show me all inactive Jottas" |
| "Show me all archived Jottas" | List archived Jottas | "Show me all archived Jottas" |
| "Pause \[Jotta name\]" | Pause a running Jotta | "Pause Essays Jotta" |
| "Resume \[Jotta name\]" | Resume a paused Jotta | "Resume Essays Jotta" |
| "Archive \[Jotta name\]" | Archive a Jotta | "Archive Essays Jotta" |
| "Delete \[Jotta name\]" | Permanently delete a Jotta | "Delete Essays Jotta" |
| "Edit \[Jotta name\]" | Edit a Jotta’s details | "Edit Essays Jotta" |
| "Run \[Jotta name\] now" | Manually trigger a Jotta run | "Run Essays Jotta now" |
| "Show me details for \[Jotta name\]" | View full config and history | "Show me details for Essays Jotta" |
| "Rename \[Jotta name\] to \[new name\]" | Rename a Jotta | "Rename Essays Jotta to Philosophy Essays" |

### History & Search

| Prompt | Description | Example |
| --- | --- | --- |
| "Show me all Jottas from \[date\] to \[date\]" | Date range filter | "Show me all Jottas from 01/01/2026 to 31/03/2026" |
| "Show me all \[status\] Jottas from \[date\] to \[date\]" | Filter by status and date | "Show me all archived Jottas from 8th March to 14th March 2026" |
| "Show me Jottas from last 7/30/180 days" | Quick date filters | "Show me Jottas from the last 30 days" |
| "Show me all Jottas from this year" | This year’s Jottas only | "Show me all Jottas from this year" |
| "Show me all-time Jottas" | Everything | "Show me all Jottas" |
| "Search for \[keyword\]" | Keyword search | "Search for philosophy" |
| "Show me the run history for \[Jotta name\]" | Complete log for Jotta | "Show me the run history for Essays Jotta" |

### Tags

| Prompt | Description | Example |
| --- | --- | --- |
| "Create a tag called \[name\]" | New tag | "Create a tag called Philosophy" |
| "Create tag called \[name\] with colour \[colour\]" | Tag with custom colour | "Create a tag called Research with colour #F59E0B" |
| "Tag \[Jotta\] with \[tag\]" | Add tag to Jotta | "Tag Essays Jotta with Philosophy" |
| "Remove tag \[tag\] from \[Jotta\]" | Remove from Jotta | "Remove tag Philosophy from Essays Jotta" |
| "Show me all tags" | List all tags and colours | "Show me all tags" |
| "Show me all Jottas tagged \[tag\]" | Filter by tag | "Show me all Jottas tagged Research" |
| "Delete tag \[tag\]" | Remove tag completely | "Delete tag Philosophy" |
| "Rename tag \[old\] to \[new\]" | Rename tag | "Rename tag Philosophy to Deep Reads" |
| "Change colour of tag \[tag\] to \[colour\]" | Set tag colour | "Change colour of tag Research to #6366F1" |
| "Back up my tags now" | Force backup to Drive | "Back up my tags now" |

### Notifications & Errors

| Prompt | Description | Example |
| --- | --- | --- |
| "Set my notification email to \[email\]" | Set fallback/push/summary email | "Set my notification email to [gen@example.com](mailto:gen@example.com)" |
| "Set my error email to \[email\]" | Error reports email | "Set my error email to [errors@example.com](mailto:errors@example.com)" |
| "Set my bug report email to \[email\]" | Bug report email | "Set my bug report email to [bugs@example.com](mailto:bugs@example.com)" |
| "Turn on/off email notifications" | Toggle email delivery | "Turn on email notifications" |
| "Show me recent errors" | Last error log entries | "Show me recent errors" |
| "Show me all logs" | Display system log | "Show me all logs" |
| "Show me logs from \[date\] to \[date\]" | Date filter for logs | "Show me logs from 1st March to 14th March 2026" |
| "Back up my logs now" | Immediate backup to Drive | "Back up my logs now" |

### Settings & Configuration

| Prompt | Description | Example |
| --- | --- | --- |
| "Show me all settings"/"What can I configure?" | Full settings/options summary | "Show me all settings" |
| "Set my default Drive folder to \[folder\]" | Update Drive destination | "Set my default Drive folder to JottaAI/Essays" |
| "Set backup schedule to \[frequency\]" | Change backup frequency | "Set backup schedule to daily" |
| "Change scrape frequency for \[Jotta\] to \[frequency\]" | Change run schedule for a Jotta | "Change scrape frequency for Essays Jotta to twice a day" |
| "Show me my current notification settings" | See notification config | "Show me my current notification settings" |
| "Show me my backup settings" | See backup config | "Show me my backup settings" |

### System

| Prompt | Description | Example |
| --- | --- | --- |
| "Factory reset"/"Reset JottaAI" | Initiates reset, offers Drive backup and asks for confirmation | "Factory reset" |
| "Back up everything now" | Immediate full backup | "Back up everything now" |
| "Show me the prompt cheatsheet" / "Help" | Access cheatsheet page | "Help" |
| "What's the status of JottaAI?" | AI health summary | "What's the status of JottaAI?" |
| "Sign out" | Log out | "Sign out" |

---

## Functional Requirements

* **Authentication (P0):** Google OAuth 2.0 only.
* **AI Chatbox (P0):** Gemini 3.1 Pro-powered chatbox, fully natural language; no settings UI.
* **Jotta Creation via Chat (P0):** AI-guided onboarding; collects all automation config in chat.
* **Facebook Scraping Engine (P0):** Text-content scraping via Facebook Graph API (preferred) or Playwright/Puppeteer (fallback).
* **Google Drive Integration (P0):** User grants OAuth-limited folder write; AI delivers files directly.
* **Scheduling Engine (P0):** User-defined recurrence; retry logic for failures.
* **Jotta History & Status (P0):** All Jottas stored and queryable by prompt.
* **Context Window Management (P0):** AI chunks and batches large content; Drive writes are efficient.
* **Notification System (P0):** Browser & mobile push (Web Push API for web, mobile push in roadmap); optional email fallback. Errors to error email, bugs to bug report email. All events logged in-app and backed up to Drive.
* **Onboarding & Settings Summary (P0):** Onboarding flow presents all available options/settings. Summary recallable by prompt.
* **Prompt Cheatsheet Page (P0):** Navigation/keyboard shortcut to always-up-to-date, categorised cheatsheet.
* **Tagging System (P1):** User tags with custom or preset colours, stored in Neon DB. Colour palette strictly enforced; custom input in Hex/RGB/RGBA/HSL. deltaE (ΔE ≥ 15, CIEDE2000) exclusion for brand/status/system protection.
* **Auto Tag Backup (P1):** Tags/metadata backed up to Drive on preferred schedule.
* **Natural Language Search (P1):** Full-text search of Jotta history and tags.
* **Factory Reset (P1):** Explicit confirmation; full backup offer before wipe; all user data erased in Neon DB. Confirmation and log events.
* **Pricing/Paywall (P1):** £0.99/week, Stripe checkout (with 20% VAT shown). User’s own Google account covers API billing.

---

## User Experience

### First-Time User Experience

* User lands on Netlify deploy. Clean login page (Syne wordmark, dark mode, Gemini 3.1 Pro branding).
* Google OAuth sign-in.
* Main chatbox interface with welcome and suggested prompts.
* User types “I want to scrape \[Facebook page\]…”; AI walks them through Drive folder, Jotta name, schedule.
* AI summarizes all current options/settings for confirmation.
* Test scrape is run and confirmation presented.
* Jotta is activated and visible in chat with all details.
* User can instantly query, filter, or manage Jottas, see statuses (Active/Inactive/Archived).
* Chatbox interface includes tag creation and colour assignment.
* Browser and mobile push notifications (Web Push API) for all urgent events, email fallback (Resend).
* Factory reset available by prompt, always asking for confirmation and offering full backup first.
* Prompt cheatsheet is always one shortcut away, showing all prompt patterns, options, and settings.

### Core UI/UX Highlights

* **Typography:**

  * Wordmark: Syne
  * H1: Cormorant Garamond (48px, 600, 72px LH)
  * H2: Space Grotesk (32px, 600, 48px LH)
  * H3: Space Grotesk (24px, 600, 36px LH)
  * H4: Space Grotesk (20px, 500, 24px LH)
  * H5: Space Grotesk (18px, 500, 24px LH)
  * H6: Space Grotesk (16px, 500, 24px LH)
  * Body: Cormorant Garamond (16px, 400, 24px LH)
  * Small: Cormorant Garamond (13px, 600, 16px LH)
  * UI Labels: Space Grotesk (13px, 500, 16px LH)
  * Code: Space Mono (14px, 400, 24px LH)

* **Grid & Rhythm:**

  * Base font size 16px/1rem.
  * Base line height 1.5; vertical rhythm unit = 24px.
  * All spacing, margins, and padding are multiples of 24px, with 8px reserved as a half unit for dense elements.
  * Responsive: uses Tailwind’s native grid and breakpoints (sm/md/lg).

* **Colour Palette:**

  * Brand: Electric Indigo #6366F1 (shades #4F52D4, #3B3EB8, tints #8486F5, #A5A7F8), Electric Violet #8B5CF6 (shades #7040D9, #5729BD, tints #A87DF8, #C4A0FA)
  * Gradient: linear-gradient(135deg, #6366F1, #8B5CF6)
  * Background: #0F0F0F (shade #080808, tint #1A1A1A)
  * Surface: #1A1A1A (shade #111111, tint #252525)
  * Text: #F5F5F5 (shade #D4D4D4, tint #FFFFFF)
  * Status: Active #22C55E, Inactive #F59E0B, Archived #6B7280
  * Glows: Indigo (0 0 16px rgba(99,102,241,0.6)), Violet (0 0 20px rgba(139,92,246,0.7)), Active pulse (0 0 24px rgba(99,102,241,0.5), 0 0 48px rgba(139,92,246,0.3)).
  * Status badges: solid, no gradient/glow.

* **Tag Preset Palette:**

  | Name | Hex | RGB |
  | --- | --- | --- |
  | Ember | #F97316 | rgb(249,115,22) |
  | Rose | #F43F5E | rgb(244,63,94) |
  | Fuchsia | #D946EF | rgb(217,70,239) |
  | Lavender | #A78BFA | rgb(167,139,250) |
  | Sky | #38BDF8 | rgb(56,189,248) |
  | Teal | #2DD4BF | rgb(45,212,191) |
  | Lime | #A3E635 | rgb(163,230,53) |
  | Mint | #34D399 | rgb(52,211,153) |
  | Gold | #FBBF24 | rgb(251,191,36) |
  | Coral | #FB7185 | rgb(251,113,133) |
  | Steel | #94A3B8 | rgb(148,163,184) |
  | Chalk | #E2E8F0 | rgb(226,232,240) |
  | *Electric Indigo and Violet are reserved exclusively for the brand.* |  |  |

* **Tag Custom Colour:**

  * User may specify any Hex, RGB, RGBA, or HSL colour; the system enforces a strict exclusion using deltaE (CIEDE2000), disallowing any custom colour close to brand or system colours (ΔE < 15). Rejection is clear and accompanied by AI-suggested alternatives.

* **General:**

  * All interfaces are mobile-first and thoroughly responsive.
  * British defaults: British English spelling and grammar, 24-hour clock, dd/mm/yyyy/long dates ("Sunday, 1st of March, 2026"), London (GMT/BST), Sunday week start, £ GBP, 20% VAT shown via Stripe, and all AI/model output matches UK locale.

---

## Narrative

Gen, a detail-driven solo operator, lands on the JottaAI homepage. She signs in with Google, is greeted by a sleek dark interface, and types “I want to scrape \[her target Facebook page\] for new content every day.” The AI walks her through picking a Drive folder, picking a name, and choosing a schedule. It confirms everything, summarises all options, runs a test, and launches the automation. She returns later and queries her active Jottas with a prompt, seeing a live, colour-coded, filterable list. She tags her Jottas, organises by category, and never thinks about backup—it happens quietly. When an issue occurs, she’s notified instantly on both her phone and browser. Factory reset is available but always guarded by clear warnings and a backup offer.

---

## Success Metrics

| Metric | Target |
| --- | --- |
| Jotta Creation Completion | \>80% |
| Chatbox Task Success Rate | \>90% |
| Time-to-First-Jotta | <3 minutes |
| Free-to-Paid Conversion | \>8% |
| Weekly Active Usage | % with 1+ Jotta run/week |
| Scrape/Drive Write Success Rate | Scrape: >95%, Drive: >99% |
| API Error Rate | <1% |
| Gemini Token Usage | Tracked/session |

### **Tracking Plan**

* user_signed_in
* jotta_created
* jotta_activated
* jotta_archived
* jotta_searched
* scrape_run_success
* scrape_run_failed
* drive_write_success
* drive_write_failed
* tag_created
* backup_triggered
* notification_sent_push
* notification_sent_email
* error_logged
* bug_reported
* factory_reset_initiated
* factory_reset_confirmed
* cheatsheet_viewed
* settings_viewed_via_chat
* onboarding_completed
* tag_colour_rejected
* tag_colour_custom_set

---

## Legal & Compliance

JottaAI must be compliant with all applicable UK and international data protection and consumer law before launch. Compliance is not optional and must be built in from day one — not retrofitted after the fact.

### Applicable Legal Frameworks

**UK GDPR (UK General Data Protection Regulation)**  

The primary obligation. Applies because the product is operated from the UK and processes personal data (Google account information, email addresses, usage logs, system metadata). All data handling decisions must be made with UK GDPR in mind first.

**EU GDPR (General Data Protection Regulation)**  

Applies if any users are based in the EU. Even as a single-user MVP, the product must be built to EU GDPR standard from day one to avoid a costly retrofit at scale. In practice, UK GDPR and EU GDPR are substantially aligned — building to one satisfies most of the other.

**PECR (Privacy and Electronic Communications Regulations 2003)**  

Applies to cookies, browser push notifications, and any email marketing or transactional communications. Web Push notifications require freely given, specific, informed, and unambiguous consent before being sent. Consent must be withdrawable at any time.

**Consumer Rights Act 2015**  

Applies to the subscription pricing model (£0.99/week, billed monthly). Users have statutory rights regarding digital services, including the right to a remedy if the service is not as described.

**Digital Markets, Competition and Consumers Act 2024 (DMCC)**  

Applies to subscription auto-renewal. The DMCC imposes strict requirements on transparency of subscription terms, auto-renewal disclosure, and cancellation rights. Users must be clearly informed that billing is recurring, how to cancel, and what happens when they cancel. Stripe's billing infrastructure supports these requirements but the UI and communications must make them explicit.

### Lawful Basis for Processing

Under UK/EU GDPR, processing personal data requires a lawful basis. JottaAI's lawful bases are:

* **Contract performance** — processing Google account data and email addresses is necessary to provide the service the user has signed up for.
* **Legitimate interests** — processing usage logs and system metadata to maintain service quality, detect errors, and improve the product. A Legitimate Interests Assessment (LIA) should be documented before launch.
* **Consent** — for optional email notifications and Web Push notifications. Consent must be explicitly obtained, recorded, and withdrawable. Do not bundle notification consent into the general sign-up flow.

### Data Subject Rights

The following rights must be supported and documented in the Privacy Policy. JottaAI must have a clear process for handling each:

* **Right of access** — user can request a copy of all data held about them.
* **Right to rectification** — user can correct inaccurate data.
* **Right to erasure ("right to be forgotten")** — user can request deletion of all their data. The factory reset feature partially satisfies this for in-app data. A formal erasure process must also cover any data held in logs, backups, or third-party processors.
* **Right to restriction of processing** — user can request that processing is paused.
* **Right to data portability** — user can request their data in a machine-readable format.
* **Right to object** — user can object to processing based on legitimate interests.
* **Rights related to automated decision-making** — JottaAI uses AI to process user requests. Users must be informed of this and their rights in relation to it.

All data subject rights requests must be responded to within 30 days (UK GDPR requirement). For an MVP with a single user, this is straightforward — but the process must be documented.

### Data Minimisation

JottaAI already applies strong data minimisation by design:

* Scraped content is written directly to the user's own Google Drive — it is never stored server-side.
* Only lightweight metadata (Jotta configuration, run history, tags, logs) is stored in Neon DB.
* Google OAuth scopes are limited to the minimum necessary (specified Drive folder access only — not full Drive access).

This must be maintained as features are added. Any future feature that requires storing additional user data must be assessed for necessity and proportionality before implementation.

### Third-Party Data Processors

JottaAI relies on the following third-party processors. Each processes personal data on behalf of JottaAI and must be listed in the Privacy Policy:

* **Google (OAuth, Drive API, Gemini API)** — Google's data processing terms and DPA apply. Google is GDPR-compliant.
* **Neon** — stores user metadata. Confirm Neon's DPA and data residency region before launch. Prefer EU or UK data residency where available.
* **Netlify** — hosts the application. Review Netlify's DPA for GDPR compliance. Netlify is GDPR-compliant.
* **Stripe** — processes payment data. Stripe is PCI-DSS compliant and GDPR-compliant. Stripe's DPA must be executed before taking live payments.
* **Resend** — delivers transactional emails. Review Resend's DPA. Confirm data is not retained beyond delivery.
* **Facebook / Meta (Graph API)** — data is read from public pages only. No user data is sent to Meta. This must be stated clearly in the Privacy Policy.

### Required Legal Documents

The following must be in place before the app is accessible to any user beyond the developer:

1. **Privacy Policy** — must cover: what data is collected, why, how it is used, how long it is retained, who it is shared with (third-party processors), user rights under UK/EU GDPR, cookie usage, how to contact the data controller, and how to make a complaint to the ICO.
2. **Terms of Service** — must cover: description of the service, subscription terms (£0.99/week, billed monthly, auto-renewal), cancellation policy, refund policy (in line with Consumer Rights Act 2015), acceptable use, limitation of liability, governing law (England and Wales).
3. **Cookie Policy** — must cover: what cookies are used, why, and how users can manage or withdraw consent. A cookie consent banner is required on first visit (PECR).
4. **Data Processing Agreement (DPA)** — must be executed with Stripe before taking live payments. Review DPAs for all third-party processors listed above.

All legal documents must be reviewed by a qualified solicitor before launch. Do not rely solely on AI-generated legal text.

### Cookie & Consent Requirements (PECR)

* A cookie consent banner must be shown on first visit.
* Strictly necessary cookies (session, authentication) do not require consent.
* Any analytics, tracking, or non-essential cookies require explicit opt-in consent before being set.
* Web Push notification consent must be requested separately from sign-up. It must be clear what the user is consenting to and how to withdraw consent.
* Consent records must be stored (timestamp, what was consented to, version of the consent notice). Store in Neon DB.

### ICO Registration

As a data controller processing personal data in the UK, Bosrithek AI Systems Consulting is likely required to register with the **Information Commissioner's Office (ICO)**. Registration costs £40–£60 per year for small organisations. Confirm registration status before launch at ico.org.uk.

### Developer Implementation Notes — Compliance

* Implement a cookie consent banner on first visit using a lightweight, PECR-compliant library (e.g. `cookie-consent` or a custom implementation). Do not set any non-essential cookies before consent is given.
* Store push notification consent records in Neon DB with timestamp, user_id, consent version, and consent status. This is a legal requirement, not optional.
* The factory reset feature must be explicitly documented in the Privacy Policy as the mechanism for exercising the right to erasure for in-app data. The factory reset must also trigger deletion of the user's record from Neon DB, including consent records, after confirmation.
* Google OAuth scope must be restricted to the minimum necessary. Do not request full Drive access — request access to specific folders only. Document the exact scopes requested in the Privacy Policy.
* All data stored in Neon DB must have a defined retention period. Define retention periods for: Jotta metadata (user-defined or all-time), run logs (rolling 12 months recommended), error logs (rolling 90 days recommended), consent records (retain until account deletion).
* Neon DB data residency: confirm the region before launch. Prefer UK or EU regions to simplify GDPR compliance. Document the region in the Privacy Policy.
* Stripe Tax handles VAT calculation automatically. Ensure the checkout UI displays the VAT amount separately (e.g. "£3.58 + £0.71 VAT = £4.29/month") to comply with UK VAT display requirements.
* Include links to the Privacy Policy and Terms of Service in the app footer and at the point of sign-up. Users must be able to access both before creating an account.
* DMCC compliance: the subscription sign-up flow must clearly state that billing is recurring, the amount and frequency (£4.29/month), how to cancel, and what happens at cancellation (access until end of billing period). This must be shown before the user confirms payment — not buried in the Terms of Service.

## Technical Considerations

### APIs, Data Models & Dependencies

* **APIs:** Google OAuth, Gemini API (3.1 Pro), Google Drive API, Facebook Graph API (primary), Playwright/Puppeteer fallback (if Graph API blocked).
* **Data Models:** User, Jotta, JottaRun (schedule/log), Tag, JottaTag (relation), all with user_id for future multi-user support.
* **Frontend:** Google Antigravity (React-like), deployed via Netlify.
* **Backend/DB:** Neon (PostgreSQL, Prisma), free tier first.
* **Email:** Resend for transactional delivery (error, bug, notifications).
* **Payments:** Stripe, UK VAT auto-applied. Show all prices VAT-inclusive.
* **Push:** Web Push API for browser, mobile push in roadmap.
* **Localisation:** All timestamps in UTC, displayed in GMT/BST; strict British English everywhere.

### Data & Privacy

* Only metadata/tags in Neon DB—scraped content lives in user Google Drive.
* OAuth-limited Drive access; never read/write outside designated folder.
* All backups and logs to user Drive.

### Performance & Scalability

* Architecture scales to future multi-user needs; all tables user_id-ready.
* Designed for minimal infra cost (MVP).
* Mobile and 4G performance is a first-class constraint; performant code, modern image formats, no global JS bloat.

### Risk & Challenges

* **Facebook API approval**: Possible risk/roadblock—must be tested before full dev. Playwright/Puppeteer fallback acceptable for prototypes only.
* **Context window/token limits**: Must batch payloads, never push full histories to models.
* **API quota exhaustion**: Errors must be handled gracefully with clear user notifications.

---

## Design & Development Standards

* **Agile:** Weekly sprints, working demo each phase, accelerate or de-scope ruthlessly.
* **Version control:** Git; main, dev, feature/branches, PRs required.
* **Linter/Types:** Full TypeScript, strict lint rules, Husky pre-commit hooks for ESLint/Prettier.
* **Component model:** Modular and atomic (Antigravity/React-like).
* **Prompt Engineering:** Patterned, opinionated, all outputs structured/parsable by system, prompt versioned.
* **Portfolio Quality:** Repo must include clean code, architecture notes, technical README, and inline commentary where clarity aids future client handover.

### Typography & Grid

| Role | Font | Size(px/rem) | Weight | Line Height(px) |
| --- | --- | --- | --- | --- |
| Display/H1 | Cormorant Garamond | 48px/3rem | 600 | 72 |
| H2 | Space Grotesk | 32px/2rem | 600 | 48 |
| H3 | Space Grotesk | 24px/1.5rem | 600 | 36 |
| H4 | Space Grotesk | 20px/1.25rem | 500 | 24 |
| H5 | Space Grotesk | 18px/1.125rem | 500 | 24 |
| H6 | Space Grotesk | 16px/1rem | 500 | 24 |
| Body | Cormorant Garamond | 16px/1rem | 400 | 24 |
| Small | Cormorant Garamond | 13px/0.8125rem | 600 | 16 |
| UI Labels/Tags | Space Grotesk | 13px/0.8125rem | 500 | 16 |
| Code/Snippets | Space Mono | 14px/0.875rem | 400 | 24 |

* Base font size: 16px / 1rem
* Base line height: 1.5 (so 24px = 1 rhythm unit)
* All vertical spacing on multiples of 24px (except tight elements may use 8px half-unit, only in dense UI)
* Responsive: Uses Tailwind’s native grid and breakpoints, no custom grid.
* All styles are tokens in Tailwind config.

### Colour Palette

* Electric Indigo (`#6366F1`) and Electric Violet (`#8B5CF6`) are strictly reserved for brand use (CTAs, logos, active elements, and gradient).
* Preset Tag Palette of 12 colours (see UI/UX or table above) — validated to not conflict with brand/system status.
* Custom user tag colours entered as Hex, RGB, RGBA, or HSL. deltaE (CIEDE2000) exclusion system; no unapproved colour can be set (ΔE < 15 to any protected colour).
* All protected (brand/system/status) colours defined as tokens in Tailwind config and exclusion system checked at runtime.

---

## Developer Implementation Notes

### General Architecture

* Code must be portable: original prototype in Google AI Studio, frontend in Google Antigravity, deployment on Netlify.
* All DB tables include `user_id`, even though MVP is single-user.
* **Strict TypeScript** throughout; no `any`. ESLint and Prettier run via Husky pre-commit.
* Never commit API keys or secrets; use environment variables.

### Framework & Tooling

* **Framework:** Next.js (for SSR, code splitting, image optimisation, Netlify support).
* **Styling:** Tailwind CSS—use native grid, do not invent your own. Breakpoints: sm/md/lg/xl.
* **State:** React built-ins for MVP; escalate to Zustand only if required.
* **ORM:** Prisma + Neon (PostgreSQL). Schema changes via migrations.
* **Auth:** NextAuth.js, Google OAuth.
* **Email:** Use Resend, not SendGrid.
* **Payments:** Stripe, Stripe Tax for UK VAT.
* **Git:** Main, dev, feature/\* branch model, with PR reviews.

### Fonts

* Use `next/font` for all loads, with `display: swap`. Declare all weights/styles in Tailwind config tokens.
* If Cormorant Garamond is too thin at <16px on dark backgrounds, swap for Lora after visual testing.
* UI labels and Small are both 13px, but one is serif, one is sans — deliberate for readability and contrast.

### Vertical Rhythm & Spacing

* All spacing in multiples of 24px (1 rhythm unit). 8px used only for dense element padding/margins as “half-step.”
* Define spacing and typography as custom tokens in Tailwind config for future proofing.

### Colour System

* All tokens (brand, status, tags) defined in Tailwind config. No hardcoded hex in components.
* Brand indigo and violet **never** appear in tag palette.
* No gradients or glows on status badges—solid only.
* Glow animations must use: `transition: box-shadow 0.2s ease;`

### Colour Exclusion System (for Tag Colours)

* Use **CIEDE2000** algorithm for deltaE checks (`delta-e` npm package).
* Inputs (Hex, RGB, RGBA, HSL) are normalised to HSL.
* Any candidate tag colour within ΔE < 15 of a protected colour (brand gradient, statuses, system) is rejected outright.
* Rejection message: Name the conflict (e.g. “Active status colour”) and suggest a viable alternative swatch.
* If brand or system colours change in an update, **all** preset tag colours must be retested with the exclusion system.

### Performance

* Target Web Vitals: TTFB <200ms, FCP <1.2s, LCP <2.5s on 4G.
* All route-level JS must be code-split (Next.js default).
* Never globally import heavy modules unless required.
* Tailwind’s JIT (purge) must be configured to remove unused styles in prod.
* All images (where applicable) must use Next.js `Image` component, lazy-load, and modern formats.
* Every component must be mobile-first, tested on limited bandwidth screens.

### Prompt & Context Window Engineering

* Always version the system prompt.
* Use JSON-structured outputs when returning anything for system parsing (e.g., Jotta list, logs).
* Minimise context window waste—never supply unneeded or full histories.
* For Facebook scraping, process posts in **chunks**, never batch-load or ask Gemini to ingest entire page at once.
* Log token usage per session and review frequently.

### Facebook Scraping — Open Decision

* Recommend Facebook Graph API with Public Content Access for professional/portfolio defensibility (client-friendly).
* Fallback: Playwright/Puppeteer headless browser for rapid prototyping—never ship this to production without explicit business review.
* Before Phase 2: Create Meta dev app. Request pages access. Test that target page is accessible **before** implementation.

### Notifications

* Web Push (browser via Web Push API) is MVP; mobile push is for post-MVP roadmap.
* Email delivery via Resend exclusively.
* All logs, runs, errors, and bug reports must be timestamped in UTC but **displayed in GMT/BST**.
* Provide clear settings for notification preferences.

### Localisation

* Store all timestamps in UTC; display in GMT/BST.
* Use British English spellings in all UI, AI, notifications; set explicitly in the prompt.
* Display dates as dd/mm/yyyy or “Sunday, 1st of March, 2026”; 24-hour time, weekend starts Sunday, £GBP, 20% VAT included at checkout.

### Factory Reset

* “Factory reset” deletes all from Neon DB. Backup/export offered before any delete; **require two explicit confirmations** before proceeding.
* Log reset events before/after wipe.

### Portfolio Standards

* Codebase must be clean, with clear responsibilities for all components.
* Provide a technical README covering architecture, setup, and required environment variables.
* Treat all components and prompts as if they will be demoed live to clients.

---

## Milestones & Sequencing

**\~3–4 weeks** from start to MVP, solo or with one frontend contractor.

**Phase 1 — Foundation:** (Week 1)

* Google OAuth, chatbox, Gemini 3.1 Pro, Neon DB scaffolding

**Phase 2 — Core Automation:** (Week 2)

* Facebook scraping, Google Drive integration, scheduling logic

**Phase 3 — Organisation & History:** (Week 3)

* Jotta history, tagging, cheatsheet, backup

**Phase 4 — Optimisation & Launch:** (Week 4)

* Token optimisation, payment, go-live polish, Netlify deploy

*Each phase closes with a working demo—a blocker in one does not block the next.*

---

## Future Roadmap

* Text + image (v1.1), then video (v1.2) scraping/delivery
* AI-powered smart content selection/filtering
* Mobile push notifications (native app)
* NotebookLM, other AI/collaboration platform integrations
* Full multi-user/team support (user_id ready)
* Additional platforms (YouTube, Reddit, Medium, Substack, etc.)
* Webhook triggers, marketplace for automation templates
* Freemium/tiered pricing

---