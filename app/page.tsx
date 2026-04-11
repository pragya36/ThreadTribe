"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilamentBackground from "@/components/FilamentBackground";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <FilamentBackground />

      {/* Hero Section */}
      <section className={styles.hero}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className={styles.sectionLabel}>Innovation meets Art</div>
          <h1 className={styles.heroTitle}>
            Thread<br /> 
            <span style={{ color: "var(--primary)" }}>Tribe</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Redefining home decor through the lens of 3D technology. 
            Every piece is a symphony of layers, light, and mathematical precision.
          </p>
          <Link href="/collection" className={styles.cta}>
            Explore Collection
          </Link>
        </motion.div>

        <div className={styles.scrollIndicator}>
          <div className={styles.scrollLine} />
        </div>
      </section>

      {/* Featured Collection - Editorial Grid */}
      <section id="collections" style={{ padding: "4rem 0" }}>
        <div className={styles.sectionLabel}>Curated Selection</div>
        <div className={styles.editorialGrid}>
          <div className={`${styles.bentoLarge} ${styles.bentoCard}`}>
            <Image 
              src="/images/lamp.png" 
              alt="Luminous Portal Lamp" 
              fill 
              style={{ objectFit: "cover", opacity: 0.8 }}
            />
            <div className={styles.cardContent}>
              <h2 className={styles.cardTitle}>Luminous Portal</h2>
              <p style={{ opacity: 0.6 }}>Intricate geometric shadows meet warm artisanal light.</p>
            </div>
          </div>

          <div className={`${styles.bentoSmall} ${styles.bentoCard}`}>
            <Image 
              src="/images/vase.png" 
              alt="Filament Flow Vase" 
              fill 
              style={{ objectFit: "cover", opacity: 0.6 }}
            />
            <div className={styles.cardContent}>
              <h2 className={styles.cardTitle}>Fluid Forms</h2>
              <p style={{ opacity: 0.6 }}>Vases defined by the organic rhythm of 3D layers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Ethos Section */}
      <section className={styles.hero} style={{ minHeight: "60vh", padding: "8rem 2rem" }}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div className={styles.sectionLabel}>The Process</div>
          <h2 className={styles.heroTitle} style={{ fontSize: "clamp(2rem, 6vw, 4rem)" }}>
            A Thousand <br /> Small Connections
          </h2>
          <p className={styles.heroSubtitle}>
            Our name comes from the "threads" of PLA and PETG that build our objects. 
            Each layer is a deliberate step in a journey from digital concept to physical reality.
          </p>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
