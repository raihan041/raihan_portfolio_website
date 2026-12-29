# Build a Premium Personal Portfolio Website

## 1. Objective

Design and implement a modern, innovative, production-ready personal portfolio website for **Soud Al Raihan**, a Senior Full-Stack Software Engineer and Technical Lead with 10+ years of professional experience.

The portfolio should impress technical recruiters, hiring managers, engineering leaders, and potential international clients.

This must not look like a generic junior developer portfolio or a traditional online resume. It should communicate senior-level engineering expertise, software architecture knowledge, technical leadership, problem-solving capabilities, and experience delivering complex enterprise applications.

The website will be deployed on Vercel.

## 2. Technology Stack

Use the following technologies:

- Next.js with App Router
- React
- TypeScript with strict type checking
- Tailwind CSS
- shadcn/ui where appropriate
- Motion for animations
- Lucide React for icons
- React Flow for interactive architecture diagrams
- next-themes for theme management
- MDX or structured TypeScript content files
- Next.js Image for image optimization
- ESLint and Prettier
- Vercel Analytics

Use stable, compatible versions of all dependencies.

Do not introduce an unnecessary backend, database, authentication system, or external paid service.

## 3. Design Philosophy

Create a premium, sophisticated visual experience inspired by modern technology company websites and high-quality engineering portfolios.

Design principles:

- Clean and professional
- Modern editorial typography
- Strong visual hierarchy
- Generous whitespace
- Bento-grid layouts
- Subtle gradients
- Elegant micro-interactions
- Consistent spacing
- High-quality project presentations
- Minimal but meaningful animations
- Professional rather than flashy

Use Geist or Inter as the primary font.

Suggested dark theme colors:

- Primary background: #0B1120
- Secondary background: #1E293B
- Primary accent: #3B82F6
- Secondary accent: #14B8A6
- Primary text: #F8FAFC

Create a complementary light theme with proper contrast and visual consistency.

Avoid:

- Excessive neon effects
- Generic developer illustrations
- Overused typing animations
- Arbitrary skill percentage bars
- Excessive glassmorphism
- Distracting background animations
- Heavy 3D effects
- Fake experience statistics
- Unnecessary decorative text

Make the design visually distinctive rather than using an unmodified component library template.

## 4. Responsive Design Requirements

The entire website must be fully responsive and mobile-first.

Support:

- Small mobile screens starting from 320px
- Standard mobile devices
- Tablets in portrait and landscape
- Laptops
- Desktop monitors
- Ultra-wide monitors

Requirements:

- Responsive navigation with mobile menu
- Fluid typography using CSS clamp where appropriate
- Responsive project grids
- Responsive timeline layouts
- Optimized screenshot galleries
- Touch-friendly interactive elements
- No unintended horizontal scrolling
- Proper image aspect ratios
- Readable content at every screen size
- Responsive architecture diagrams
- Accessible dialogs and fullscreen image previews

Do not simply shrink the desktop design. Adapt the composition and navigation for smaller screens.

## 5. Dark and Light Mode

Implement three theme options:

- Light mode
- Dark mode
- System preference

Requirements:

- Theme switcher in the navigation bar
- Persist theme preference across sessions
- Prevent theme flashing during initial page load
- Apply themes consistently throughout all pages
- Adapt charts, diagrams, cards, code blocks, navigation, and image containers
- Ensure appropriate color contrast in both themes

Use dark mode as the fallback when no system or saved preference is available.

## 6. Professional Profile

Use the following initial professional information and the attached resume as the source of truth.

Name: Soud Al Raihan

Professional title: Senior Software Engineer & Technical Lead

Location: Dhaka, Bangladesh

Email: soudalraihan@gmail.com

LinkedIn: https://www.linkedin.com/in/anik023

Education: B.Sc. in Computer Science and Engineering, Bangladesh University of Engineering and Technology (BUET), 2015.

Experience: 10+ years.

Professional positioning:

