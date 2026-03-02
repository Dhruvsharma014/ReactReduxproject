import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    posts:[],
    removedPostIds:[],
    currentPage:1,
    postsPerPage: 6,
    loading: true,
};

const postSlice = createSlice({
    name:"posts",
    initialState,
    reducers:{
        setPosts:(state,action) => {
            state.posts = action.payload;
        },
        removePost: (state,action) => {
            state.removedPostIds.push(action.payload);
        },
        setPage:(state,action) =>{
            state.currentPage = action.payload;
        },
        setLoading: (state,action) => {
            state.loading = action.payload;
        },
    },
});

export const { setPosts, removePost,setPage,setLoading} = postSlice.actions;
export default postSlice.reducer;