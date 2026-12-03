import { createSlice } from "@reduxjs/toolkit";

export const appSlice = createSlice({
    name:"appSlice",
    initialState: {
        firstname: "Babalola",
        lastname: "",
        friends: ["kola", "ade", "kola", "tayo"],
        count: 10
    },

    reducers: {
        increaseCount:(state)=>{
            state.count++
        },
        minusCount:(state)=>{
            state.count--
            state.count--
        },
        increaseCountBy:(state, actions)=>{
            state.count = state.count + actions.payload
        },
        addFriend:(state, actions)=>{
            state.friends.push(actions.payload)
        }
    }
})

export default appSlice.reducer
export const {increaseCount, minusCount, increaseCountBy, addFriend} = appSlice.actions