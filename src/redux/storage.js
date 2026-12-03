import { getToken } from "../utils/session";

const STORAGE_KEY = "user-management";

// Returns undefined when nothing usable is saved, so the slice uses its initial state
export const loadUsers = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(saved?.list)) return undefined;
    // The token cookie has expired or been cleared, so the saved sign-in is stale
    if (!getToken()) return { ...saved, currentUserId: null, token: null };
    return saved;
  } catch {
    return undefined;
  }
};

export const saveUsers = (users) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch (error) {
    console.error("Could not save users", error);
  }
};
