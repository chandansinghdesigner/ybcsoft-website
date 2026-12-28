// export const SITE={url:"https://ybcsoft.vercel.app",email:"ybcsoft7677@gmail.com",phone:"+91 79924 97677",wa:"https://wa.me/917992497677",facebook:"https://facebook.com/ybcsoft",web3formsKey:"dfa987e3-7a21-475f-9a6d-f624651666e4"};
const l=(s:string)=>s.trim().split("\n").map(r=>r.split("|"));
export const ABOUT_STATS = [
  { label: "Projects Delivered", value: 50, suffix: "+" },
  { label: "Happy Clients", value: 30, suffix: "+" },
  { label: "Technologies", value: 15, suffix: "+" },
  { label: "Support", value: 24, suffix: "/7" },
];

export const SITE = {
  url: "https://ybcsoft.vercel.app",
  email: "ybcsoft7677@gmail.com",
  wa: "https://wa.me/917992497677",
  whatsapp: "https://wa.me/917992497677",
  phone: "+91 79924 97677",
  phones: [
    {
      label: "+91 79924 97677",
      href: "tel:+917992497677",
    },
  ],
  facebook: "https://facebook.com/ybcsoft",
  web3formsKey: "dfa987e3-7a21-475f-9a6d-f624651666e4",
};

export const SERVICES=l(`
custom-software|Custom Software Development|Software shaped around the way your team already works.|Workflow mapping,Role-based dashboards,Reporting,API integrations
websites|Website Development|Fast, search-friendly websites that explain what you do and bring in enquiries.|Business websites,Landing pages,Content management,On-page SEO
web-apps|Web Application Development|Secure browser apps for customers, staff and partners.|Customer portals,SaaS products,Admin panels,Payments
mobile-apps|Mobile App Development|Android and iOS apps that stay useful on a patchy connection and a small screen.|Android,iOS,Cross-platform,Store submission
ui-ux|UI/UX Design|Screens you can click through and test before a line of production code.|User flows,Wireframes,Prototypes,Design systems
ecommerce|E-commerce Development|Online stores where browsing, paying and fulfilment connect.|Product catalogue,Checkout,Payment gateways,Order tracking
enterprise|Enterprise Solutions|One dependable system for departments that now trade spreadsheets.|ERP and CRM,Approvals,Access control,Data migration
ai-automation|AI Integration and Automation|Practical AI for repetitive reading, sorting, replying and reporting.|Chat assistants,Document processing,Workflow automation,Human review
support|Software Maintenance and Support|Keep your product secure, current and improving after launch.|Bug fixes,Updates,Performance tuning,Backups
`).map(([slug,name,text,f])=>({slug,name,text,features:f.split(",")}));
export const INDUSTRIES: [string, string][] = l(`
Healthcare|Appointments, patient records and billing, with access limited by role.
Education and e-learning|Admissions, attendance, fees, online classes and assessments.
E-commerce and retail|Catalogues, stock, orders and customer loyalty in one place.
Finance and banking|Onboarding flows, secure dashboards and clear audit trails.
Logistics and transportation|Shipment tracking, driver apps and delivery confirmation.
Real estate|Property listings, lead follow-up, site visits and payment schedules.
Enterprise and corporate|HR, approvals, internal portals and management reporting.
`) as [string, string][];
export const STEPS=l(`
Discover|We learn your goals, users and current process.
Plan|We agree on scope, milestones and a written estimate.
Design|You review clickable screens and request changes.
Build|We develop in short stages that you can try.
Test|We check devices, forms, security basics and speed.
Launch and support|We deploy, hand over and keep improving.
`);
export const TECH=l(`
Frontend|React, Next.js, Angular, TypeScript, Tailwind CSS
Backend|Node.js, ASP.NET, Python, REST APIs
Mobile development|React Native, Flutter, Android, iOS
Databases|SQL Server, MySQL, PostgreSQL, MongoDB
Cloud and DevOps|AWS, Azure, Vercel, Docker, GitHub Actions
AI and automation|LLM APIs, chat assistants, document extraction, scheduled workflows
`);
export const BUDGETS = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹3,00,000",
  "₹3,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "Not sure yet",
];

export const SERVICE_GROUPS = [
  {
    id: "web",
    title: "Web Development",
    items: [
      "Website Development",
      "Web Application Development",
      "E-commerce Development",
    ],
  },
  {
    id: "software",
    title: "Software Development",
    items: [
      "Custom Software Development",
      "Enterprise Solutions",
      "Software Maintenance and Support",
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    items: [
      "Mobile App Development",
      "React Native Development",
    ],
  },
  {
    id: "design",
    title: "Design",
    items: [
      "UI/UX Design",
      "Website Redesign",
    ],
  },
  {
    id: "ai",
    title: "AI and Automation",
    items: [
      "AI Integration and Automation",
      "Chatbot Development",
      "Workflow Automation",
    ],
  },
];
export const PROJECTS=l(`
school-management-system|School management system|Web application|Admissions, attendance and fees for a school office.|Next.js, Node.js, PostgreSQL
online-store-platform|Online store platform|E-commerce|Catalogue, checkout and order management.|React, Node.js, MongoDB
delivery-tracking-app|Delivery tracking app|Mobile|Live delivery status for dispatchers and customers.|React Native, REST API
inventory-dashboard|Inventory dashboard|Enterprise|Stock levels and reorder alerts across locations.|Angular, ASP.NET, SQL Server
banking-app-redesign|Banking app redesign|UI/UX|A clearer account and transfer journey.|Figma prototype
corporate-website|Corporate website|Website|A fast company site with enquiry capture.|Next.js, Tailwind CSS
`).map(([id,name,cat,text,tech])=>({id,name,cat,text,tech}));
