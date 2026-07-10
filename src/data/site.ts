import {
  HiOutlineCog6Tooth,
  HiOutlineCodeBracket,
  HiOutlineBolt,
  HiOutlineMagnifyingGlass,
  HiOutlineChartBar,
  HiOutlineDocumentText,
  HiOutlineShoppingCart,
  HiOutlineArrowsRightLeft,
  HiOutlineCircleStack,
  HiOutlineLifebuoy,
  HiOutlinePresentationChartLine,
  HiOutlineBanknotes,
} from "react-icons/hi2";
import {
  HiOutlineOfficeBuilding,
  HiOutlineShoppingBag,
  HiOutlineGlobeAlt,
  HiOutlineHeart,
  HiOutlineTruck,
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineDesktopComputer,
} from "react-icons/hi";

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  { icon: HiOutlineCog6Tooth, name: "NetSuite Implementation", desc: "Seamless, end-to-end NetSuite ERP deployment. We align business processes across financial management, inventory, purchasing, and sales to configure a single source of truth for your growth." },
  { icon: HiOutlineLifebuoy, name: "NetSuite Support", desc: "Dedicated post-go-live administration, optimization, and system maintenance. We handle scripts, customizations, upgrades, and user training so your system adapts as your business scales." },
  { icon: HiOutlinePresentationChartLine, name: "ERP Consulting", desc: "Advisory services led by certified NetSuite consultants. We perform business process reviews, system audits, optimization mapping, and strategic planning to maximize your ERP investment." },
  { icon: HiOutlineArrowsRightLeft, name: "Integrations", desc: "Connect your NetSuite core with Shopify, Salesforce, HubSpot, banks, logistics providers, and bespoke APIs. We design real-time data flows to eliminate synchronization delays." },
];

export const industries = [
  {
    icon: HiOutlineOfficeBuilding,
    name: "Manufacturing",
    desc: "Streamline production planning, inventory control, procurement, and supply chain operations with a unified ERP platform."
  },
  {
    icon: HiOutlineShoppingBag,
    name: "Retail",
    desc: "Manage inventory, sales, fulfillment, and customer experiences across multiple locations and channels."
  },
  {
    icon: HiOutlineGlobeAlt,
    name: "E-commerce",
    desc: "Connect online storefronts, automate order processing, synchronize inventory, and gain real-time visibility into performance."
  },
  {
    icon: HiOutlineHeart,
    name: "Healthcare",
    desc: "Improve operational efficiency, financial management, compliance, and reporting through integrated business processes."
  },
  {
    icon: HiOutlineTruck,
    name: "Logistics",
    desc: "Optimize transportation, warehouse management, order fulfillment, and supply chain visibility."
  },
  {
    icon: HiOutlineBriefcase,
    name: "Professional Services",
    desc: "Manage projects, resources, billing, financials, and performance metrics from a centralized platform."
  },
  {
    icon: HiOutlineAcademicCap,
    name: "Education",
    desc: "Simplify administration, budgeting, reporting, procurement, and operational workflows across educational institutions."
  },
  {
    icon: HiOutlineDesktopComputer,
    name: "Technology",
    desc: "Support rapid growth with scalable financial management, automation, reporting, and operational visibility."
  },
];

export const process = [
  { n: "01", title: "Discovery & Consultation", desc: "We uncover goals, pain points, and success metrics." },
  { n: "02", title: "Planning & Solution Design", desc: "Architecting your ideal NetSuite blueprint." },
  { n: "03", title: "Development & Configuration", desc: "Building, customizing, and configuring with precision." },
  { n: "04", title: "Testing & Deployment", desc: "Rigorous QA before a confident go-live." },
  { n: "05", title: "Training & Go-Live", desc: "Empowering your team for day-one success." },
  { n: "06", title: "Support & Optimization", desc: "Continuous improvement and dedicated support." },
];

export const projects = [
  { tag: "Manufacturing", title: "Manufacturing ERP Transformation", desc: "Implemented NetSuite and automated procurement workflows.", grad: "from-red-500/40 to-orange-500/20" },
  { tag: "Automation", title: "SuiteScript Automation", desc: "Reduced manual processing time through custom automation.", grad: "from-amber-500/40 to-red-500/20" },
  { tag: "E-commerce", title: "Shopify ↔ NetSuite Integration", desc: "Seamlessly integrated Shopify with NetSuite operations.", grad: "from-fuchsia-500/30 to-red-500/20" },
  { tag: "Analytics", title: "Executive Dashboard Solution", desc: "Built custom KPIs and reporting dashboards for leadership.", grad: "from-yellow-500/40 to-amber-500/20" },
];

export const whyUs = [
  { title: "Certified Expertise", desc: "Experienced NetSuite professionals delivering at enterprise scale." },
  { title: "Tailored Solutions", desc: "ERP strategies engineered for your unique business model." },
  { title: "Faster Deployment", desc: "Battle-tested processes for efficient implementations." },
  { title: "Process Automation", desc: "Eliminate manual work and reduce costly errors." },
  { title: "Dedicated Support", desc: "Reliable ongoing assistance whenever you need it." },
  { title: "Scalable Architecture", desc: "Solutions designed to grow with your business." },
];

export const trust = [
  { title: "NetSuite Expertise", desc: "Deep ERP knowledge across modules and industries." },
  { title: "Proven Methodology", desc: "Structured implementation framework with measurable outcomes." },
  { title: "Long-Term Partnership", desc: "We invest in your growth far beyond go-live." },
  { title: "Fast Communication", desc: "Quick responses, transparent updates, no surprises." },
  { title: "Enterprise Standards", desc: "Professional delivery, documentation, and governance." },
  { title: "Continuous Innovation", desc: "Always leveraging the latest NetSuite capabilities." },
];

export const stats = [
  { value: 15, suffix: "+", label: "Projects Delivered" },
  { value: 10, suffix: "+", label: "Happy Clients" },
  { value: 25, suffix: "+", label: "Automations Created" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
];

export const faqs = [
  { q: "What NetSuite services do you offer?", a: "We provide full-lifecycle NetSuite services: implementation, customization, SuiteScript development, workflow automation, integrations, data migration, training, and ongoing administration & support." },
  { q: "How long does implementation take?", a: "Typical implementations range from 8 to 20 weeks depending on scope, modules, integrations, and data complexity. We share a detailed timeline during discovery." },
  { q: "Can you customize NetSuite?", a: "Absolutely. From custom records, workflows, and saved searches to advanced SuiteScript 2.x development, SuiteCommerce, and PDF/HTML templates — we tailor NetSuite to your processes." },
  { q: "Do you provide support after go-live?", a: "Yes. Our post-go-live support covers administration, enhancements, monitoring, user training, and proactive optimization with flexible engagement models." },
  { q: "Can you integrate third-party systems?", a: "We integrate NetSuite with Shopify, Salesforce, Magento, banks, payment gateways, CRMs, logistics platforms, and bespoke APIs using SuiteTalk REST/SOAP." },
  { q: "How much does a NetSuite project cost?", a: "Pricing depends on scope, modules, customization, and integrations. After a free consultation we provide a transparent, fixed-scope proposal aligned to your goals." },
];
