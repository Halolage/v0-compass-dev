# AI Development Rules for COMPASS Application

This document outlines the core technologies and best practices for developing the COMPASS application.

## Tech Stack Overview

*   **Frontend Framework:** React
*   **Language:** TypeScript
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS
*   **UI Component Library:** shadcn/ui (built on Radix UI)
*   **Routing:** React Router
*   **Icons:** Lucide React
*   **Charting Libraries:** Plotly.js and Recharts
*   **Animation Library:** Framer Motion

## Library Usage Guidelines

To maintain consistency and efficiency, please adhere to the following guidelines when using libraries:

*   **React & TypeScript:** Use React for building UI components and TypeScript for all application logic to ensure type safety and better maintainability.
*   **React Router:** All client-side routing should be managed using React Router. Keep the main route definitions within `src/App.tsx`.
*   **Tailwind CSS:** All styling should be implemented using Tailwind CSS utility classes. Prioritize responsive design.
*   **shadcn/ui:** Utilize components from `shadcn/ui` for common UI elements. **Do not modify the files within `src/components/ui/`**. If a component needs customization beyond its props, create a new component that wraps or extends the `shadcn/ui` component.
*   **Lucide React:** Use `lucide-react` for all icons throughout the application.
*   **Plotly.js:** This library is preferred for complex, interactive, and highly customizable charts, especially for time-series data, heatmaps, and stacked bar charts, as seen in the Analytics and CJB Monitoring pages.
*   **Recharts:** This library is suitable for simpler, responsive charts like basic line charts and bar charts, particularly when quick integration and a clean aesthetic are desired, as demonstrated in the Condition Monitoring page.
*   **Framer Motion:** Use Framer Motion for declarative and smooth animations.
*   **File Structure:** New components should always be created in their own dedicated files within `src/components/`. Pages should reside in `src/pages/`.