An experienced full-stack software engineer and technical leader specializing in enterprise software development, scalable backend systems, software architecture, cloud infrastructure, complex business workflows, and end-to-end product development.

Core technologies include C#, .NET, ASP.NET Core, React, Next.js, JavaScript, TypeScript, PostgreSQL, Oracle, SQL Server, Redis, Azure, Docker, REST APIs, OAuth 2.0, CI/CD, and related technologies.

Do not invent professional achievements, certifications, employment dates, project statistics, performance improvements, or business outcomes.

Keep all personal and professional information in centralized, editable content files.

## 7. Pages and Routes

Implement the following routes:

- `/` — Homepage
- `/about` — Professional background
- `/experience` — Career history
- `/projects` — All projects
- `/projects/[slug]` — Detailed project case study
- `/expertise` — Technical expertise and engineering capabilities
- `/architecture` — Selected system architecture designs
- `/certifications` — Professional certifications
- `/articles` — Technical articles
- `/articles/[slug]` — Individual article
- `/research` — Research and publications
- `/recruiter` — Quick recruiter overview
- `/contact` — Contact information

Include custom 404 and error pages.

## 8. Homepage

Design a strong homepage with the following sections.

### Hero Section

Display:

- Professional profile photograph
- Full name
- Professional title
- Short professional summary
- Location
- Primary action: Explore My Work
- Secondary action: Download Resume
- LinkedIn and GitHub links when available

Suggested headline:

“I design and build scalable software systems that solve complex business problems.”

Provide a replaceable profile image placeholder. The layout must remain polished before the actual profile photograph is added.

### Professional Highlights

Display meaningful highlights based on verified information:

- 10+ years of professional experience
- BUET computer science education
- Enterprise application development
- International project experience
- Full-stack engineering
- Technical leadership

Do not fabricate numerical project counts or customer statistics.

### Featured Projects

Display selected projects in an elegant responsive bento-grid layout.

Each project card should support:

- Cover image
- Project name
- Short summary
- Organization
- Personal role
- Project category
- Technology tags
- Featured status
- View Case Study action

### Additional Homepage Sections

- Engineering capabilities
- Selected system architecture
- Career journey preview
- Technical leadership
- Latest articles
- Professional certifications
- Contact call to action

Keep the homepage engaging without making it unnecessarily long.

## 9. Project Portfolio

This is the most important part of the website.

Create a scalable, data-driven project management structure. I will add and update projects, summaries, screenshots, personal contributions, challenges, outcomes, and architecture details later.

Do not require changes to UI components when adding a new project.

### Projects Listing Page

Include:

- Featured projects
- All projects
- Project search
- Category filtering
- Technology filtering
- Responsive project cards
- Clear empty states
- URL-based filters where appropriate

Suggested categories:

- Enterprise Software
- Government and FinTech
- Booking and Reservation
- SaaS
- E-commerce and Payments
- Mobile Applications
- Cloud Infrastructure
- Personal Projects
- AI and Research

### Initial Project Entries

Create editable starter entries based on the attached resume.

1. Photography Management Platform
2. POS and Booking Management System
3. Funlab Booking Platform
4. iBAS++ — Integrated Budget and Accounting System
5. Automated Challan System (ACS)
6. Government Payroll Management
7. Government Provident Fund and Pension Workflows
8. Government House Loan Services
9. Designer Collaboration Platform
10. Third-party Payment Gateway Integration
11. Clinical Trial Management-related Applications
12. Strata Management System

Treat these project names as editable initial content. Do not invent project specifications or imply sole ownership of team-delivered projects.

### Individual Project Case Study Page

Each project must have a dedicated page that supports the following sections:

1. Project title and hero image
2. Project summary
3. Organization or client
4. Industry and project category
5. Project duration
6. My role
7. Business problem
8. Project objectives
9. Project scope
10. Key features
11. My contributions
12. Technical responsibilities
13. Technical leadership responsibilities
14. Technologies and tools
15. System architecture
16. Engineering challenges
17. Solutions and engineering decisions
18. Security considerations
19. Performance and scalability considerations
20. Results and outcomes
21. Project screenshots
22. Lessons learned
23. Related projects
24. Previous and next project navigation

