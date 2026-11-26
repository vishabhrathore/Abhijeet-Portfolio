import { AnimatePresence, motion } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTheme } from "./ThemeContext";
import { profile } from "../data/portfolio";

const navItems = ["About", "Experience", "Skills", "Awards", "Contact"];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const ThemeButton = ({ mobile = false }: { mobile?: boolean }) => (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
      className={mobile
        ? "theme-toggle theme-toggle-mobile"
        : "theme-toggle"}
    >
      {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
      {!mobile && <span>{theme === "light" ? "Dark" : "Light"}</span>}
    </button>
  );

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
        className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}
      >
        <div className="nav-inner">
          <a href="#top" className="brand" aria-label="Back to top">
            <span>{profile.initials}</span>
          </a>

          <div className="nav-links">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
            <ThemeButton />
          </div>

          <div className="nav-mobile-actions">
            <ThemeButton mobile />
            <button type="button" className="menu-button" onClick={() => setMobileOpen(true)} aria-label="Open menu">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, x: "100%" }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: "100%" }}>
            <button type="button" className="menu-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={22} /></button>
            {navItems.map((item, index) => (
              <motion.a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMobileOpen(false)} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>{item}</motion.a>
            ))}
            <p>{profile.location}<br />{profile.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
