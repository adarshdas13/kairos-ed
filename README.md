# Kairos — Online Learning Platform

Kairos is a modern EdTech website designed to make online learning more engaging and accessible. It brings together course discovery, learning categories, and educational content in a clean, interactive interface.

The project explores how thoughtful UI design, responsive layouts, and subtle animations can create a more engaging digital learning experience.

## Preview

<img width="1469" height="871" alt="Screenshot 2026-12-30 at 11 50 06 AM" src="https://github.com/user-attachments/assets/1e822a4f-787e-4ada-b61b-595cd048109b" />


A visually engaging landing page featuring:

- A hero section introducing the learning platform
- Course categories for discovering learning opportunities
- Course cards showcasing educational content
- A dedicated section highlighting live learning
- Learner testimonials and a structured footer

## Features

**Course Discovery**

Browse educational content through categorized course sections and visually structured course cards.

**Interactive User Interface**

Smooth animations, interactive elements, and carefully designed layouts create a more dynamic browsing experience.

**Responsive Design**

A flexible interface designed to provide a consistent experience across desktop, tablet, and mobile screens.

**Reusable Components**

A modular React architecture that separates major sections of the interface into reusable components.

**Modern Visual Design**

A clean, contemporary aesthetic with a focus on typography, spacing, visual hierarchy, and intuitive navigation.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| JavaScript | Application logic and interactivity |
| Vite | Development and build tooling |
| Tailwind CSS | Responsive styling |
| Motion | Animations and transitions |
| Remix Icon | Interface icons |

## Project Architecture

The application follows a modular component-based structure, separating the main landing page into individual sections.

```text
src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── BrandBanner.jsx
│   ├── CourseCategories.jsx
│   ├── Courses.jsx
│   ├── WhyLearnLive.jsx
│   ├── Testimonials.jsx
│   └── Footer.jsx
├── data/
│   └── data.js
├── motion/
│   └── animation.js
├── App.jsx
├── main.jsx
└── index.css
```

## Design & Development

Kairos was developed with an emphasis on frontend architecture and user experience.

The project demonstrates:

- Building reusable and maintainable React components
- Structuring a multi-section landing page
- Creating responsive layouts with Tailwind CSS
- Integrating animations into a web interface
- Organizing application data and animation logic separately

## Project Scope

Kairos is currently a frontend-focused educational platform concept. It showcases the interface and user experience of an online learning website, with an emphasis on course presentation, visual design, and interactive elements.

## Future Enhancements

- User authentication and personalized learner profiles
- Course enrollment and progress tracking
- Backend integration for dynamic course content
- Search and advanced course filtering
- Interactive course details and learning dashboards
