import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // cargar carrito desde localStorage
  useEffect(() => {
    const data = localStorage.getItem("cart");
    if (data) setCart(JSON.parse(data));
  }, []);

  // guardar en localStorage
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // agregar producto
  const addToCart = (producto) => {
    setCart((prev) => {
      const existe = prev.find(
        (p) => p.id_producto === producto.id_producto
      );

      if (existe) {
        return prev.map((p) =>
          p.id_producto === producto.id_producto
            ? { ...p, cantidad: p.cantidad + 1 }
            : p
        );
      }

      return [...prev, { ...producto, cantidad: 1 }];
    });
  };

  // eliminar producto
  const removeFromCart = (id) => {
    setCart((prev) =>
      prev.filter((p) => p.id_producto !== id)
    );
  };

  // cambiar cantidad
  const updateQuantity = (id, cantidad) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id_producto === id
          ? { ...p, cantidad }
          : p
      )
    );
  };

  // limpiar carrito
  const clearCart = () => setCart([]);

  const total = cart.reduce(
    (acc, item) =>
      acc + item.precio * item.cantidad,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);