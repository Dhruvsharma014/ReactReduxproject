const PostCard = ({ post, onRemove }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 relative flex flex-col gap-3">
      <button
        onClick={() => onRemove(post.id)}
        className="absolute top-3 right-3 text-red-400 font-bold text-xl hover:text-red-500 transition-colors"
      >
        X
      </button>
      <h3 className="font-semibold text-gray-900 text-lg leading-snug line-clamp-2">
        {post.title}
      </h3>
      <p className="text-sm text-gray-600 line-clamp-2">
        {post.body}
      </p>
      <p className="text-[11px] text-gray-400 mt-1">
        Mon, 21 Dec 2020 14:57 GMT
      </p>
      <img
        src={`https://picsum.photos/seed/${post.id}/400/250`}
        alt={post.title}
        className="w-full h-32 object-cover rounded-lg mt-2"
      />
    </div>
  );
};
export default PostCard;