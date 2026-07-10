import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiBars3, HiXMark } from "react-icons/hi2";
import { nav } from "@/data/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 bg-background border-b border-[#DDE8E0] transition-all duration-500 ${
        scrolled ? "py-3 shadow-[0_4px_20px_rgba(38,50,56,0.05)]" : "py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#home" className="group flex items-center gap-1">
          <span className="font-display text-2xl font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-[#2F5D50]">
            Buffer Ops
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-[#DDE8E0]/60 hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="group relative hidden overflow-hidden rounded-full bg-gradient-to-r from-[#2F5D50] to-[#244a40] px-5 py-2.5 text-sm font-medium text-white shadow-[0_8px_30px_-8px_rgba(47,93,80,0.6)] transition hover:shadow-[0_12px_40px_-6px_rgba(47,93,80,0.8)] md:inline-flex"
          >
            <span className="relative z-10">Book Consultation</span>
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-[#5E8B7E] to-[#2F5D50] transition-transform duration-500 group-hover:translate-x-0" />
            <span className="absolute inset-0 z-10 flex items-center justify-center text-sm font-medium opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              Book Consultation
            </span>
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full glass lg:hidden"
            aria-label="Menu"
          >
            {open ? <HiXMark className="h-5 w-5" /> : <HiBars3 className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden"
          >
            <div className="mx-6 mt-3 rounded-2xl bg-background border border-[#DDE8E0] shadow-lg p-4">
              <div className="flex flex-col">
                {nav.map((n) => (
                  <a
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition hover:bg-[#DDE8E0]/60 hover:text-foreground"
                  >
                    {n.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 rounded-full bg-[#2F5D50] px-4 py-3 text-center text-sm font-medium text-white"
                >
                  Book Consultation
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