All sections must be optional except the basic project identity and summary.

Automatically hide empty sections rather than showing empty headings or unfinished-looking placeholder content on the public website.

### Project Data Model

Create a strongly typed TypeScript model similar to:

```typescript
interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  overview?: string;
  organization?: string;
  industry?: string;
  category: string[];
  role?: string;
  startDate?: string;
  endDate?: string;
  featured: boolean;
  status?: "completed" | "ongoing" | "archived";
  visibility: "public" | "draft";
  coverImage?: string;
  technologies: string[];

  businessProblem?: string;
  objectives?: string[];
  scope?: string;
  features?: string[];
  contributions?: string[];
  responsibilities?: string[];
  leadership?: string[];

  challenges?: {
    problem: string;
    solution: string;
  }[];

  architecture?: {
    description?: string;
    diagram?: ArchitectureDiagram;
  };

  securityConsiderations?: string[];
  scalabilityConsiderations?: string[];

  outcomes?: {
    description: string;
    metric?: string;
  }[];

  screenshots?: {
    src: string;
    alt: string;
    caption?: string;
  }[];

  lessonsLearned?: string[];
  relatedProjects?: string[];

  links?: {
    label: string;
    url: string;
  }[];

  confidential?: boolean;
}
```

Improve this model where necessary while maintaining simplicity and extensibility.

## 10. Project Screenshots and Image Gallery

I will provide actual project screenshots later.

Prepare the website so images can be added by copying files into:

```text
public/images/projects/[project-slug]/
```

Support:

- Project cover images
- Multiple screenshots per project
- Desktop application screenshots
- Mobile application screenshots
- Dashboard images
- Architecture diagrams
- Screenshot captions
- Responsive image grid
- Image carousel
- Fullscreen lightbox
- Previous and next image navigation
- Keyboard navigation
- Touch gestures
- Lazy loading
- Next.js image optimization

Use tasteful, neutral placeholders when project screenshots are unavailable.

Never use an unrelated image and present it as an actual project screenshot.

## 11. Professional Experience

Create a visually engaging career timeline.

Use verified information from the attached resume for:

- Devizur
- Byte71 Solutions / Funlab
- SPFMS / iBAS++ Programme
- Designed Org
- Relisource Technology
- Astha IT Research & Consultancy

Each experience entry should support:

- Company
- Company logo
- Job title
- Start and end dates
- Location
- Employment type
- Professional summary
- Responsibilities
- Contributions
- Technologies
- Associated projects

Use centralized experience data and calculate durations only from verified dates.

Do not assume that a previous job is current when employment status has not been confirmed.

## 12. Technical Expertise

Avoid displaying skills using arbitrary percentage-based progress bars.

Organize expertise into meaningful categories:

- Backend Engineering
- Frontend Engineering
- Database Engineering
- Software Architecture
- Cloud and DevOps
- Application Security
- Performance and Scalability
- Technical Leadership
- AI-assisted Software Engineering
- Testing and Engineering Practices

Display each category using professional cards containing relevant technologies, capabilities, experience descriptions, and links to related projects.

## 13. System Architecture Showcase

Create an architecture-focused section demonstrating my ability to design complex software systems.

Use React Flow to implement interactive, reusable architecture diagrams.

Example diagrams:

- Photography Management Platform
- POS and Booking System
- Multi-tenant SaaS Architecture
- Cloud Deployment Architecture
- Authentication and Authorization Architecture
- Secure Media Upload and Processing Pipeline

Architecture diagram requirements:

- Clickable nodes
- Node descriptions
- Clear connections
- Zoom and pan
- Fit-to-view control
- Responsive layout
- Dark and light theme support
- Mobile-friendly viewing
- Accessible descriptions
- Optional fullscreen mode

Distinguish actual project architectures from illustrative or proposed architecture designs.

