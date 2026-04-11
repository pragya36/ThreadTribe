import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import styles from "./ProductCard.module.css";

import Link from "next/link";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div 
      className={styles.card}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <Link href={`/product/${product.id}`} className={styles.linkOverlay}>
        {product.isNew && <div className={styles.badge}>New</div>}
        {product.isSale && <div className={`${styles.badge} ${styles.badgeSale}`}>Sale</div>}
        
        <div className={styles.imageWrapper}>
          <Image 
            src={product.image} 
            alt={product.name}
            fill
            className={styles.image}
          />
          <button 
            className={styles.addToCartBtn}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addToCart(product);
            }}
          >
            <Plus size={20} />
          </button>
        </div>

        <div className={styles.content}>
          <span className={styles.category}>{product.category}</span>
          <h3 className={styles.title}>{product.name}</h3>
          
          <div className={styles.priceContainer}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className={styles.originalPrice}>{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
