/* ==========================================================================
   Kefpreneur — Case Studies Consulting Dossier Data
   All 8 Independent Demonstration Projects structured as mini engagements
   ========================================================================== */

window.KEF_CASE_STUDIES = [
  {
    id: 'automated-lead-management',
    number: '01',
    title: 'Automated Lead Management System',
    category: 'Business Automation',
    categorySlug: 'business-automation',
    projectType: 'Independent Project (Demonstration Engagement)',
    duration: '4 working days',
    tools: ['Google Forms', 'Make', 'Airtable', 'Gmail'],
    videoUrl: 'https://www.youtube.com/@kefpreneur',
    shortProblem:
      'A business receives customer enquiries through multiple channels but struggles to organise leads, notify its sales team, and follow up consistently.',
    shortSolution:
      'An automated lead capture, CRM routing, instant notification, and follow-up reminder workflow using Google Forms, Make, Airtable, and Gmail.',
    challenge:
      'Service-based businesses and sales teams routinely lose warm enquiries when incoming leads sit unread in inboxes or scattered spreadsheets. Without structured intake, lead status tracking, or scheduled follow-ups, response times slip and qualified prospects go cold.',
    investigation:
      'I mapped the typical enquiry lifecycle from initial form submission through sales qualification and first response. The primary friction points were manual copy-pasting from forms to trackers, lack of real-time team visibility, and zero automated reminders when a lead went untouched for 24–48 hours.',
    solution:
      'I designed a four-stage LeadFlow architecture: structured lead capture via Google Forms, automated validation and routing in Make, centralized pipeline tracking in Airtable (with status, source, and follow-up dates), instant Gmail alerts to the sales owner, and timed follow-up triggers for uncontacted leads.',
    diagram: [
      'Google Forms Intake',
      'Make Router & Validation',
      'Airtable CRM Record',
      'Instant Gmail Alert',
      'Automated Follow-Up Reminder'
    ],
    implementation:
      'Configured structured intake fields to prevent incomplete submissions, built a modular Make scenario with error-handling routes and deduplication checks against Airtable, formatted HTML email notifications containing direct CRM record links, and added a scheduled daily scenario that flags stale leads for follow-up.',
    outcomes: [
      { metric: '< 60 sec', label: 'Simulated lead-to-notification response time' },
      { metric: '100%', label: 'Enquiries logged consistently without manual entry' },
      { metric: 'Zero missed', label: 'Follow-up visibility via automated reminders' }
    ],
    outcomeNote:
      'Demonstration benchmark metrics based on end-to-end test runs of the independent system.',
    deliverables: [
      'End-to-end Make automation blueprint (JSON)',
      'Pre-structured Airtable Lead Pipeline base',
      'Notification & follow-up email templates',
      'Workflow architecture diagram & handover guide'
    ],
    lessons:
      'Enforcing clean field validation at the intake layer prevents downstream CRM clutter. For larger sales teams in future deployments, adding round-robin owner assignment and Slack/WhatsApp alert options increases adoption even further.'
  },
  {
    id: 'business-operations-automation',
    number: '02',
    title: 'End-to-End Business Operations Automation',
    category: 'Business Automation',
    categorySlug: 'business-automation',
    projectType: 'Independent Project (Demonstration Engagement)',
    duration: '7 working days',
    tools: ['n8n', 'Airtable', 'Gmail', 'REST APIs'],
    videoUrl: 'https://www.youtube.com/@kefpreneur',
    shortProblem:
      'A small business manually transfers information between forms, spreadsheets, email, and project management tools.',
    shortSolution:
      'Three connected n8n workflows covering new customer onboarding, internal task creation and assignment, and automated status notifications and reporting.',
    challenge:
      'Growing operations teams often stitch together forms, spreadsheets, email threads, and task boards manually. Every new customer triggers repetitive admin work—creating folders, emailing welcome steps, logging tasks, and updating status sheets—leading to bottlenecks and avoidable data-entry errors.',
    investigation:
      'I audited the end-to-end handoff between sales close and project delivery, identifying three disconnected workflows where identical customer metadata was re-entered up to four times across separate applications.',
    solution:
      'I architected three interoperable n8n workflows connected via webhooks and Airtable as the single source of truth: (1) New Customer Onboarding, (2) Internal Task Creation & Assignment, and (3) Automated Status Notifications & Weekly Reporting.',
    diagram: [
      'Client Confirmed Trigger',
      'n8n Onboarding Flow',
      'Airtable Project & Tasks',
      'Owner Assignment & API Sync',
      'Status Alerts & Weekly Report'
    ],
    implementation:
      'Built modular n8n workflows with clean webhook contracts, API authentication handling, retry logic, and status-driven triggers. When a client moves to "Active" in Airtable, n8n provisions standard delivery tasks, assigns owners, sends a branded welcome email via Gmail, and compiles weekly progress summaries automatically.',
    outcomes: [
      { metric: '3 Core Flows', label: 'Connected seamlessly into one operational spine' },
      { metric: '6–10 hrs/wk', label: 'Estimated manual admin effort eliminated' },
      { metric: 'Single Source', label: 'Eliminated duplicate cross-tool data entry' }
    ],
    outcomeNote:
      'Demonstration benchmark metrics based on end-to-end test runs of the independent system.',
    deliverables: [
      'Three modular n8n workflow JSON files',
      'Airtable Operations & Task Tracking schema',
      'API integration & webhook configuration notes',
      'Operations handover & troubleshooting checklist'
    ],
    lessons:
      'Separating onboarding, task creation, and reporting into modular sub-workflows makes debugging dramatically faster and allows clients to evolve one operational stage without breaking the entire pipeline.'
  },
  {
    id: 'ai-customer-support-assistant',
    number: '03',
    title: 'AI-Powered Customer Support Assistant',
    category: 'Business Automation',
    categorySlug: 'business-automation',
    projectType: 'Independent Project (Demonstration Engagement)',
    duration: '10 working days',
    tools: ['OpenAI', 'Claude', 'Botpress', 'n8n', 'Airtable'],
    videoUrl: 'https://www.youtube.com/@kefpreneur',
    shortProblem:
      'Customer support teams repeatedly answer the same questions, wasting time on enquiries that could be resolved through accessible product information.',
    shortSolution:
      'An AI assistant that retrieves grounded answers from a knowledge base, connects to business workflows, escalates unresolved cases to humans, and logs interactions.',
    challenge:
      'Support teams spend a disproportionate share of their day answering repetitive product, billing, and setup questions. Slow response times frustrate customers while senior staff lose hours that should go toward complex, high-value issues.',
    investigation:
      'I categorized common customer support tickets into three buckets: self-serve knowledge questions, workflow-triggered requests (like status checks or booking links), and edge-case issues requiring human judgement. Purely generic chatbots fail when they hallucinate or trap users without a human exit.',
    solution:
      'I designed a grounded AI Business Assistant backed by a structured knowledge base, deterministic confidence/escalation rules, webhook connections to business workflows, human escalation handoff with full conversation context, and automated interaction logging for quality review.',
    diagram: [
      'Customer Query',
      'Knowledge-Base Retrieval',
      'Grounded AI Response',
      'Workflow Trigger / Human Escalation',
      'Interaction Log & QA Review'
    ],
    implementation:
      'Structured source documentation into clean, retrieval-ready chunks, configured strict system guardrails so the assistant only answers from verified knowledge, wired escalation triggers to route unresolved or high-priority queries to a human inbox with transcript context, and logged every session to Airtable for continuous improvement.',
    outcomes: [
      { metric: '24/7 Instant', label: 'First-response coverage for common questions' },
      { metric: 'Safe Handoff', label: 'Automatic human escalation on low-confidence queries' },
      { metric: '100% Logged', label: 'Full interaction history for support QA' }
    ],
    outcomeNote:
      'Demonstration benchmark metrics based on structured test scenarios across FAQ and edge-case prompts.',
    deliverables: [
      'Configured AI Support Assistant & prompt architecture',
      'Structured Knowledge Base dataset',
      'Human escalation & logging workflow integration',
      'Testing log, guardrails spec & deployment guide'
    ],
    lessons:
      'An AI assistant is only as trustworthy as its source knowledge and escalation path. Designing clean, unambiguous source articles and transparent human fallback rules matters far more than flashy prompts.'
  },
  {
    id: 'saas-product-documentation',
    number: '04',
    title: 'SaaS Product Documentation',
    category: 'Technical Writing',
    categorySlug: 'technical-writing',
    projectType: 'Independent Project (Demonstration Engagement)',
    duration: '5 working days',
    tools: ['Mintlify', 'Markdown', 'Git & GitHub', 'Figma'],
    videoUrl: 'https://www.youtube.com/@kefpreneur',
    shortProblem:
      'A growing SaaS company has a useful product, but its documentation is incomplete, inconsistent, or difficult for new users to understand.',
    shortSolution:
      'A structured documentation system covering product overview, getting started, account configuration, core feature explanations, troubleshooting, and FAQs.',
    challenge:
      'Fast-moving SaaS teams ship features rapidly, leaving documentation fragmented across release notes, Notion pages, and outdated help docs. New customers struggle to configure accounts properly, increasing onboarding drop-off and support tickets.',
    investigation:
      'I evaluated typical SaaS onboarding journeys to pinpoint where new users stall: unclear prerequisites, jargon-heavy feature descriptions without real outcomes, and missing troubleshooting steps for common setup errors.',
    solution:
      'I built a clean, modular documentation architecture organized around user intent rather than internal engineering structure—spanning Product Overview, Getting Started, Account Configuration, Core Feature Guides, Troubleshooting, and Frequently Asked Questions.',
    diagram: [
      'Product Audit',
      'Information Architecture',
      'Structured Markdown Docs',
      'Visual Callouts & Flows',
      'Published Docs Portal'
    ],
    implementation:
      'Authored consistent, scannable Markdown documentation with standardized page templates (prerequisites, numbered procedures, expected outcomes, and next steps), clean navigation hierarchy, and clear troubleshooting decision trees.',
    outcomes: [
      { metric: '6 Core Sections', label: 'Unified, navigable product documentation portal' },
      { metric: 'Clear Setup', label: 'Step-by-step onboarding with zero assumed context' },
      { metric: 'Reusable Style', label: 'Consistent templates for future feature releases' }
    ],
    outcomeNote:
      'Demonstration showcase structured to mirror a production SaaS documentation overhaul.',
    deliverables: [
      'Complete SaaS documentation architecture & IA map',
      'Markdown documentation suite (Overview to FAQs)',
      'Annotated walkthrough visuals & callout templates',
      'Documentation style & maintenance checklist'
    ],
    lessons:
      'Organizing documentation by what the user is trying to accomplish—rather than mirroring the app’s settings menu—dramatically cuts time-to-first-value during onboarding.'
  },
  {
    id: 'developer-api-integration-guide',
    number: '05',
    title: 'Developer Documentation | API Integration Guide',
    category: 'Technical Writing',
    categorySlug: 'technical-writing',
    projectType: 'Independent Project (Demonstration Engagement)',
    duration: '6 working days',
    tools: ['OpenAPI', 'Postman', 'Mintlify', 'Markdown', 'Git & GitHub'],
    videoUrl: 'https://www.youtube.com/@kefpreneur',
    shortProblem:
      "Developers struggle to understand an API's authentication process, endpoints, request formats, and response structures.",
    shortSolution:
      'A complete developer documentation sample built from a publicly accessible API covering introduction, authentication, endpoints, request/response examples, error codes, and an integration walkthrough.',
    challenge:
      'Even a well-engineered API fails to gain developer adoption when authentication headers, payload schemas, pagination rules, and error handling are poorly documented. Developers abandon integrations within minutes if their first request fails without clear guidance.',
    investigation:
      'I tested a publicly accessible API directly via Postman, inspecting live headers, rate limits, status codes, and edge-case responses to identify every detail a developer needs to make their first successful API call in under five minutes.',
    solution:
      'I produced a developer-first API integration guide combining conceptual orientation with copy-pasteable technical accuracy: API Introduction, Quickstart Authentication, Endpoint References, Realistic Request & Response Payloads, Error Code Resolution Table, and an End-to-End Practical Integration Walkthrough.',
    diagram: [
      'Live Postman Testing',
      'OpenAPI Spec Mapping',
      'Auth & Endpoint Reference',
      'Verified Code Samples',
      'Integration Walkthrough'
    ],
    implementation:
      'Verified every endpoint and JSON payload against live responses in Postman, documented explicit HTTP status codes with actionable recovery steps, and wrote a practical end-to-end integration walkthrough showing how to chain endpoints in a real workflow.',
    outcomes: [
      { metric: '< 5 min', label: 'Target developer time-to-first-successful-call' },
      { metric: '100% Tested', label: 'Every request, response & error example verified' },
      { metric: 'OpenAPI Ready', label: 'Clean structure ready for docs-as-code portals' }
    ],
    outcomeNote:
      'Independent developer documentation showcase built and verified against a live public API.',
    deliverables: [
      'API Overview & Authentication Quickstart',
      'Structured Endpoint Reference & JSON Schemas',
      'HTTP Error Code & Troubleshooting Reference',
      'Postman Collection & Practical Integration Guide'
    ],
    lessons:
      'Testing every single request live before documenting it catches subtle schema mismatches and header quirks that raw code comments almost always miss.'
  },
  {
    id: 'saas-knowledge-base-development',
    number: '06',
    title: 'SaaS Knowledge Base Development',
    category: 'Technical Writing',
    categorySlug: 'technical-writing',
    projectType: 'Independent Project (Demonstration Engagement)',
    duration: '5 working days',
    tools: ['Notion', 'Mintlify', 'Markdown', 'Scribe'],
    videoUrl: 'https://www.youtube.com/@kefpreneur',
    shortProblem:
      'A software company has product information scattered across documents, support conversations, internal notes, and tutorials.',
    shortSolution:
      'A searchable, logically structured knowledge base spanning Getting Started, Account Management, Features, Integrations, Billing, and Troubleshooting.',
    challenge:
      'When product answers live across Slack threads, Google Docs, and email macros, neither customers nor support agents can find reliable answers quickly. Self-service adoption stalls and ticket volume grows linearly with user count.',
    investigation:
      'I modeled a scattered help ecosystem and audited recurring user friction across the entire customer lifecycle—from initial signup and billing changes to third-party integration errors.',
    solution:
      'I designed a clean, six-category searchable Knowledge Base taxonomy: Getting Started, Account Management, Features & Functionality, Integrations, Billing, and Troubleshooting—complete with cross-linked articles, search-friendly titles, and scannable answers.',
    diagram: [
      'Scattered Content Audit',
      '6-Category Taxonomy',
      'Search-Optimized Articles',
      'Cross-Links & FAQs',
      'Self-Serve Help Centre'
    ],
    implementation:
      'Built a standardized article structure (short direct answer at top, step-by-step instructions, common pitfalls, and related articles), normalized naming conventions for search discoverability, and grouped troubleshooting articles by exact symptom.',
    outcomes: [
      { metric: '6 Pillars', label: 'Logical self-service information architecture' },
      { metric: 'Fast Lookup', label: 'Symptom-based titles built for instant search' },
      { metric: 'AI-Ready', label: 'Clean structure directly usable by AI chatbots' }
    ],
    outcomeNote:
      'Independent knowledge base architecture designed for both human self-service and AI retrieval.',
    deliverables: [
      'Knowledge Base Taxonomy & Information Architecture',
      'Help Centre Article Suite across 6 core categories',
      'Search-tagging & article governance guidelines',
      'Troubleshooting decision-tree templates'
    ],
    lessons:
      'Writing knowledge base articles with clean headings and self-contained answers makes them twice as valuable: customers resolve issues faster, and future AI support assistants retrieve far more accurate answers.'
  },
  {
    id: 'product-onboarding-workflow-tutorial',
    number: '07',
    title: 'Product Onboarding | Workflow Tutorial',
    category: 'User Education',
    categorySlug: 'product-education',
    projectType: 'Independent Project (Demonstration Engagement)',
    duration: '4 working days',
    tools: ['Scribe', 'Loom', 'Notion', 'Figma', 'Markdown'],
    videoUrl: 'https://www.youtube.com/@kefpreneur',
    shortProblem:
      'New users sign up for a product but struggle to understand how to perform important tasks.',
    shortSolution:
      'An end-to-end practical feature tutorial walking users through account creation, configuration, integration setup, completing a core workflow, and troubleshooting.',
    challenge:
      'Acquiring signups is expensive—yet many SaaS users churn during their first session simply because they cannot bridge the gap between logging in and completing one meaningful task.',
    investigation:
      'I walked through the first-time user experience step by step, marking every decision point where unclear UI labels, missing sample data, or skipped configuration steps cause hesitation or abandonment.',
    solution:
      'I crafted a practical, outcome-driven workflow tutorial that guides a brand-new user from zero to a completed real-world result: Account Creation → Feature Configuration → Integration Connection → Workflow Execution → Common Troubleshooting.',
    diagram: [
      'Account Setup',
      'Feature Configuration',
      'Connect Integration',
      'Run Core Workflow',
      'Verify & Troubleshoot'
    ],
    implementation:
      'Combined concise numbered instructions with annotated screenshots, explicit "What you should see" verification checkpoints after every milestone, and a quick-fix troubleshooting appendix at the end of the guide.',
    outcomes: [
      { metric: '5 Milestones', label: 'Linear zero-to-value activation path' },
      { metric: 'Visual Clarity', label: 'Annotated cues remove guesswork at each click' },
      { metric: 'Lower Friction', label: 'Built-in verification checkpoints prevent drop-off' }
    ],
    outcomeNote:
      'Independent onboarding tutorial model demonstrating practical user-education best practices.',
    deliverables: [
      'End-to-end Step-by-Step Workflow Tutorial',
      'Annotated Visual Walkthrough Framework',
      'Integration Setup Checklist',
      'Quick Troubleshooting Reference Block'
    ],
    lessons:
      'Adding short "Expected Result" confirmations after critical setup steps reassures new users they are on track and prevents small configuration mistakes from compounding later.'
  },
  {
    id: 'technical-product-storytelling-campaign',
    number: '08',
    title: 'Technical Product Storytelling Campaign',
    category: 'Product Education',
    categorySlug: 'product-education',
    projectType: 'Independent Project (Demonstration Engagement)',
    duration: '5 working days',
    tools: ['Notion', 'Markdown', 'Figma', 'Loom'],
    videoUrl: 'https://www.youtube.com/@kefpreneur',
    shortProblem:
      'A technology company communicates its features through technical specifications but struggles to explain their practical value to potential customers.',
    shortSolution:
      'A six-asset content package translating technical capabilities into understandable business outcomes across articles, comparisons, launch copy, and website messaging.',
    challenge:
      'Engineering-led AI and SaaS companies often describe what their product does technically while leaving decision-makers asking "Why does this matter for my workflow?" That translation gap slows down organic discovery, evaluation, and conversion.',
    investigation:
      'I deconstructed technical product capabilities into three messaging layers: the underlying technical mechanism, the practical workflow transformation, and the tangible business outcome (time saved, clarity gained, or revenue protected).',
    solution:
      'I developed a cohesive Product Storytelling content package spanning six high-leverage assets: Product Overview Article, Feature-Focused Deep Dive, Practical Use-Case Article, Objective Product Comparison, Feature Launch Announcement, and Website Product Messaging.',
    diagram: [
      'Technical Specs Audit',
      'Value Translation Framework',
      'Product-Led Articles',
      'Comparison & Launch Copy',
      'Conversion Messaging'
    ],
    implementation:
      'Crafted each asset to maintain technical credibility for savvy evaluators while staying clear and persuasive for business buyers—connecting real workflow demonstrations directly to product positioning.',
    outcomes: [
      { metric: '6 Assets', label: 'Complete multi-stage product education campaign' },
      { metric: 'Buyer-Ready', label: 'Translates technical specs into business ROI' },
      { metric: 'Consistent Voice', label: 'Unified narrative from blog to landing page' }
    ],
    outcomeNote:
      'Independent campaign showcase modeled on Kef’s 200K+ view technical writing methodology.',
    deliverables: [
      'Product Overview & Feature-Focused Articles',
      'Practical Use-Case & Product Comparison Pieces',
      'Feature Launch Announcement Copy',
      'Website Product Messaging Blueprint'
    ],
    lessons:
      'The highest-converting technical content never dumbs down the product—instead, it shows the exact workflow problem first and reveals the feature as the natural, practical resolution.'
  }
];
