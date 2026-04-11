"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Script from "next/script";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilamentBackground from "@/components/FilamentBackground";
import { useCart } from "@/context/CartContext";
import styles from "./page.module.css";

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // 1. Create order on the server
      const res = await fetch("/api/razorpay/order", {
        method: "POST",
        body: JSON.stringify({ amount: cartTotal }),
      });
      const order = await res.json();

      if (!order.id) throw new Error("Order creation failed");

      // 2. Initialize Razorpay Checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "rzp_test_placeholder",
        amount: order.amount,
        currency: order.currency,
        name: "ThreadTribe",
        description: "Handcrafted 3D Art Purchase",
        order_id: order.id,
        handler: async (response: any) => {
          // 3. Verify payment signature on server
          const verifyRes = await fetch("/api/razorpay/verify", {
            method: "POST",
            body: JSON.stringify(response),
          });
          const result = await verifyRes.json();

          if (result.status === "success") {
            alert("Payment Successful! Your Tribal piece is now in the queue.");
            clearCart();
            window.location.href = "/";
          } else {
            alert("Payment Verification Failed. Please contact support.");
          }
        },
        theme: {
          color: "#75b4F6",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Something went wrong with the payment process.");
    }
  };

  return (
    <main className={styles.container}>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />
      <Navbar />
      <FilamentBackground />

      <section className={styles.layout}>
        {/* Left Side: Shipping Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className={styles.sectionTitle}>Review & Shipping</h1>
          
          <form className={styles.form} onSubmit={handlePlaceOrder}>
            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>First Name</label>
                <input type="text" className={styles.input} required placeholder="John" />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Last Name</label>
                <input type="text" className={styles.input} required placeholder="Doe" />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Email Address</label>
              <input type="email" className={styles.input} required placeholder="john@example.com" />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Street Address</label>
              <input type="text" className={styles.input} required placeholder="Studio 11, Green Valley" />
            </div>

            <div className={styles.row}>
              <div className={styles.inputGroup}>
                <label className={styles.label}>City</label>
                <input type="text" className={styles.input} required placeholder="Bengaluru" />
              </div>
              <div className={styles.inputGroup}>
                <label className={styles.label}>Zip Code</label>
                <input type="text" className={styles.input} required placeholder="560103" />
              </div>
            </div>

            <button type="submit" className={styles.placeOrderBtn}>
              Confirm Order
            </button>
          </form>
        </motion.div>

        {/* Right Side: Order Summary */}
        <motion.div 
          className={styles.summary}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className={styles.sectionTitle}>Order Breakdown</h2>
          
          <div className={styles.itemsList}>
            {cart.map((item) => (
              <div key={item.id} className={styles.itemRow}>
                <div>
                  <span className={styles.itemName}>{item.name}</span>
                  <div className={styles.itemQty}>Quantity: {item.quantity}</div>
                </div>
                <span>{formatPrice(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>

          <div className={styles.totals}>
            <div className={styles.totalLine}>
              <span>Items Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
            <div className={styles.totalLine}>
              <span>Shipping</span>
              <span style={{ color: "var(--primary)", fontWeight: 700 }}>FREE</span>
            </div>
            <div className={styles.grandTotal}>
              <span>Total</span>
              <span>{formatPrice(cartTotal)}</span>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
