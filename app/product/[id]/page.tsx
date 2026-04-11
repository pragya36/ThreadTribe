import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products, Product } from "@/lib/products";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilamentBackground from "@/components/FilamentBackground";
import styles from "./page.module.css";
import AddToCartButton from "@/components/AddToCartButton";

interface ProductPageProps {
  params: { id: string };
}

// Dynamic Metadata Generation for SEO
export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  
  if (!product) {
    return {
      title: "Product Not Found | ThreadTribe",
    };
  }

  return {
    title: `${product.name} | ThreadTribe Modern 3D Art`,
    description: `Buy ${product.name} at ThreadTribe. A premium handcrafted 3D-printed ${product.category.toLowerCase()} piece designed with digital precision. Available in India.`,
    alternates: {
      canonical: `https://threadtribe.co/product/${product.id}`,
    },
    openGraph: {
      title: `${product.name} | ThreadTribe`,
      description: `Premium 3D-printed ${product.category.toLowerCase()} by ThreadTribe. Handcrafted with precision.`,
      url: `https://threadtribe.co/product/${product.id}`,
      siteName: 'ThreadTribe',
      images: [
        {
          url: `https://threadtribe.co${product.image}`,
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${product.name} | ThreadTribe`,
      description: `Premium 3D-printed ${product.category.toLowerCase()} by ThreadTribe.`,
      images: [`https://threadtribe.co${product.image}`],
    },
  };
}

// Generate static paths for all products (SSG for better speed)
export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Structured Data (JSON-LD) for Google Rich Results
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "image": `https://threadtribe.co${product.image}`,
    "description": `Premium 3D-printed ${product.category.toLowerCase()} by ThreadTribe. Handcrafted with digital precision and eco-friendly materials.`,
    "sku": product.id,
    "mpn": product.id,
    "brand": {
      "@type": "Brand",
      "name": "ThreadTribe"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://threadtribe.co/product/${product.id}`,
      "priceCurrency": "INR",
      "price": product.price,
      "priceValidUntil": "2026-12-31",
      "itemCondition": "https://schema.org/NewCondition",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "ThreadTribe"
      }
    }
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://threadtribe.co"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Collection",
        "item": "https://threadtribe.co/collection"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": product.category,
        "item": `https://threadtribe.co/collection?category=${encodeURIComponent(product.category)}`
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": product.name,
        "item": `https://threadtribe.co/product/${product.id}`
      }
    ]
  };

  return (
    <main className={styles.container}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <FilamentBackground />

      <div className={styles.productWrapper}>
        <div className={styles.imageSection}>
          <div className={styles.imageContainer}>
            <Image
              src={product.image}
              alt={`${product.name} - Handcrafted 3D Printed ${product.category.slice(0, -1)} by ThreadTribe`}
              fill
              priority
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>

        <div className={styles.infoSection}>
          <nav className={styles.breadcrumb}>
            <Link href="/collection">Collection</Link>
            <span>/</span>
            <span style={{ color: "var(--primary)" }}>{product.category}</span>
          </nav>

          <h1 className={styles.title}>{product.name}</h1>

          <div className={styles.priceContainer}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className={styles.originalPrice}>{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <p className={styles.description}>
            This {product.category.toLowerCase()} is a testament to the beauty of additive manufacturing. 
            Meticulously built layer by layer, it features intricate geometric patterns 
            that are only possible through advanced 3D printing technology.
          </p>

          <div className={styles.specs}>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Material</span>
              <span className={styles.specValue}>Eco-friendly PLA</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Process</span>
              <span className={styles.specValue}>FDM 3D Printing</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Category</span>
              <span className={styles.specValue}>{product.category}</span>
            </div>
            <div className={styles.specItem}>
              <span className={styles.specLabel}>Origin</span>
              <span className={styles.specValue}>Handcrafted in India</span>
            </div>
          </div>

          {product.collections && (
            <div className={styles.collectionInfo}>
              <h3 className={styles.collectionTitle}>Part of the {product.collections[0]} Series</h3>
              <p style={{ fontSize: "0.85rem", opacity: 0.6 }}>
                A themed exploration of pop culture icons through minimalist design.
              </p>
            </div>
          )}

          <div className={styles.actionArea}>
            <AddToCartButton 
              product={product} 
              className={styles.addToCartBtn} 
            />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
