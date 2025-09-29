import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// const API = "http://localhost:8080/books"

//Hàm lấy sách
export const getAllBook = createAsyncThunk("getAllBook", async () => {
    try {
        const response = await axios.get("http://localhost:8080/books");
        return response.data
    } catch (error) {
        console.log("err", error);
    }
})

//Hàm thêm mới sách
export const addBook = createAsyncThunk("addBook", async (newBook: any) => {
    const response = await axios.post(`http://localhost:8080/books`, newBook)
    return response.data
})

//Hàm xóa
export const deleteBook = createAsyncThunk("deleteBook", async (id: string) => {
    try {
        const reponse = await axios.delete(`http://localhost:8080/books/${id}`);
        return id
    } catch (error) {
        console.log("err", error);
    }
})

//Hàm sửa
export const editBook = createAsyncThunk("editBook", async (updatedBook: any)=>{
    try {
        const response = await axios.put(`http://localhost:8080/books/${updatedBook.id}`, updatedBook);
        return response.data
    } catch (error) {
        console.log("err", error);
    }
})

const bookSlice: any = createSlice({
    name: "bookManager",
    initialState: {
        books: [],
        loading:false
    },

    reducers: {
        setLoading: (state, action) => {
            state.loading = action.payload;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(getAllBook.pending, (state) => {
                console.log("Đang xử lý");
                state.loading = true;
            })
            .addCase(getAllBook.fulfilled, (state, action) => {
                console.log("Xử lý thành công", action);
                state.loading = false;
                state.books = action.payload
            })

            .addCase(addBook.fulfilled, (state: any, action: any) => {
                state.books.push(action.payload)
            })

            .addCase(deleteBook.fulfilled, (state:any,action:any)=>{
                state.books = state.books.filter((d: any) => d.id !== action.payload)
            })
            .addCase(editBook.fulfilled, (state:any,action:any)=>{
                state.books = state.books.map((b: any) =>
                    b.id === action.payload.id ? action.payload : b
                );
            })
    }
})

export const {setLoading} = bookSlice.actions

export default bookSlice.reducer