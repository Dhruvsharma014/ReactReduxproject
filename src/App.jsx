import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios';
import {
  setPosts,
  removePost,
  setPage,
  setLoading,
} from "./redux/postSlice";
import PostCard from './components/PostCard';
import Pagination from './components/Pagination';

const App = () => {
  const dispatch = useDispatch();
  const {posts,removedPostIds,currentPage,postsPerPage,loading} = useSelector((state)=>state.posts);
  useEffect(()=>{
    let timer;
    const fetchPosts = async ()=>{
      try{
        dispatch(setLoading(true));
        const {data} = await axios.get("https://jsonplaceholder.typicode.com/posts")
        timer = setTimeout(() => {
          dispatch(setPosts(data));
          dispatch(setLoading(false));
        }, 5000);
       
      } catch(error){
        dispatch(setLoading(false));
      } 
    }
    fetchPosts();
    return () => clearTimeout(timer);
  },[dispatch]);
 const filteredPosts = posts.filter((post)=> !removedPostIds.includes(post.id));
  const totalPages = Math.ceil(
    filteredPosts.length / postsPerPage
  );
  useEffect(()=>{
    if(currentPage>totalPages&&totalPages>0){
      dispatch(setPage(totalPages));
    }
  },[currentPage,totalPages,dispatch])
  const startIndex = (currentPage-1) * postsPerPage;
  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );
  return (
  <div className='min-h-screen bg-gradient-to-br from-blue-100 via-white to-blue-200 flex items-center justify-center px-4 py-10'>
    <div className='max-w-5xl w-full'>
      <h1 className='text-3xl font-bold mb-6 text-gray-800'>Post Dashboard</h1>
      {loading ? (
        <div className='text-center text-xl font-semibold'>
          Loading...
          </div>
      ):(
      <>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
        {currentPosts.map((post)=>(
          <PostCard
          key={post.id}
          post={post}
          onRemove={(id) => dispatch(removePost(id))}
          >
          </PostCard>
        ))}
        </div>
        <Pagination
        totalPages ={totalPages}
        currentPage={currentPage}
        onPageChange={(page)=> dispatch(setPage(page))}
        >

        </Pagination>

        </>
      )}
      
    </div>

  </div>
  )
}

export default App