Never expose confidential infrastructure details, real credentials, connection strings, tokens, internal network addresses, or private company information.

## 14. Technical Leadership Section

Create a dedicated section highlighting:

- Software architecture and design
- Technical decision-making
- Code reviews
- Mentoring developers
- Engineering standards
- Cross-functional collaboration
- Project planning
- System reliability
- CI/CD practices
- AI-assisted development workflows

Use evidence and project examples rather than generic leadership claims.

## 15. Research and Articles

Prepare a technical publishing system using MDX or a structured content approach.

Article features:

- Markdown or MDX content
- Syntax-highlighted code blocks
- Table of contents
- Reading time
- Tags
- Author information
- Publication date
- Related articles
- SEO metadata
- Optional architecture diagrams

Research entries should support:

- Research title
- Abstract
- Research area
- Publication status
- Authors and collaborators
- Publication date
- DOI
- Paper URL
- Repository URL
- Dataset URL
- PDF attachment

Include my academic research area from BUET relating to iris recognition using Hamming Distance and Support Vector Machines only as supported by the resume.

Do not invent published papers.

Allow unpublished article and research entries to remain in draft status.

## 16. Certifications

Create an expandable certifications section.

Support:

- Certification name
- Issuing organization
- Award date
- Expiration date
- Credential ID
- Verification link
- Badge image
- Status

Support the following statuses:

- Earned
- In progress
- Planned

Distinguish earned certifications clearly from planned certifications.

Do not display unearned Azure certifications as completed.

## 17. Recruiter Mode

Create a dedicated `/recruiter` page specifically for recruiters and hiring managers.

The page should provide a quick, comprehensive professional overview readable within approximately 60 seconds.

Include:

- Professional summary
- Experience
- Current location
- Core technical competencies
- Selected projects
- Career history
- Education
- Earned certifications
- Resume download
- Contact details
- LinkedIn and GitHub links when available

Make this page printer-friendly and visually clean.

Provide a link to Recruiter Mode in the primary navigation or homepage.

## 18. Command Palette

Implement an accessible command palette activated by:

- Ctrl + K on Windows
- Command + K on macOS

Allow users to search and navigate:

- Pages
- Projects
- Technologies
- Articles
- Experience

Include keyboard navigation and mobile-friendly search access.

## 19. Contact Section

Include:

- Professional email
- LinkedIn
- GitHub if provided
- Location
- Resume download
- Copy email functionality

Do not create a non-functional contact form.

If a contact form requires an external service, keep it disabled or optional until that service is configured.

Do not publish unnecessary personal details such as home address or personal identification information.

## 20. Centralized Content Management

All portfolio content must be easy to add, edit, or remove.

Use a structure similar to:

```text
src/
  app/
  components/
    layout/
    navigation/
    sections/
    projects/
    architecture/
    experience/
    ui/
  content/
    profile.ts
    experience.ts
    expertise.ts
    certifications.ts
    navigation.ts
    projects/
    articles/
    research/
  lib/
  types/
public/
  images/
    profile/
    projects/
    companies/
    certifications/
  resume/
```

Use one independent content file per major project.

Create reusable configuration options for:

- Personal information
- Social links
- Featured projects
- Theme
- Navigation
- Enabled or disabled sections
- Resume path
- Contact details
- SEO defaults

Allow draft content to be excluded from public pages, navigation, search results, and sitemap.

Do not hardcode portfolio content inside presentation components.

## 21. SEO and Performance

Implement comprehensive SEO:

- Next.js metadata
- Unique page titles and descriptions
- Open Graph metadata
- Social sharing images
- Sitemap
- robots.txt
- Canonical URLs
- Semantic HTML
- Person structured data
- Breadcrumb structured data where applicable

Optimize the website for excellent Lighthouse and Core Web Vitals results.

Use:

- Server Components by default
- Client Components only when interactivity is required
- Static generation where suitable
- Optimized images
- Font optimization
- Dynamic imports for heavy interactive modules
- Minimal JavaScript
- Lazy loading
- Reduced-motion support

