# Senior AI Companion App

> A calm, voice-first digital companion for older adults — managing health, daily check-ins, and technology with simplicity and dignity.

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white&labelColor=20232a)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-EF0091?logo=framer&logoColor=white)](https://www.framer.com/motion/)

---

## Overview

The **Senior AI Companion App** is a front-end prototype for an AI-powered tablet application aimed at older adults who find modern technology intimidating. Instead of forcing users to learn complex interfaces, the app meets them where they are — acting as a patient digital companion that speaks plain language, responds to voice, and guides users step by step through daily health routines and technology tasks.

The app covers the full daily-support workflow in one place:
- Talk to an AI assistant by voice or text for health questions and tech help
- Log daily mood and wellbeing through a simple, guided check-in
- Track medications, appointments, and medical history in one place
- Manage profile, accessibility preferences, and caregiver contacts

---

## Screenshots

**AI Assistant**

| Default | After Voice Prompt |
|---|---|
| ![AI Assistant](docs/screenshots/assistant-tab.png) | ![AI Assistant After Prompt](docs/screenshots/assistant-tab-after-prompt.png) |

**Daily Check-In**

| Default | Feeling Good | Feeling Bad |
|---|---|---|
| ![Check-In](docs/screenshots/checkin-tab.png) | ![Feeling Good](docs/screenshots/checkin-tab-feeling-good.png) | ![Feeling Bad](docs/screenshots/checkin-tab-feeling-bad.png) |

**Healthcare**

| Top | Scrolled |
|---|---|
| ![Healthcare](docs/screenshots/health-tab-pt1.png) | ![Healthcare Scrolled](docs/screenshots/health-tab-pt2.png) |

**Account**

| Top | Scrolled |
|---|---|
| ![Account](docs/screenshots/account-tab-pt1.png) | ![Account Scrolled](docs/screenshots/account-tab-pt2.png) |

---

## Target Users

- **Older adults** who find modern technology intimidating or difficult to navigate
- **Seniors managing health routines** such as medications, appointments, and care reminders
- **Users with limited digital confidence** who benefit from guided, step-by-step interactions
- **Family members and caregivers** looking for a safer, simpler digital experience for their loved ones

---

## Features

### AI Assistant
The default landing screen. The AI handles everyday tech questions, answers basic health-related queries, and kicks off daily check-ins. All interactions are conversational — voice-first, no jargon, no dense menus. Includes a read-back confirmation step after voice input so users can verify what was heard before anything is logged.

### Daily Check-In
A guided daily flow where users log how they're feeling, note any symptoms, and confirm upcoming medications. The AI responds with a personalized message and notifies the linked caregiver. Over time, check-in history surfaces wellbeing trends.

### Healthcare
A centralized hub for health data including upcoming and past appointments, medication schedules and reminders, doctor information and visit summaries, and stored medical history the AI can reference mid-conversation.

### Account & Settings
Profile management, accessibility preferences (text size, notifications), trusted caregiver contacts, and a log of past AI-assisted tasks.

### Physical Clicker Device *(Concept)*
A minimal handheld device with a single button that lets users talk to the AI without needing to open an app, type, or navigate a screen. Conversations sync across phone and computer.

### On-Screen AI Assistance *(Concept)*
A screen overlay mode where the AI can see what the user is looking at and provide real-time, contextual guidance — particularly useful when users get stuck on websites, forms, or unfamiliar apps.

---

## Design Principles

- **Large touch targets and readable text** to reduce physical barriers
- **Minimal clutter** with a clear, consistent page structure
- **Calm, reassuring visual design** that avoids overwhelming the user
- **Simple language** with no unnecessary jargon
- **Voice-first interaction** as the primary input method
- **Step-by-step guidance** rather than complex menu navigation
- **Accessibility-first** across all features and screens

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | [React 18](https://reactjs.org/) + [TypeScript](https://www.typescriptlang.org/) |
| Build tool | [Vite](https://vitejs.dev/) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v3 with a custom design token config |
| Animation | [Framer Motion](https://www.framer.com/motion/) |
| Icons | [Lucide React](https://lucide.dev/) |
| Fonts | [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts |

The prototype renders inside an iPad Pro 11" device frame in the browser to simulate a realistic tablet experience. The frame scales responsively to fit any viewport size.

---

## App Structure

```
Home / AI Assistant
├── Daily Check-In
│   ├── Check-in responses
│   ├── Medication & health logs
│   ├── AI-generated recommendations
│   └── Wellbeing trends
├── Healthcare
│   ├── Upcoming & past appointments
│   ├── Medication instructions & reminders
│   ├── Doctor information & visit summaries
│   └── Stored medical history
└── Account
    ├── User profile & preferences
    ├── Settings (notifications, accessibility)
    ├── Caregiver access & permissions
    └── History of past AI-assisted tasks
```

The four main sections are accessible from a persistent bottom navigation bar, with the AI Assistant as the default landing page.

---

## Project Structure

```
src/
├── components/     # Page-level screens (AIAssistant, DailyCheckIn, Healthcare, Account)
├── App.tsx         # Root component with iPad frame and page routing
├── index.tsx       # Entry point
└── index.css       # Global styles and Tailwind imports
docs/
└── screenshots/    # UI screenshots used in this README
```

---

## Getting Started

```bash
npm install
npm run dev
```

The app runs locally at `http://localhost:5173` by default.

> This is a front-end prototype with mock data — no backend or API keys required.

---

## Background

This app was designed as part of coursework at **Boston University (CDS DS280, Spring 2025)**. The project involved concept development, site mapping, wireframing, storyboarding, and iterative design with a focus on accessibility and user-centered design principles.

The prototype was built using a combination of [Magic Patterns](https://www.magicpatterns.com/) (AI UI design and scaffolding) and [Cursor](https://www.cursor.com/) (AI-powered IDE for refinement and custom feature work).

---

## Vision

> To create an AI-powered companion that helps older adults navigate health, communication, and everyday digital life with confidence, simplicity, and dignity.

---

## Author

**Dominic Laiosa**  
Boston University — Computing & Data Sciences
