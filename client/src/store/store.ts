import { configureStore } from "@reduxjs/toolkit";
import book_slice from "./slices/bookSlice"

export const storeRedux = configureStore({
    reducer:{
        book: book_slice
    }
})