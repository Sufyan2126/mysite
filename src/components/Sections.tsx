import { motion, useInView, useMotionValue, useTransform, animate, useReducedMotion, AnimatePresence, type Variants } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  HiArrowRight,
  HiOutlineSparkles,
  HiOutlineCheckBadge,
  HiChevronDown,
  HiPlus,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineCube,
  HiOutlineChartBar,
  HiOutlineWrenchScrewdriver,
  HiOutlineShieldCheck,
  HiOutlineArrowTrendingUp,
  HiOutlineCloud,
  HiXMark,
} from "react-icons/hi2";
import { FaWhatsapp, FaLinkedin } from "react-icons/fa";
import {
  services,
  industries,
  process as steps,
  whyUs,
  trust,
  stats,
  faqs,
} from "@/data/site";
import { useIsMobile } from "@/hooks/use-mobile";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};


function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs uppercase tracking-[0.25em] text-muted-foreground">
      <span className="h-1 w-1 rounded-full bg-[#2F5D50]" />
      {children}
    </div>
  );
}

/* ---------------- HERO ---------------- */
export function Hero() {
  const isMobile = useIsMobile();
  const prefersReducedMotion = useReducedMotion();
  const lite = isMobile || !!prefersReducedMotion;
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 radial-glow" />
        <div className="absolute left-1/2 top-1/3 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-[#2F5D50]/10 blur-[100px] md:h-[600px] md:w-[600px] md:blur-[140px]" />
        <div className="absolute right-1/4 top-1/2 hidden h-[400px] w-[400px] rounded-full bg-[#5E8B7E]/8 blur-[120px] md:block" />
        <div
          className="absolute inset-0 hidden opacity-[0.04] md:block"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        {/* particles - desktop only, skipped when reduced motion */}
        {!lite && (
          <div className="hidden md:block">
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute h-1 w-1 rounded-full bg-[#2F5D50]/30"
                style={{ left: `${(i * 53) % 100}%`, top: `${(i * 37) % 100}%` }}
                animate={{ y: [0, -30, 0], opacity: [0.2, 0.8, 0.2] }}
                transition={{ duration: 4 + (i % 4), repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-10 px-5 py-10 sm:px-6 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:items-center">

        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.div variants={fadeUp}>
            <SectionLabel>
              <HiOutlineSparkles className="h-3 w-3 text-[#5E8B7E]" /> Certified NetSuite Experts
            </SectionLabel>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-[64px] lg:text-[72px]"
          >
            Accelerate Business Growth with{" "}
            <span className="text-gradient-premium animate-gradient">Buffer Ops</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Helping enterprises streamline operations, automate workflows, and maximize ROI
            through Oracle NetSuite consulting, development, and implementation services.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#2F5D50] to-[#244a40] px-6 py-3.5 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(47,93,80,0.6)] transition hover:shadow-[0_14px_50px_-8px_rgba(47,93,80,0.8)]"
            >
              Book Consultation
              <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
          </motion.div>

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-6 text-xs text-muted-foreground">
            {["Oracle Partner", "ISO Standards", "Global Delivery"].map((t) => (
              <div key={t} className="flex items-center gap-2">
                <HiOutlineCheckBadge className="h-4 w-4 text-[#5E8B7E]" />
                {t}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right floating cards */}
        <div className="relative mx-auto grid w-full max-w-md grid-cols-2 gap-4 lg:mx-0 lg:max-w-md">
          {[
            { t: "NetSuite Implementation", s: "End-to-end ERP rollouts", d: 0 },
            { t: "SuiteScript Development", s: "Custom 2.x automations", d: 0.6 },
            { t: "Workflow Automation", s: "Reduce manual work 70%", d: 0.3 },
            { t: "ERP Consulting", s: "Strategic transformation", d: 0.9 },
          ].map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.15, duration: 0.7 }}
            >
              <motion.div
                animate={lite ? undefined : { y: [0, -10, 0] }}
                transition={lite ? undefined : { duration: 5 + i, repeat: Infinity, delay: c.d, ease: "easeInOut" }}
                className="group h-full rounded-2xl glass p-5 transition hover:border-[#5E8B7E]/30"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F5D50]/30 to-[#5E8B7E]/20">
                  <div className="h-2 w-2 rounded-full bg-[#2F5D50]" />
                </div>
                <div className="mt-4 font-display text-sm font-semibold">{c.t}</div>
                <div className="mt-1 text-xs text-muted-foreground">{c.s}</div>
                <div className="mt-4 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  <span>Live</span>
                  <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-[#5E8B7E]" />
                </div>
              </motion.div>
            </motion.div>
          ))}
          <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F5D50]/10 blur-[100px]" />
        </div>

      </div>
    </section>
  );
}

/* ---------------- WHY NETSUITE ---------------- */
export function WhyNetSuite() {
  const features = [
    {
      icon: HiOutlineCube,
      title: "Unified Business Management",
      desc: "Manage finance, CRM, inventory, purchasing, sales, and operations from a single integrated platform, eliminating silos and improving collaboration across departments.",
    },
    {
      icon: HiOutlineChartBar,
      title: "Real-Time Visibility & Reporting",
      desc: "Access live dashboards, KPIs, and customizable reports that provide actionable insights for faster and more informed decision-making.",
    },
    {
      icon: HiOutlineWrenchScrewdriver,
      title: "Customization & Extensibility",
      desc: "Tailor NetSuite to your unique business requirements through custom workflows, records, SuiteScript development, and third-party integrations.",
    },
    {
      icon: HiOutlineShieldCheck,
      title: "Enterprise Security & Compliance",
      desc: "Protect critical business data with advanced security controls, role-based permissions, audit trails, and compliance capabilities designed for modern enterprises.",
    },
    {
      icon: HiOutlineArrowTrendingUp,
      title: "Better Decision Making",
      desc: "Gain access to financial, operational, and customer insights in real time, helping leadership teams make strategic decisions with confidence.",
    },
    {
      icon: HiOutlineCloud,
      title: "Cloud-Based Scalability",
      desc: "Scale effortlessly as your business grows with a flexible cloud ERP platform that supports expanding operations, multiple entities, and global business requirements.",
    },
  ];

  return (
    <Section
      id="about"
      label="Why Oracle NetSuite"
      title={<>Why Businesses Choose <span className="text-gradient-gold">NetSuite</span></>}
    >
      <p className="mx-auto mt-7 max-w-3xl text-center text-lg text-muted-foreground md:text-xl">
        Oracle NetSuite is the world’s leading cloud ERP platform, trusted by more than 40,000 clients across 200 countries and territories to run core operations and scale globally.
      </p>
      
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl glass p-7 md:p-8 transition duration-300 hover:border-[#2F5D50]/40 hover:shadow-[0_20px_50px_-15px_rgba(47,93,80,0.1)]"
          >
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#2F5D50]/0 via-transparent to-[#5E8B7E]/0 opacity-0 transition duration-500 group-hover:opacity-100"
              style={{
                background: "radial-gradient(circle at top left, rgba(47, 93, 80, 0.08), transparent 70%)"
              }}
            />
            
            <div className="relative flex flex-col h-full">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F5D50]/15 to-[#5E8B7E]/10 text-[#2F5D50] ring-1 ring-[#DDE8E0] transition-transform duration-300 group-hover:scale-110">
                <f.icon className="h-6 w-6 text-[#2F5D50]" />
              </div>
              
              <h3 className="mt-6 font-display text-xl font-semibold leading-tight text-foreground transition-colors duration-300 group-hover:text-[#2F5D50]">
                {f.title}
              </h3>
              
              <p className="mt-3 text-base leading-relaxed text-muted-foreground flex-grow">
                {f.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ---------------- SERVICES ---------------- */
export function Services() {
  return (
    <section id="services" className="relative py-16 sm:py-20 md:py-28 lg:py-32 overflow-hidden">
      {/* Background decoration to match the premium theme */}
      <div className="absolute inset-0 -z-10 bg-background" />
      <div className="absolute -left-12 top-1/4 -z-10 h-72 w-72 rounded-full bg-[#2F5D50]/5 blur-[120px] md:h-[500px] md:w-[500px]" />
      <div className="absolute -right-12 bottom-1/4 -z-10 h-72 w-72 rounded-full bg-[#5E8B7E]/5 blur-[120px] md:h-[500px] md:w-[500px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.8fr] lg:gap-16 xl:gap-20">
          
          {/* Left Side: Title & Description (Sticky on desktop) */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="lg:sticky lg:top-28 self-start space-y-6"
          >
            <motion.div variants={fadeUp}>
              <SectionLabel>Our NetSuite Services</SectionLabel>
            </motion.div>
            
            <motion.h2
              variants={fadeUp}
              className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-[44px] lg:text-5xl"
            >
              We Deliver. You Grow. <br className="hidden sm:inline" />
              <span className="text-gradient-premium">Powered by NetSuite.</span>
            </motion.h2>
            
            <motion.p
              variants={fadeUp}
              className="max-w-xl text-lg leading-relaxed text-muted-foreground md:text-xl"
            >
              From implementation to optimization, we deliver NetSuite solutions that streamline operations, automate processes, and drive measurable business outcomes.
            </motion.p>
          </motion.div>
          
          {/* Right Side: Service Grid */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {services.map((s) => (
              <motion.div
                key={s.name}
                variants={fadeUp}
                className="group relative flex flex-col justify-between p-2 md:p-4 transition duration-300"
              >
                <div className="relative">
                  {/* Icon Container with subtle scale on hover */}
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F5D50]/15 to-[#5E8B7E]/10 text-[#2F5D50] ring-1 ring-[#DDE8E0] transition-transform duration-300 group-hover:scale-110">
                    <s.icon className="h-6 w-6 text-[#2F5D50]" />
                  </div>
                  
                  <h3 className="mt-6 font-display text-xl font-semibold leading-tight text-foreground transition-colors duration-300 group-hover:text-[#2F5D50]">
                    {s.name}
                  </h3>
                  
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY US ---------------- */
export function WhyUs() {
  return (
    <Section id="solutions" label="Why Us" title={<>Why Businesses Choose <span className="text-gradient-gold">Buffer Ops</span></>}>
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {whyUs.map((w, i) => (
          <motion.div key={w.title} variants={fadeUp} className="group rounded-2xl glass p-7 transition hover:border-[#5E8B7E]/30">
            <div className="font-display text-4xl font-light text-[#5E8B7E]/40">0{i + 1}</div>
            <h3 className="mt-3 font-display text-xl font-semibold md:text-2xl">{w.title}</h3>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{w.desc}</p>
            <div className="mt-5 h-px w-full bg-gradient-to-r from-[#2F5D50]/30 via-[#5E8B7E]/30 to-transparent" />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ---------------- PROCESS ---------------- */
export function Process() {
  return (
    <Section id="process" label="Method" title={<>Our <span className="text-gradient-premium">Implementation Process</span></>}>
      <div className="relative mt-16">
        <div className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-[#5E8B7E]/40 to-transparent lg:block" />
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6"
        >
          {steps.map((s) => (
            <motion.div key={s.n} variants={fadeUp} className="group relative">
              <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2F5D50]/40 to-[#5E8B7E]/20 blur-md opacity-50 transition group-hover:opacity-100" />
                <div className="relative flex h-20 w-20 items-center justify-center rounded-full glass-strong">
                  <span className="font-display text-xl font-semibold text-gradient-gold">{s.n}</span>
                </div>
              </div>
              <h3 className="mt-5 text-center font-display text-base font-semibold md:text-lg">{s.title}</h3>
              <p className="mt-2 text-center text-sm leading-relaxed text-muted-foreground md:text-base">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}

/* ---------------- INDUSTRIES ---------------- */
export function Industries() {
  const [expanded, setExpanded] = useState<string | null>(null);

  // Group industries into columns
  const col1 = industries.slice(0, 3);
  const col2 = industries.slice(3, 6);
  const col3 = industries.slice(6, 8);
  const columns = [col1, col2, col3];

  return (
    <Section
      id="industries"
      label="Industry Expertise"
      title={<>Industries <span className="text-gradient-gold">We Serve</span></>}
    >
      <p className="mx-auto mt-6 max-w-3xl text-center text-lg text-muted-foreground md:text-xl">
        We help organizations maximize the value of Oracle NetSuite through tailored implementations, automation, and integrations.
      </p>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 md:mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12"
      >
        {columns.map((column, colIdx) => (
          <div key={colIdx} className="flex flex-col">
            {column.map((it) => {
              const isOpen = expanded === it.name;
              return (
                <motion.div
                  key={it.name}
                  variants={fadeUp}
                  className="border-t border-[#DDE8E0]/60 last:border-b py-0.5"
                >
                  <div className={`group rounded-xl transition duration-300 px-3 ${isOpen ? "bg-[#2F5D50]/5" : "hover:bg-[#2F5D50]/5"}`}>
                    <button
                      onClick={() => setExpanded(isOpen ? null : it.name)}
                      className="flex w-full items-center justify-between py-4 text-left font-display text-base sm:text-lg font-medium text-foreground cursor-pointer"
                    >
                      <span>{it.name}</span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-transparent text-[#2F5D50] transition-colors duration-300 group-hover:bg-[#2F5D50]/10"
                      >
                        <HiPlus className="h-4 w-4" />
                      </motion.span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {it.desc}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ))}
      </motion.div>
    </Section>
  );
}


/* ---------------- TRUST ---------------- */
import trustImage from "@/assets/trust-team.jpg";

const trustPoints = [
  "Certified NetSuite Experts",
  "Enterprise-Grade Solutions",
  "Proven Implementation Methodology",
  "Dedicated Support Team",
  "Custom Automation & Integrations",
  "Long-Term Strategic Partnership",
];

export function Trust() {
  return (
    <section className="relative py-20 sm:py-24 md:py-32 lg:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="group relative order-1"
          >
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-[#2F5D50]/15 via-[#5E8B7E]/10 to-transparent blur-2xl" />
            <div className="overflow-hidden rounded-3xl shadow-[0_30px_80px_-30px_rgba(47,93,80,0.45)] ring-1 ring-[#DDE8E0] transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_40px_100px_-30px_rgba(47,93,80,0.6)]">
              <img
                src={trustImage}
                alt="Buffer Ops consulting team collaborating on enterprise strategy"
                loading="lazy"
                width={1280}
                height={1280}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
              />
            </div>
          </motion.div>

          {/* Content side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="order-2"
          >
            <SectionLabel>Credibility</SectionLabel>
            <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-[44px] lg:text-5xl">
              Why Leading Businesses{" "}
              <span className="text-gradient-gold">Choose Us</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground md:text-xl">
              Buffer Ops partners with ambitious enterprises to deliver
              NetSuite expertise rooted in reliability, innovation, and measurable
              customer success — built to scale with your business for the long run.
            </p>

            <motion.ul
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              className="mt-10 grid gap-4 sm:grid-cols-2"
            >
              {trustPoints.map((p) => (
                <motion.li
                  key={p}
                  variants={fadeUp}
                  className="flex items-start gap-3 rounded-xl glass px-4 py-3 transition hover:border-[#5E8B7E]/40"
                >
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2F5D50] to-[#244a40] text-white shadow-[0_6px_18px_-6px_rgba(47,93,80,0.6)]">
                    <HiOutlineCheckBadge className="h-4 w-4" />
                  </span>
                  <span className="text-base font-medium leading-snug text-foreground md:text-lg">
                    {p}
                  </span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- STATS ---------------- */
function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toString());
  const [val, setVal] = useState("0");
  useEffect(() => {
    if (!inView) return;
    const controls = animate(mv, to, { duration: 2, ease: [0.22, 1, 0.36, 1] });
    const unsub = rounded.on("change", (v) => setVal(v));
    return () => {
      controls.stop();
      unsub();
    };
  }, [inView, to, mv, rounded]);
  return (
    <span ref={ref} className="font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
      <span className="text-gradient-premium">{val}</span>
      <span className="text-[#5E8B7E]">{suffix}</span>
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative py-16 sm:py-20 md:py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-80 w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2F5D50]/8 blur-[120px]" />
      </div>
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="rounded-3xl glass-strong p-6 sm:p-10 md:p-14">

          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <Counter to={s.value} suffix={s.suffix} />
                <div className="mt-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- FAQ ---------------- */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <Section id="faq" label="FAQ" title={<>Frequently Asked <span className="text-gradient-gold">Questions</span></>}>
      <div className="mx-auto mt-14 max-w-3xl space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className={`overflow-hidden rounded-2xl glass transition ${isOpen ? "border-[#5E8B7E]/30" : ""}`}
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 p-6 text-left"
              >
                <span className="font-display text-base font-semibold">{f.q}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full glass text-[#5E8B7E]"
                >
                  <HiChevronDown className="h-4 w-4" />
                </motion.span>
              </button>
              <motion.div
                initial={false}
                animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------------- CONTACT ---------------- */
export function Contact() {
  return (
    <Section id="contact" label="Get In Touch" title={<>Let's Transform Your Business with <span className="text-gradient-premium">NetSuite</span></>}>
      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-6">
          <p className="text-base leading-relaxed text-muted-foreground">
            Book a free strategy call with our certified NetSuite consultants.
            We'll map your ERP roadmap and share a transparent proposal within 48 hours.
          </p>
          <div className="space-y-3">
            {[
              { icon: HiOutlineEnvelope, label: "Email", value: "nssupport.in@gmail.com", href: "mailto:nssupport.in@gmail.com" },
              { icon: FaLinkedin, label: "LinkedIn", value: "linkedin.com/in/ns-support-836384421", href: "https://linkedin.com/in/ns-support-836384421" },
            ].map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl glass p-4 transition hover:border-[#5E8B7E]/30"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#2F5D50]/20 to-[#5E8B7E]/10 text-[#5E8B7E] ring-1 ring-[#DDE8E0]">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">{c.label}</div>
                  <div className="text-sm font-medium">{c.value}</div>
                </div>
                <HiArrowRight className="ml-auto h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-[#5E8B7E]" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl glass-strong p-8 md:p-10"
        >
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#2F5D50]/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#5E8B7E]/15 blur-3xl" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              <span className="h-1 w-1 rounded-full bg-[#5E8B7E]" /> Ready when you are
            </div>
            <h3 className="mt-5 font-display text-3xl font-semibold leading-tight md:text-4xl">
              Book a free <span className="text-gradient-gold">NetSuite consultation</span>
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              No forms. Reach us directly via email, phone, or WhatsApp and a certified
              NetSuite expert will respond within one business day.
            </p>

            <div className="mt-7 space-y-3">
              <a
                href="mailto:nssupport.in@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-3 rounded-full bg-gradient-to-r from-[#2F5D50] to-[#244a40] px-6 py-3.5 text-sm font-medium text-white shadow-[0_10px_40px_-10px_rgba(47,93,80,0.6)] transition hover:shadow-[0_14px_50px_-8px_rgba(47,93,80,0.8)]"
              >
                <span className="inline-flex items-center gap-2">
                  <HiOutlineEnvelope className="h-4 w-4" /> Email Our Team
                </span>
                <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
              <a
                href="https://linkedin.com/in/ns-support-836384421"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-between gap-3 rounded-full glass px-6 py-3.5 text-sm font-medium text-foreground transition hover:border-[#5E8B7E]/40 hover:text-[#5E8B7E]"
              >
                <span className="inline-flex items-center gap-2">
                  <FaLinkedin className="h-4 w-4 text-[#5E8B7E]" /> Connect on LinkedIn
                </span>
                <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#DDE8E0] pt-6 text-center">
              {[
                { v: "48h", l: "Response" },
                { v: "Free", l: "Consultation" },
                { v: "NDA", l: "On Request" },
              ].map((b) => (
                <div key={b.l}>
                  <div className="font-display text-xl font-semibold text-gradient-gold">{b.v}</div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{b.l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}


/* ---------------- FOOTER ---------------- */
export function Footer({ onOpenModal }: { onOpenModal?: (type: "privacy" | "terms") => void }) {
  return (
    <footer className="relative mt-20 border-t border-[#DDE8E0]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#5E8B7E]/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-display text-xl font-bold tracking-tight text-foreground">
                Buffer Ops
              </span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Transforming businesses with NetSuite excellence — consulting, development,
              and managed support for enterprises worldwide.
            </p>
          </div>

          <FooterCol title="Services" items={["Implementation", "SuiteScript", "Integrations", "Support"]} />
          <FooterCol title="Industries" items={["Manufacturing", "Retail", "E-commerce", "Healthcare"]} />

          <div>
            <h4 className="font-display text-xs uppercase tracking-[0.25em] text-[#5E8B7E]">Get In Touch</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <a
                  href="mailto:nssupport.in@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-foreground"
                >
                  nssupport.in@gmail.com
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href="https://linkedin.com/in/ns-support-836384421"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full glass text-muted-foreground transition hover:border-[#5E8B7E]/30 hover:text-[#5E8B7E]"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:nssupport.in@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full glass text-muted-foreground transition hover:border-[#5E8B7E]/30 hover:text-[#5E8B7E]"
                aria-label="Email"
              >
                <HiOutlineEnvelope className="h-4 w-4" />
              </a>
            </div>
          </div>

        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#DDE8E0] pt-8 text-xs text-muted-foreground md:flex-row">
          <div>© 2026 Buffer Ops. All Rights Reserved.</div>
          <div className="flex gap-6">
            <button onClick={() => onOpenModal?.("privacy")} className="hover:text-foreground cursor-pointer transition-colors">Privacy</button>
            <button onClick={() => onOpenModal?.("terms")} className="hover:text-foreground cursor-pointer transition-colors">Terms</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  const href = title === "Services" ? "#services" : "#industries";
  return (
    <div>
      <h4 className="font-display text-xs uppercase tracking-[0.25em] text-[#5E8B7E]">{title}</h4>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i}>
            <a href={href} className="text-sm text-muted-foreground transition hover:text-foreground">{i}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------- Section helper ---------------- */
function Section({
  id,
  label,
  title,
  children,
}: {
  id?: string;
  label: string;
  title: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative py-16 sm:py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="flex flex-col items-center text-center"
        >
          <SectionLabel>{label}</SectionLabel>
          <h2 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl md:text-[44px] lg:text-5xl">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}

/* ---------------- LEGAL MODAL ---------------- */
export function LegalModal({
  isOpen,
  type,
  onClose,
}: {
  isOpen: boolean;
  type: "privacy" | "terms" | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen && type && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative z-10 w-full max-w-3xl max-h-[80vh] overflow-y-auto rounded-3xl glass-strong p-6 md:p-10 shadow-2xl border border-[#DDE8E0] focus:outline-none"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full glass text-muted-foreground transition hover:border-[#5E8B7E]/50 hover:text-[#5E8B7E] cursor-pointer"
              aria-label="Close modal"
            >
              <HiXMark className="h-5 w-5" />
            </button>

            {type === "privacy" ? (
              <div className="prose prose-slate max-w-none">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#2F5D50] border-b border-[#DDE8E0] pb-4 mb-6">
                  Privacy Policy
                </h2>
                <div className="space-y-4 text-sm md:text-base leading-relaxed text-muted-foreground">
                  <p><strong>Last Updated: July 2026</strong></p>
                  <p>
                    At <strong>Buffer Ops</strong>, we respect your privacy and are committed to protecting it. This Privacy Policy describes how we handle information when you visit our website or interact with our NetSuite consulting and development services.
                  </p>
                  
                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">1. Information We Collect</h3>
                  <p>
                    We only collect information that you voluntarily provide to us. This includes:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Contact details such as your email address (e.g., when communicating via email with our team).</li>
                    <li>LinkedIn profile information when you connect or contact us through our social channels.</li>
                    <li>Business operations data, project requirements, and technical logs shared with us during discovery calls or technical consultations.</li>
                  </ul>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">2. How We Use Your Information</h3>
                  <p>
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Provide, maintain, and optimize our NetSuite consulting, implementation, SuiteScript, and integration services.</li>
                    <li>Respond to your inquiries, deliver proposal specifications, and provide customer support.</li>
                    <li>Comply with legal obligations and safeguard our operations.</li>
                  </ul>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">3. Data Security & Confidentiality</h3>
                  <p>
                    We implement industry-standard administrative, physical, and technical security controls to protect your data. All NetSuite sandboxes, production accesses, and client documentation are handled under strict confidentiality. We sign Non-Disclosure Agreements (NDAs) on request. We never sell, lease, or share your data with third parties.
                  </p>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">4. Contact Us</h3>
                  <p>
                    If you have questions about this Privacy Policy or wish to request data deletion, please contact us at:
                    <br />
                    Email: <a href="mailto:nssupport.in@gmail.com" target="_blank" rel="noopener noreferrer" className="text-[#2F5D50] font-medium underline hover:text-[#5E8B7E]">nssupport.in@gmail.com</a>
                  </p>
                </div>
              </div>
            ) : (
              <div className="prose prose-slate max-w-none">
                <h2 className="font-display text-2xl md:text-3xl font-bold text-[#2F5D50] border-b border-[#DDE8E0] pb-4 mb-6">
                  Terms of Service
                </h2>
                <div className="space-y-4 text-sm md:text-base leading-relaxed text-muted-foreground">
                  <p><strong>Last Updated: July 2026</strong></p>
                  <p>
                    Welcome to <strong>Buffer Ops</strong>. By accessing our website or engaging our services, you agree to comply with and be bound by the following Terms of Service.
                  </p>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">1. Scope of Services</h3>
                  <p>
                    Buffer Ops provides premium NetSuite consulting, ERP implementations, SuiteScript development, workflow automations, third-party integrations, and ongoing administration support. Specific deliverables, project milestones, and pricing will be defined in a signed Statement of Work (SOW).
                  </p>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">2. Client Cooperation & Access</h3>
                  <p>
                    To deliver NetSuite configurations, integrations, or customizations, we require timely access to your NetSuite environment (sandbox/production), API credentials, and required documentation. Delays in providing access may impact project delivery timelines.
                  </p>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">3. Intellectual Property</h3>
                  <p>
                    Unless specified otherwise in an SOW, all custom scripts, workflows, page designs, and system integrations developed for you will become your intellectual property upon full payment of the project fees. Buffer Ops retains the rights to general-purpose code snippets, generic utility functions, and background development methodologies.
                  </p>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">4. Limitation of Liability</h3>
                  <p>
                    Buffer Ops delivers services using certified experts following industry best practices. However, we are not liable for system downtime, data loss, API limits exceeded, or business disruption resulting from software platform updates, third-party connector failures, or client modifications made outside of our managed support contract.
                  </p>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">5. Governing Law</h3>
                  <p>
                    These terms are governed by the laws of India, without regard to conflict of law principles. Any disputes shall be subject to the exclusive jurisdiction of the competent courts in India.
                  </p>

                  <h3 className="font-display text-lg font-semibold text-foreground mt-6">6. Contact Info</h3>
                  <p>
                    For inquiries regarding these Terms, please contact us at:
                    <br />
                    Email: <a href="mailto:nssupport.in@gmail.com" target="_blank" rel="noopener noreferrer" className="text-[#2F5D50] font-medium underline hover:text-[#5E8B7E]">nssupport.in@gmail.com</a>
                  </p>
                </div>
              </div>
            )}

            <div className="mt-8 border-t border-[#DDE8E0] pt-6 flex justify-end">
              <button
                onClick={onClose}
                className="rounded-full bg-gradient-to-r from-[#2F5D50] to-[#244a40] px-6 py-2.5 text-sm font-medium text-white shadow-md hover:shadow-lg transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
