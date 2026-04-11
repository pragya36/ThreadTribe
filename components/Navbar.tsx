"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, onOpen } = useCart();

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== "undefined") {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          // scrolling down
          setIsVisible(false);
        } else {
          // scrolling up
          setIsVisible(true);
        }
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener("scroll", controlNavbar);
    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

  return (
    <>
      <nav className={`${styles.navbar} ${isVisible ? styles.visible : styles.hidden} ${isMenuOpen ? styles.menuOpen : ""}`}>
        <div className={styles.logo}>
          <Link href="/" onClick={() => setIsMenuOpen(false)}>ThreadTribe</Link>
        </div>

        <div className={styles.navLinks}>
          <Link href="/collection" className={styles.navLink}>Collection</Link>
          <Link href="/parallel-worlds" className={styles.navLink}>Parallel Worlds</Link>
          <Link href="/about" className={styles.navLink}>About</Link>
          <Link href="/contact" className={styles.navLink}>Contact</Link>
        </div>

        <div className={styles.actions}>
          <button className={styles.cartBtn} onClick={onOpen}>
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <motion.span 
                className={styles.cartCount}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                {cartCount}
              </motion.span>
            )}
          </button>
          
          <button 
            className={styles.menuBtn} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <motion.div 
          className={styles.filamentLine}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className={styles.mobileMenu}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className={styles.mobileLinks}>
              <Link href="/collection" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                Collection
              </Link>
              <Link href="/parallel-worlds" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                Parallel Worlds
              </Link>
              <Link href="/about" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                About
              </Link>
              <Link href="/contact" className={styles.mobileLink} onClick={() => setIsMenuOpen(false)}>
                Contact
              </Link>
            </div>
            
            <div className={styles.mobileFooter}>
              <p>© 2024 THREADTRIBE. LAYERS BY DESIGN.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
