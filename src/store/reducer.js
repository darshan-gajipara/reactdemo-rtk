import { createAction, createReducer } from "@reduxjs/toolkit";

const incrementByone = createAction("counter/ increment"); 
const incrementByAmount = createAction("counter/incrementByAmount");

const initialState = { value: 0 };

const rootReducer = createReducer(initialState, (builder) => {
    builder
    .addCase(incrementByone ,(state, action) => {
        state.value++;
    })
    .addCase(incrementByAmount ,(state, action) => {
        state.value += action.payload;
    })
})

export {incrementByAmount,incrementByone};
export default rootReducer;