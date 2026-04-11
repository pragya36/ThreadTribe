"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilamentBackground from "@/components/FilamentBackground";
import ProductCard from "@/components/ProductCard";
import { products, Product } from "@/lib/products";
import styles from "./page.module.css";

const categories = ["All", "Lamps", "Light boxes", "Pots & Vases", "Keychains"];

export default function CollectionPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className={styles.container}>
      <Navbar />
      <FilamentBackground />

      <header className={styles.header}>
        <div className="editorial-grid" style={{ padding: 0 }}>
          <div style={{ gridColumn: "span 12" }}>
            <h1 className={styles.title}>The Collection</h1>
            <p className={styles.subtitle}>
              Browse our curated selection of handcrafted pieces, where digital precision meets the warmth of artisanal design.
            </p>
          </div>
        </div>
      </header>

      <div className={styles.filterBar}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`${styles.filterBtn} ${activeCategory === cat ? styles.filterBtnActive : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className={styles.productGrid}>
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </section>

      <Footer />
    </main>
  );
}
