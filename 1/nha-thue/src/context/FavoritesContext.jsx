import { createContext, useContext, useEffect, useReducer } from "react";

// Bài 7 – Context API (+ useReducer): lưu danh sách phòng yêu thích toàn ứng dụng
const FavoritesContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "TOGGLE":
      return state.includes(action.id)
        ? state.filter((id) => id !== action.id)
        : [...state, action.id];
    default:
      return state;
  }
}

function loadInitial() {
  try {
    return JSON.parse(localStorage.getItem("favorites")) ?? [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, dispatch] = useReducer(reducer, [], loadInitial);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const value = {
    favorites,
    isFavorite: (id) => favorites.includes(id),
    toggleFavorite: (id) => dispatch({ type: "TOGGLE", id }),
  };

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites phải nằm trong <FavoritesProvider>");
  return ctx;
}
