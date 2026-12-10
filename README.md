# Ajay Kumar — Freelance Full Stack Developer Portfolio

Personal portfolio website for **Ajay Kumar**, showcasing web development services, selected projects, technical skills, working process, client feedback, and contact details.

The site is built with React and TypeScript, styled with Tailwind CSS, and includes a responsive layout with a saved dark/light theme preference.

## Features

- Responsive layout for desktop, tablet, and mobile screens
- Dark and light themes, with the selected theme saved in the browser
- Hero, About, Services, Portfolio, Process, Testimonials, and Contact sections
- Project category filters and expandable project details
- Animated technology marquee and interface transitions
- Contact form with field validation and EmailJS delivery
- Direct email, phone, WhatsApp, GitHub, and Instagram links

## Tech Stack

- **Framework:** React 19, TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS 4
- **Animation:** Motion
- **Icons:** Lucide React
- **Contact form:** EmailJS Browser SDK

## Project Structure

```text
.
├── public/
│   └── favicon.png
├── src/
│   ├── assets/
│   │   └── images/             # Portfolio project images
│   ├── components/             # Page sections and reusable UI
│   ├── context/                # Theme context
│   ├── data/                   # Profile, services, projects, testimonials
│   ├── hooks/                  # Shared React hooks
│   ├── utils/                  # Portfolio helpers and tests
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## EmailJS Setup

The contact form uses EmailJS. Add the following values to a `.env` file in the project root:

```env
VITE_EMAILJS_SERVICE_ID="your_service_id"
VITE_EMAILJS_TEMPLATE_ID="your_template_id"
VITE_EMAILJS_PUBLIC_KEY="your_public_key"
```

To configure EmailJS:

1. Create an account at [EmailJS](https://www.emailjs.com/) and connect an email service.
2. Create an email template and include these variables:
   - `{{from_name}}` — sender's name
   - `{{from_email}}` — sender's email address
   - `{{reply_to}}` — reply-to email address
   - `{{service}}` — selected service
   - `{{message}}` — inquiry message
   - `{{to_email}}` — portfolio contact email (`akswami9521@gmail.com`)
3. Copy `.env.example` to `.env` and add the Service ID, Template ID, and Public Key.
4. Restart the development server after changing the environment variables.

The `.env` file contains local configuration and should not be committed. The contact form also displays Ajay's email address when EmailJS has not been configured.

## Update Portfolio Content

Most portfolio content is maintained in the data files:

- `src/data/portfolio.ts` — profile details, contact links, navigation, and technology list
- `src/data/services.ts` — services shown on the website
- `src/data/projects.ts` — project names, descriptions, categories, technology tags, and image paths
- `src/data/testimonials.ts` — testimonial entries
- `src/assets/images/` — images used by the project cards

Update the corresponding data file to change the website content. Add project images to `src/assets/images/` and reference them from `src/data/projects.ts`.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server on port 3000 |
| `npm run lint` | Run the TypeScript check |
| `npm run test` | Run the portfolio utility tests |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run clean` | Remove the `dist/` directory |

## Contact

**Ajay Kumar** — Freelance Full Stack Developer  
Email: [akswami9521@gmail.com](mailto:akswami9521@gmail.com)  
GitHub: [github.com/ajay-kumar78](https://github.com/ajay-kumar78)  
Instagram: [@lurevo.tech](https://instagram.com/lurevo.tech)
