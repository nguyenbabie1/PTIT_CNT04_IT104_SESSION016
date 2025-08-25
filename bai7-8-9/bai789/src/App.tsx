import React, { useState } from "react";
import { products } from "./data/product";
import type { Product } from "./data/product";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import Cart from "./components/Card";
import type { CartItem } from "./components/Card";
import "./components/style.css";

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === product.id);
      if (exist) {
        return prev.map((p) => (p.id === product.id ? { ...p, qty: p.qty + 1 } : p));
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const increaseQty = (item: CartItem) => {
    setCart((prev) => prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + 1 } : p)));
  };

  const decreaseQty = (item: CartItem) => {
    setCart((prev) =>
      prev.map((p) => (p.id === item.id && p.qty > 1 ? { ...p, qty: p.qty - 1 } : p))
    );
  };

  const removeItem = (item: CartItem) => {
    setCart((prev) => prev.filter((p) => p.id !== item.id));
  };

  return (
    <div>
      <Header cartCount={cart.length} onToggleCart={() => setShowCart(!showCart)} />
      <ProductList products={products} onAddToCart={addToCart} />
      {showCart && (
        <Cart cart={cart} onIncrease={increaseQty} onDecrease={decreaseQty} onRemove={removeItem} />
      )}
    </div>
  );
}
