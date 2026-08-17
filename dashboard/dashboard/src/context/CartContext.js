// CartContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Initial state
const initialState = {
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
  isLoading: false,
};

// Action types
const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  LOAD_CART: 'LOAD_CART',
  SET_LOADING: 'SET_LOADING',
};

// Utility function to calculate totals
const calculateTotals = (items) => {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.-]+/g, "")) || 0;
    return sum + (price * item.quantity);
  }, 0);
  
  return { totalQuantity, totalAmount };
};

// Reducer function
const cartReducer = (state, action) => {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const existingItemIndex = state.items.findIndex(
        item => item._id === action.payload._id
      );

      let updatedItems;
      if (existingItemIndex >= 0) {
        // Item exists, increase quantity
        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // New item, add to cart
        updatedItems = [...state.items, { ...action.payload, quantity: 1 }];
      }

      const { totalQuantity, totalAmount } = calculateTotals(updatedItems);

      return {
        ...state,
        items: updatedItems,
        totalQuantity,
        totalAmount,
      };
    }

    case CART_ACTIONS.REMOVE_ITEM: {
      const existingItemIndex = state.items.findIndex(
        item => item._id === action.payload
      );

      if (existingItemIndex < 0) return state;

      const existingItem = state.items[existingItemIndex];
      let updatedItems;

      if (existingItem.quantity === 1) {
        // Remove item completely
        updatedItems = state.items.filter(item => item._id !== action.payload);
      } else {
        // Decrease quantity
        updatedItems = state.items.map((item, index) =>
          index === existingItemIndex
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }

      const { totalQuantity, totalAmount } = calculateTotals(updatedItems);

      return {
        ...state,
        items: updatedItems,
        totalQuantity,
        totalAmount,
      };
    }

    case CART_ACTIONS.UPDATE_QUANTITY: {
      const { itemId, quantity } = action.payload;
      
      let updatedItems;
      if (quantity <= 0) {
        // Remove item if quantity is 0 or less
        updatedItems = state.items.filter(item => item._id !== itemId);
      } else {
        updatedItems = state.items.map(item =>
          item._id === itemId ? { ...item, quantity } : item
        );
      }

      const { totalQuantity, totalAmount } = calculateTotals(updatedItems);

      return {
        ...state,
        items: updatedItems,
        totalQuantity,
        totalAmount,
      };
    }

    case CART_ACTIONS.CLEAR_CART:
      return {
        ...state,
        items: [],
        totalQuantity: 0,
        totalAmount: 0,
      };

    case CART_ACTIONS.LOAD_CART: {
      const { totalQuantity, totalAmount } = calculateTotals(action.payload);
      return {
        ...state,
        items: action.payload,
        totalQuantity,
        totalAmount,
        isLoading: false,
      };
    }

    case CART_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    default:
      return state;
  }
};

// Create context
const CartContext = createContext();

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Cart Provider component
export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from AsyncStorage on app start
  useEffect(() => {
    loadCartFromStorage();
  }, []);

  // Save cart to AsyncStorage whenever cart changes
  useEffect(() => {
    if (!state.isLoading) {
      saveCartToStorage();
    }
  }, [state.items, state.isLoading]);

  // Load cart from AsyncStorage
  const loadCartFromStorage = async () => {
    try {
      dispatch({ type: CART_ACTIONS.SET_LOADING, payload: true });
      const cartData = await AsyncStorage.getItem('cart');
      if (cartData) {
        const parsedCart = JSON.parse(cartData);
        dispatch({ type: CART_ACTIONS.LOAD_CART, payload: parsedCart });
      } else {
        dispatch({ type: CART_ACTIONS.SET_LOADING, payload: false });
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
      dispatch({ type: CART_ACTIONS.SET_LOADING, payload: false });
    }
  };

  // Save cart to AsyncStorage
  const saveCartToStorage = async () => {
    try {
      await AsyncStorage.setItem('cart', JSON.stringify(state.items));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  };

  // Cart actions
  const addItem = (item) => {
    dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: item });
  };

  const removeItem = (itemId) => {
    dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: itemId });
  };

  const updateQuantity = (itemId, quantity) => {
    dispatch({ 
      type: CART_ACTIONS.UPDATE_QUANTITY, 
      payload: { itemId, quantity } 
    });
  };

  const clearCart = () => {
    dispatch({ type: CART_ACTIONS.CLEAR_CART });
  };

  const getItemQuantity = (itemId) => {
    const item = state.items.find(item => item._id === itemId);
    return item ? item.quantity : 0;
  };

  const isItemInCart = (itemId) => {
    return state.items.some(item => item._id === itemId);
  };

  const getCartItemsCount = () => {
    return state.totalQuantity;
  };

  const getCartTotal = () => {
    return state.totalAmount.toFixed(2);
  };

  // Context value
  const value = {
    // State
    items: state.items,
    totalQuantity: state.totalQuantity,
    totalAmount: state.totalAmount,
    isLoading: state.isLoading,
    
    // Actions
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    
    // Utility functions
    getItemQuantity,
    isItemInCart,
    getCartItemsCount,
    getCartTotal,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};