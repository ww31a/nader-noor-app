# Noor & Nader Telehealth Platforms

A localized, multi-brand full-stack telehealth solution delivering personalized healthcare packages across Saudi Arabia. Built with performance, accessibility, and dynamic internationalization (i18n) at its core.

## 🚀 Stack & Technologies

* **Frontend Framework:** Next.js (App Router)
* **State Management & Data Fetching:** Redux Toolkit & React Query
* **Styling & UI:** Tailwind CSS, Radix UI (Shadui/ui), and Lucide React Icons
* **Internationalization:** Next-Intl with native RTL (Arabic) / LTR (English) layout shifting
* **Code Formatting:** Prettier with automatic format-on-save integration

---

## 🛠️ Project Structure Overview

```text
├── src/
│   ├── app/                 # Next.js App Router layout & routing definitions
│   ├── components/          # Reusable shared global UI layers (Buttons, Cards, Steppers)
│   ├── lib/
│   │   ├── i18n/            # Localization routing rules, middleware configs & `isRtl` logic
│   │   └── utils/           # Tailwind variant mergers via clsx & tailwind-merge (`cn`)
│   └── messages/            # Structured i18n localization dictionaries
│       ├── en/
│       │   └── landing.json # English landing configurations
│       └── ar/
│           └── landing.json # Arabic localized matching configurations
├── public/                  
│   └── images/              # Multi-tenant brand assets categorized under noor/ & nader/ folders