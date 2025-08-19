import React from 'react';
import authors from "../api/authors"

const MostLiked = () => {
  const getTopLikedAuthors = () => {
    let maxLikes = 0;

    authors.forEach((author) => {
      const likes = Number(localStorage.getItem(`likeCount-${author.id}`)) || 0;
      if (likes > maxLikes) maxLikes = likes;
    });

    const topAuthors = authors.filter((author) => {
      const likes = Number(localStorage.getItem(`likeCount-${author.id}`)) || 0;
      return likes === maxLikes && likes > 0;
    });

    return { topAuthors, maxLikes };
  };

  const { topAuthors, maxLikes } = getTopLikedAuthors();

  return (
    <div className="p-10 bg-black min-h-screen text-white">
      <h1 className="text-4xl font-bold text-amber-100 mb-6">Most Liked Post(s)</h1>

      {topAuthors.length > 0 ? (
        topAuthors.map((author) => (
          <div key={author.id} className="bg-gray-900 p-6 rounded-lg mb-6 shadow-lg">
            <h2 className="text-2xl font-semibold mb-2">{author.name}</h2>
            <img
              src={author.image}
              alt={author.name}
              className="rounded mb-4 w-full max-w-md"
            />
            <p className="text-gray-300 mb-2">{author.data}</p>
            <p className="text-amber-200 text-lg">❤️ Likes: {maxLikes}</p>
          </div>
        ))
      ) : (
        <p className="text-gray-300">No liked posts yet.</p>
      )}
    </div>
  );
};

export default MostLiked;
