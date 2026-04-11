"use client";

import React from "react";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilamentBackground from "@/components/FilamentBackground";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import styles from "./page.module.css";

const thematicCollections = ["Harry Potter", "Stranger Things", "Anime"];

export default function ParallelWorldsPage() {
  return (
    <main className={styles.container}>
      <Navbar />
      <FilamentBackground />

      <header className={styles.header}>
        <h1 className={styles.title}>Parallel Worlds</h1>
        <p className={styles.subtitle}>
          The intersection of fandom, art, and technology. Explore our themed collections inspired by global icons.
        </p>
      </header>

      {thematicCollections.map((theme) => {
        const themedProducts = products.filter(p => p.collections?.includes(theme as any));
        if (themedProducts.length === 0) return null;

        return (
          <section key={theme} className={styles.collectionSection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>{theme}</h2>
              <div className={styles.sectionDivider} />
            </div>
            <div className={styles.grid}>
              {themedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        );
      })}

      <Footer />
    </main>
  );
}
