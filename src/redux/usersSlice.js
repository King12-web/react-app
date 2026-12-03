import { createSlice, nanoid } from "@reduxjs/toolkit";

export const usersSlice = createSlice({
  name: "users",
  initialState: {
    list: [],
    currentUserId: null,
    token: null,
  },

  reducers: {
    // A new person signing up is added and signed in straight away
    registerUser: (state, action) => {
      state.list.push(action.payload);
      state.currentUserId = action.payload.id;
    },
    addUser: (state, action) => {
      state.list.push(action.payload);
    },
    updateUser: (state, action) => {
      const { id, changes } = action.payload;
      const user = state.list.find((item) => item.id === id);
      if (user) Object.assign(user, changes);
    },
    deleteUser: (state, action) => {
      state.list = state.list.filter((user) => user.id !== action.payload);
      if (state.currentUserId === action.payload) {
        state.currentUserId = null;
        state.token = null;
      }
    },
    // Takes the account returned by the API's /login and adds it to the list if new
    signIn: {
      prepare: (account) => ({ payload: { ...account, id: nanoid() } }),
      reducer: (state, action) => {
        const { id, token, ...account } = action.payload;
        let user = state.list.find(
          (item) => item.email.toLowerCase() === account.email.toLowerCase()
        );
        if (user) {
          Object.assign(user, account);
        } else {
          user = { id, ...account };
          state.list.push(user);
        }
        state.currentUserId = user.id;
        state.token = token;
      },
    },
    signOut: (state) => {
      state.currentUserId = null;
      state.token = null;
    },
  },
});

export const selectCurrentUser = (state) =>
  state.users.list.find((user) => user.id === state.users.currentUserId);

export default usersSlice.reducer;
export const {
  registerUser,
  addUser,
  updateUser,
  deleteUser,
  signIn,
  signOut,
} = usersSlice.actions;
