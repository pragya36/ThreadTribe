"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilamentBackground from "@/components/FilamentBackground";
import styles from "./page.module.css";

export default function AboutPage() {
  return (
    <main className={styles.container}>
      <Navbar />
      <FilamentBackground />

      <section className={styles.hero}>
        <motion.span 
          className={styles.label}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          Our Story
        </motion.span>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Layer by Layer. <br />
          <span style={{ color: "var(--primary)" }}>Thread by Thread.</span>
        </motion.h1>
      </section>

      <section className={styles.content}>
        <motion.div 
          className={styles.textBlock}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>
            ThreadTribe was born at the intersection of <span className={styles.highlight}>digital precision</span> and 
            <span className={styles.highlight}> human craftsmanship</span>. 
            We believe that home decor shouldn't just inhabit a space—it should transform it.
          </p>
          <br />
          <p>
            Our name is a tribute to the "threads" of sustainable PLA and PETG that form the DNA of our creations. 
            Each product is digitally sculpted and then meticulously realized through 3D printing technology, 
            layer by microscopic layer.
          </p>
        </motion.div>

        <motion.div 
          className={styles.textBlock}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <p>
            From the intricate geometric shadows of our <span className={styles.highlight}>Luminous Portals</span> to 
            the organic, flowing rhythms of our <span className={styles.highlight}>Auraform Vases</span>, 
            every piece tells a story of mathematical beauty and physical presence.
          </p>
          <br />
          <p>
            We are more than a store. We are a tribe of creators, explorers, and design enthusiasts who 
            find wonder in the intersection of code and matter.
          </p>
        </motion.div>
      </section>

      <section className={styles.imageSection}>
        <Image 
          src="/images/vase.png" 
          alt="3D Printing Detail" 
          fill 
          style={{ objectFit: "cover", opacity: 0.4 }}
        />
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-outfit)", fontSize: "4vw", fontWeight: 800, textTransform: "uppercase" }}>
            The Future is Functional Art
          </h2>
        </div>
      </section>

      <Footer />
    </main>
  );
}
