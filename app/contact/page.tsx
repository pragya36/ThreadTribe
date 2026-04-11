"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilamentBackground from "@/components/FilamentBackground";
import styles from "./page.module.css";

export default function ContactPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message received. The Tribe will reach out soon.");
  };

  return (
    <main className={styles.container}>
      <Navbar />
      <FilamentBackground />

      <header className={styles.header}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          Connect
        </motion.h1>
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Have a custom project in mind or a question about our process? We're here to bridge the gap.
        </motion.p>
      </header>

      <section className={styles.content}>
        <motion.form 
          className={styles.form}
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className={styles.inputGroup}>
            <label className={styles.label}>Name</label>
            <input type="text" className={styles.input} required placeholder="Full Name" />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Email</label>
            <input type="email" className={styles.input} required placeholder="email@example.com" />
          </div>

          <div className={styles.inputGroup}>
            <label className={styles.label}>Message</label>
            <textarea 
              className={`${styles.input} ${styles.textarea}`} 
              required 
              placeholder="Tell us about your project..."
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Send Message
          </button>
        </motion.form>

        <motion.div 
          className={styles.infoSection}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className={styles.infoBlock}>
            <h3 className={styles.infoLabel}>General Inquiries</h3>
            <p className={styles.infoText}>
              threadtribestore@gmail.com <br />
              Mon - Sat | 10am - 6pm IST
            </p>
          </div>

          <div className={styles.infoBlock}>
            <h3 className={styles.infoLabel}>Studio Location</h3>
            <p className={styles.infoText}>
              Wing 11, Sobha Dream Acres <br />
              Panathur, Bengaluru <br />
              Karnataka, India
            </p>
          </div>

          <div className={styles.infoBlock}>
            <h3 className={styles.infoLabel}>Follow the Process</h3>
            <p className={styles.infoText}>
              Instagram: @threadtribe_ <br />
              LinkedIn: ThreadTribe
            </p>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
