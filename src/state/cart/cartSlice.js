import { createSlice } from "@reduxjs/toolkit";

function itemKey({ productId, category, color }) {
  return `${category}:${productId}:${color ?? "default"}`;
}

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {
    addToCart(current, action) {
      const {
        productId,
        category,
        name,
        thumbnail,
        price,
        discountRate,
        color,
        quantity = 1,
      } = action.payload;

      const key = itemKey({ productId, category, color });
      const existing = current.items.find((item) => item.key === key);

      if (existing) {
        existing.quantity += quantity;
        return;
      }

      current.items.push({
        key,
        productId,
        category,
        name,
        thumbnail,
        price: typeof price === "number" ? price : null,
        discountRate:
          typeof discountRate === "number" ? discountRate : null,
        color: color ?? null,
        quantity,
      });
    },
    updateCartQuantity(current, action) {
      const { key, quantity } = action.payload;
      if (quantity < 1) {
        current.items = current.items.filter((entry) => entry.key !== key);
        return;
      }
      const item = current.items.find((entry) => entry.key === key);
      if (!item) return;
      item.quantity = quantity;
    },
    removeFromCart(current, action) {
      current.items = current.items.filter((item) => item.key !== action.payload);
    },
    clearCart(current) {
      current.items = [];
    },
  },
});

export const { addToCart, updateCartQuantity, removeFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
