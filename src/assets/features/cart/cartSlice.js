import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  deliveryMethod: 'pickup',
  deliveryCost: 0,
};
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // ➕ DODAJ DO KOSZYKA
    addToCart: (state, action) => {
      const { id, variant } = action.payload;

      const existingItem = state.items.find((item) => {
        // produkt z wariantem
        if (variant && item.variant) {
          return item.id === id && item.variant.id === variant.id;
        }

        // produkt prosty
        if (!variant && !item.variant) {
          return item.id === id;
        }

        return false;
      });

      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },

    // ➖ USUŃ Z KOSZYKA
    removeFromCart: (state, action) => {
      const { id, variantId } = action.payload;

      state.items = state.items.filter((item) => {
        // wariant
        if (variantId && item.variant) {
          return !(item.id === id && item.variant.id === variantId);
        }

        // produkt prosty
        if (!variantId && !item.variant) {
          return item.id !== id;
        }

        return true;
      });
    },
    setDelivery(state, action) {
  state.deliveryMethod = action.payload;
  state.deliveryCost = action.payload === 'courier' ? 20 : 0;
},

    // 🔄 ZMIEŃ ILOŚĆ
    updateQuantity: (state, action) => {
      const { id, variantId, quantity } = action.payload;

      const item = state.items.find((item) => {
        // wariant
        if (variantId && item.variant) {
          return item.id === id && item.variant.id === variantId;
        }

        // produkt prosty
        if (!variantId && !item.variant) {
          return item.id === id;
        }

        return false;
      });

      if (item && quantity > 0) {
        item.quantity = quantity;
      }
    },

    // 🧹 WYCZYŚĆ KOSZYK
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  removeFromCart,
  updateQuantity,
  clearCart,
  addToCart,
  setDelivery
} = cartSlice.actions;

export default cartSlice.reducer;
