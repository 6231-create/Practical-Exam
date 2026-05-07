import React, { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
  };

  return (
    <div>
      <h2>Like Button</h2>

      <button onClick={toggleLike} >
        {liked ? "❤️" : "🤍"}
      </button>

      <p>{liked ? "Liked":"Not Liked"}</p>
    </div>
  );
}

export default LikeButton;
