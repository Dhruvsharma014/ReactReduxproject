import React from 'react'

const Pagination = ({totalPages,currentPage, onPageChange }) => {
  return (
    <div className='flex justify-center items-center gap-3 mt-8'>
        <button 
        disabled={currentPage === 1}
        onClick={()=> onPageChange(currentPage-1)}
        className='px-3 py-1 bg-white/70 text-gray-500 rounded-full shadow-sm disabled:opacity-40'
        >
            Prev
        </button>

        {Array.from({length: totalPages},(_,i)=>(
            <button
            key={i}
            onClick={()=>onPageChange(i+1)}
            className ={`w-7 h-7 text-sm flex items-center justify-center rounded-full shadow-sm ${
                currentPage === i+1
                ? "bg-gray-800 text-white"
                : "bg-white/80 text-gray-500"
            }`}
            >
                {i+1}
            </button>
        )) }
        <button
        disabled={currentPage === totalPages}
        onClick={()=> onPageChange(currentPage+1)}
        className='px-3 py-1 bg-white/70 text-gray-500 rounded-full shadow-sm disabled:opacity-40'
        >
            Next
        </button>
      
    </div>
  )
}

export default Pagination