Target Lighthouse scores of 95 or higher where reasonably achievable, but report measured results rather than inventing scores.

## 22. Accessibility

Follow WCAG accessibility principles.

Include:

- Keyboard-accessible navigation
- Visible focus indicators
- Accessible theme switcher
- Accessible dialogs
- Proper headings
- Appropriate ARIA labels
- Meaningful alternative text
- Adequate contrast
- Reduced-motion support
- Skip-to-content link

## 23. Implementation Quality

Follow professional software engineering practices.

Requirements:

- Strongly typed interfaces
- Modular architecture
- Reusable components
- Clear separation of content and presentation
- Consistent naming conventions
- Minimal dependency usage
- No unnecessary abstractions
- No hardcoded secrets
- No broken links
- No dead navigation
- No non-functional buttons
- No fabricated professional information
- Appropriate loading, empty, and error states

Generate an `.env.example` only if environment variables are actually needed.

## 24. Documentation

Create a comprehensive README explaining:

1. Project overview
2. Technology stack
3. Installation
4. Local development
5. Production build
6. Vercel deployment
7. How to update profile information
8. How to replace the profile photograph
9. How to add a new project
10. How to add project summaries and personal contributions
11. How to upload screenshots
12. How to add architecture diagrams
13. How to update employment history
14. How to add certifications
15. How to publish articles and research
16. How to update the resume
17. How to customize theme colors
18. How to configure a custom domain
19. How to hide or publish draft content

Also create a `CONTENT_GUIDE.md` with practical examples of adding and editing portfolio content.

## 25. Testing and Verification

Before completing the implementation:

- Install all required dependencies.
- Run the development server.
- Run TypeScript type checking.
- Run linting.
- Run the production build.
- Test all public routes.
- Test dark, light, and system themes.
- Test mobile navigation.
- Test screenshot galleries.
- Test command palette.
- Test project filtering.
- Test architecture diagrams.
- Test resume download behavior.
- Verify keyboard accessibility.
- Inspect layouts at 320px, 375px, 768px, 1024px, 1440px, and 1920px.
- Fix all unintended overlaps, clipping, and horizontal scrolling.
- Verify browser console errors.
- Check that draft entries are not published.

Use browser-based testing and screenshots where tooling is available.

Do not claim a test passed unless it was actually executed successfully.

## 26. Implementation Process

Follow these phases:

Phase 1: Analyze the requirements and attached resume. Create an implementation plan and identify the component and content architecture.

Phase 2: Initialize the Next.js project and implement the global design system, responsive layout, navigation, and themes.

Phase 3: Implement the homepage and professional profile sections.

Phase 4: Implement the project listing, project case studies, screenshot galleries, and content model.

Phase 5: Implement career history, expertise, interactive architecture diagrams, and recruiter mode.

Phase 6: Implement articles, research, certifications, contact, SEO, and accessibility enhancements.

Phase 7: Test, review, optimize, and document the complete project.

If useful, use specialized subagents for frontend design, architecture review, content modeling, accessibility, and testing.

Do not stop after producing the implementation plan. Proceed to implement the complete application.

Make reasonable design decisions independently rather than repeatedly asking for confirmation on minor details.

## 27. Final Deliverables

Deliver:

- Complete working Next.js source code
- Fully responsive website
- Dark, light, and system themes
- Editable resume-based content
- Reusable project case study templates
- Replaceable photo and screenshot placeholders
- Interactive architecture diagrams
- Recruiter mode
- SEO and accessibility configuration
- README
- CONTENT_GUIDE.md
- Tested production build
- Vercel-ready deployment configuration

At completion, summarize:

- Implemented features
- Project structure
- How to run the application
- How to deploy it on Vercel
- How to update personal information and project content
- Actual test and build results
- Missing information or limitations that require my attention

The final result should be a visually outstanding, professionally credible portfolio that demonstrates the capabilities of an experienced Senior Software Engineer, Technical Lead, and prospective Software Architect.