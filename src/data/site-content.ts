export interface BusinessProblem {
  number: string;
  challenge: string;
  context: string;
  potentialSolutions: string[];
}

export interface ServiceDetail {
  id: string;
  number: string;
  title: string;
  summary: string;
  whatItInvolves: string;
  challengesAddressed: string[];
  whenNeeded: string;
  included: string[];
  process: string[];
  tools: string[];
  clientExpectations: string;
  cannotGuarantee: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONSULTATIVE_PRINCIPLES = [
  {
    title: "Understanding before recommending",
    body: "Not every business needs a new website, a rebrand or daily social media management. Some need clearer messaging, stronger local search visibility or refinements to what already exists.",
  },
  {
    title: "Value before sales",
    body: "An initial conversation is a straightforward opportunity to discuss your objectives and priorities. I am happy to share practical observations, including improvements your team can implement directly.",
  },
  {
    title: "Honest recommendations",
    body: "I will never recommend an expensive or complicated build when a simpler, well-executed solution addresses the actual problem.",
  },
  {
    title: "No pressure",
    body: "You can ask questions, request an assessment or talk through your options in your own time without feeling pressured to purchase anything.",
  },
  {
    title: "Professional implementation",
    body: "When hands-on design, development or creative work is needed, that is a paid professional service with clear scope, deliverables and expectations.",
  },
  {
    title: "Realistic expectations",
    body: "No ethical studio can guarantee search rankings, viral reach, lead volume or sales. I focus on what can reasonably be improved and explain trade-offs clearly.",
  },
];

export const BUSINESS_PROBLEMS: BusinessProblem[] = [
  {
    number: "01",
    challenge: "Your business is difficult to find online.",
    context:
      "If potential customers search for what you offer and cannot locate you easily, you may be losing consideration before a conversation even starts.",
    potentialSolutions: [
      "Search engine optimisation",
      "Local search improvements",
      "Google Business Profile optimisation",
    ],
  },
  {
    number: "02",
    challenge: "Your website does not communicate your value.",
    context:
      "A dated or confusing website can make a capable business appear less established than it truly is, even when visitors are genuinely interested.",
    potentialSolutions: [
      "Improved messaging and structure",
      "User experience refinements",
      "Conversion path clarity",
    ],
  },
  {
    number: "03",
    challenge: "Your brand lacks consistency.",
    context:
      "When your website, documents and social channels look unrelated, customers may struggle to remember or recognise your business.",
    potentialSolutions: [
      "Brand identity development",
      "Cohesive visual systems",
      "Graphic design templates",
    ],
  },
  {
    number: "04",
    challenge: "Your content struggles to capture attention.",
    context:
      "Posting frequently does not always help if the visual direction, pacing or message fails to speak to the people you want to reach.",
    potentialSolutions: [
      "Creative video production",
      "AI-assisted video concepts",
      "Focused content strategy",
    ],
  },
  {
    number: "05",
    challenge: "Your online presence is not generating meaningful enquiries.",
    context:
      "Traffic alone rarely solves a business problem if visitors do not understand the next step or feel reassured enough to get in touch.",
    potentialSolutions: [
      "Customer journey improvements",
      "Clearer calls to action",
      "Targeted marketing activities",
    ],
  },
  {
    number: "06",
    challenge: "Your business struggles to maintain a strong online reputation.",
    context:
      "Unanswered reviews, missing feedback processes or inconsistent public profiles can quietly erode trust with first-time buyers.",
    potentialSolutions: [
      "Review monitoring",
      "Customer feedback processes",
      "Reputation response workflows",
    ],
  },
];

export const SERVICES: ServiceDetail[] = [
  {
    id: "web-design-development",
    number: "01",
    title: "Website Design and Development",
    summary:
      "Practical, well-structured websites designed to communicate your value clearly, perform reliably and support search visibility.",
    whatItInvolves:
      "I design and build websites tailored to how your business actually operates. Depending on what makes the most sense for you, that might mean refining an existing site, migrating to a more manageable platform or building a custom React and Next.js application.",
    challengesAddressed: [
      "Websites that feel outdated, slow or awkward to use on mobile devices.",
      "Unclear messaging that leaves visitors unsure of what you offer.",
      "Poor technical foundations that hinder search engines from indexing your pages.",
      "Inconsistent local visibility on Google Search and Google Maps.",
    ],
    whenNeeded:
      "When your current website no longer reflects the quality of your work, fails to guide visitors towards an enquiry or requires structural improvements that simple edits cannot solve.",
    included: [
      "Business websites and corporate websites",
      "Focused landing pages and e-commerce websites",
      "Website redesigns and custom web applications",
      "Responsive development and interface design",
      "Technical SEO and on-page search engine optimisation",
      "Local SEO and Google Business Profile setup and optimisation",
      "Website performance improvements",
    ],
    process: [
      "Review your current site, audience and objectives.",
      "Map site structure and content hierarchy before visual design.",
      "Design key layouts in Figma for straightforward feedback.",
      "Develop, test across devices and refine accessibility and speed.",
      "Launch cleanly with authorised access and handover guidance.",
    ],
    tools: ["Next.js", "React", "TypeScript", "WordPress", "Webflow", "Wix", "Squarespace", "Figma"],
    clientExpectations:
      "Clear milestones, plain-English explanations, responsive testing across desktop and mobile, and honest advice on whether a rebuild or targeted improvement is more sensible.",
    cannotGuarantee:
      "Specific search engine ranking positions, guaranteed website traffic increases or immediate sales volume from a launch alone.",
  },
  {
    id: "branding-graphic-design",
    number: "02",
    title: "Branding and Graphic Design",
    summary:
      "Consistent visual identity systems and communication assets that help your business look considered wherever customers encounter it.",
    whatItInvolves:
      "Good branding goes beyond a logo. It brings typography, colour, layout rules and everyday business materials into one recognisable system so your communication feels deliberate across digital and print touchpoints.",
    challengesAddressed: [
      "Visual assets that look mismatched across your website and social profiles.",
      "Presentations or promotional materials that take too long to produce consistently.",
      "A business that has matured beyond its original improvised branding.",
    ],
    whenNeeded:
      "When you are launching a new venture, repositioning an established business or noticing that inconsistent visuals are weakening first impressions.",
    included: [
      "Brand identity systems and logo design",
      "Practical brand guidelines for everyday use",
      "Marketing materials and promotional designs",
      "Social media graphics and adaptable templates",
      "Business presentations and pitch decks",
      "Digital design assets for campaigns and web",
    ],
    process: [
      "Clarify how you want the business to be perceived and who it serves.",
      "Explore visual directions rooted in your sector rather than passing trends.",
      "Refine the chosen direction across real-world applications.",
      "Package clean files and clear guidelines for your team.",
    ],
    tools: ["Figma", "Adobe Illustrator", "Adobe Photoshop"],
    clientExpectations:
      "Thoughtful design rationale, clean source assets and practical guidelines that your internal team can actually follow.",
    cannotGuarantee:
      "Instant brand recognition, customer loyalty without consistent service delivery or automatic commercial growth from visual changes alone.",
  },
  {
    id: "ai-video-creative-production",
    number: "03",
    title: "AI Video and Creative Production",
    summary:
      "Thoughtful short-form and commercial video concepts combining creative direction, editing and modern AI-assisted production tools.",
    whatItInvolves:
      "I plan, direct and edit visual storytelling tailored for digital channels, product highlights and promotional concepts. AI-assisted production helps businesses explore ambitious creative ideas efficiently while keeping human editorial judgement at the centre.",
    challengesAddressed: [
      "Limited budgets for traditional location shoots or complex studio productions.",
      "Social content that blends into the feed without clear storytelling.",
      "Product launches that need clear visual explanation quickly.",
    ],
    whenNeeded:
      "When you want to explain a product visually, test creative campaign concepts or improve the quality of your short-form video presence.",
    included: [
      "AI-assisted video production and generated visual content",
      "Product advertisements and promotional videos",
      "Commercial video concepts and creative storytelling",
      "Social media videos formatted for modern platforms",
      "Video editing, pacing and sound refinement",
    ],
    process: [
      "Define the story, audience and intended platform format.",
      "Outline visual beats and messaging before generation or editing.",
      "Produce and refine sequences with close attention to pacing and tone.",
      "Deliver export-ready files optimised for your channels.",
    ],
    tools: ["CapCut", "Seedance", "Higgsfield", "Adobe Photoshop"],
    clientExpectations:
      "Transparent communication about what AI-assisted tools can achieve well and where traditional filming remains the better option.",
    cannotGuarantee:
      "Viral reach, algorithmic distribution or guaranteed conversion rates from video content.",
  },
  {
    id: "digital-marketing-social-media",
    number: "04",
    title: "Digital Marketing and Social Media",
    summary:
      "Structured content planning, campaign development and audience engagement aligned with actual business objectives.",
    whatItInvolves:
      "Rather than posting for the sake of staying busy, I help businesses plan clear content themes, campaign messages and email or social workflows that support wider commercial goals.",
    challengesAddressed: [
      "Inconsistent posting with no clear link to business objectives.",
      "Campaigns that attract views without relevant enquiries.",
      "Disconnected email, social and website messaging.",
    ],
    whenNeeded:
      "When your core offering is clear and you need a steady, organised approach to staying visible and communicating with your audience.",
    included: [
      "Social media strategy and content planning",
      "Creative production support for ongoing channels",
      "Digital advertising structure and campaign development",
      "Audience engagement guidance",
      "Marketing performance analysis and reporting",
    ],
    process: [
      "Review current channels, audience behaviour and realistic capacity.",
      "Establish clear content pillars and campaign priorities.",
      "Execute or collaborate alongside your internal team.",
      "Review what resonates and refine future plans honestly.",
    ],
    tools: ["Mailchimp", "Klaviyo", "HubSpot", "Figma", "CapCut"],
    clientExpectations:
      "Plain-spoken reporting, steady structure and a focus on meaningful engagement rather than vanity metrics.",
    cannotGuarantee:
      "Specific follower counts, guaranteed return on advertising spend or predictable lead quantities.",
  },
  {
    id: "online-reputation-review-management",
    number: "05",
    title: "Online Reputation and Review Management",
    summary:
      "Practical processes that help legitimate businesses listen to customers, respond professionally and build honest credibility.",
    whatItInvolves:
      "People routinely read reviews before contacting a business. I help set up respectful customer feedback workflows, response guidance and monitoring routines so your public reputation reflects the service you actually deliver.",
    challengesAddressed: [
      "Outdated or unanswered reviews on Google Business Profile.",
      "No consistent way of inviting satisfied customers to share honest feedback.",
      "Uncertainty around how to respond calmly to critical reviews.",
    ],
    whenNeeded:
      "When prospective buyers rely heavily on local trust and peer reviews before choosing a service provider.",
    included: [
      "Review monitoring routines",
      "Thoughtful review response strategies",
      "Customer feedback systems",
      "Online credibility audits",
      "Google Business Profile reputation support",
    ],
    process: [
      "Audit where your business currently appears and how reviews are handled.",
      "Design a simple, ethical feedback request process for genuine customers.",
      "Establish clear response templates tailored to your tone of voice.",
      "Review recurring customer themes to inform operational improvements.",
    ],
    tools: ["Google Business Profile", "Mailchimp", "HubSpot"],
    clientExpectations:
      "Ethical, transparent reputation processes grounded in genuine customer experiences and timely communication.",
    cannotGuarantee:
      "Only positive reviews, removal of legitimate customer criticism or manipulated ratings. I never fabricate or buy reviews.",
  },
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "Learn about your business, its audience, objectives and current situation.",
    detail:
      "Before suggesting any tool, platform or design change, I spend time understanding what you sell, who buys from you and what you are realistically trying to achieve.",
  },
  {
    number: "02",
    title: "Ask",
    description:
      "Ask relevant questions and investigate what is happening.",
    detail:
      "Thoughtful questions often uncover bottlenecks that are easy to miss from inside the business. We look at your website, search presence, messaging and customer journey together.",
  },
  {
    number: "03",
    title: "Identify",
    description:
      "Identify potential weaknesses, opportunities and the actual problem.",
    detail:
      "Sometimes a business thinks it needs a brand-new website when the real issue is unclear copy, slow loading speed or missing local search details.",
  },
  {
    number: "04",
    title: "Confirm",
    description:
      "Discuss the findings with you to ensure the problem has been correctly understood.",
    detail:
      "We verify priorities together so neither of us wastes time or budget solving the wrong problem.",
  },
  {
    number: "05",
    title: "Recommend",
    description:
      "Present practical recommendations and explain why they are appropriate.",
    detail:
      "Where options exist, I explain the trade-offs plainly, including simpler steps you can handle internally if professional implementation is not yet necessary.",
  },
  {
    number: "06",
    title: "Agree",
    description:
      "Define the scope, deliverables, responsibilities, timeline and professional fee.",
    detail:
      "Everything is written clearly before paid work begins. You know exactly what is included, what is outside scope and what you can reasonably expect.",
  },
  {
    number: "07",
    title: "Deliver",
    description:
      "Implement the agreed solution and communicate throughout the project.",
    detail:
      "Once the work is complete, we review the outcome together, handle handover cleanly and discuss further opportunities only where they make genuine sense.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do I need a new website?",
    answer:
      "Not necessarily. Many businesses already have a serviceable website that simply needs clearer messaging, better mobile layout, improved speed or stronger search foundations. I always assess what exists before recommending a full rebuild.",
  },
  {
    question: "Can you improve my existing website?",
    answer:
      "Yes. Depending on the platform your website runs on, I can refine structure, content hierarchy, performance, local search visibility and user journeys without starting from scratch.",
  },
  {
    question: "Do you work with businesses that already have an in-house team?",
    answer:
      "Yes. I am comfortable collaborating alongside existing marketing, operations or technical teams, contributing strategy, design, development or creative production where additional capacity is useful.",
  },
  {
    question: "Can I ask for advice without committing to a project?",
    answer:
      "Yes. An initial conversation is simply a chance to talk through what is happening with your business and identify whether improvements are needed. There is no obligation to hire me afterwards, and paid implementation only starts once we agree on a defined scope.",
  },
  {
    question: "How do you determine what a business actually needs?",
    answer:
      "I look at your objectives, your current online presence and how customers typically find and evaluate you. By asking practical questions and confirming the core issue with you first, recommendations stay tied to real business needs.",
  },
  {
    question: "How long does a website project take?",
    answer:
      "Timelines depend on complexity, how many pages are required and how quickly content and feedback are available. A focused landing page may take one to two weeks, while a full bespoke business website typically takes four to eight weeks.",
  },
  {
    question: "What information do you need to get started?",
    answer:
      "A short overview of your business, your current website or social links, what feels frustrating or unclear right now, and what you hope to improve. You do not need a formal technical brief before reaching out.",
  },
  {
    question: "Can you work with my existing brand identity?",
    answer:
      "Yes. If your current logo, colours and typography already serve your business well, I build within them. If small refinements would improve legibility or consistency online, I will explain those suggestions first.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. Once a project launches, ongoing updates, content support or periodic reviews can be arranged if helpful. Equally, I aim to hand over websites cleanly so you are never trapped into unnecessary retainers.",
  },
  {
    question: "How do payments and project agreements work?",
    answer:
      "Before paid work starts, I provide a clear written scope detailing deliverables, responsibilities, timeline and total fee. Projects are typically structured in clear stages tied to agreed milestones.",
  },
  {
    question: "Will you need my passwords?",
    answer:
      "No. I never ask clients to share personal passwords. When access to a domain registrar, hosting platform, website builder or Google Business Profile is required, it should always be granted through official delegated permissions or collaborator invites.",
  },
  {
    question: "Can you guarantee search engine rankings or sales?",
    answer:
      "No. Search algorithms, market competition, pricing and customer demand are outside any studio's control. I focus on sound technical foundations, clear communication and user experience, and I am always honest about what cannot be guaranteed.",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Web design and development",
    tools: ["WordPress", "Wix", "Squarespace", "Webflow", "React", "Next.js"],
  },
  {
    title: "Design",
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator"],
  },
  {
    title: "Video production",
    tools: ["CapCut", "Seedance", "Higgsfield"],
  },
  {
    title: "Marketing",
    tools: ["Mailchimp", "Klaviyo", "HubSpot"],
  },
];
