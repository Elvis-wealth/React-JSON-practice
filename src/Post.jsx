import React, { useEffect, useState } from "react";

function Post() {
  const [post, setPost] = useState([]);
  const [comments, setComments] = useState([]);
  const [user, setUser] = useState([]);

  useEffect(() => {
    Promise.all([
      fetch("https://jsonplaceholder.typicode.com/posts").then((res) =>
        res.json(),
      ),
      fetch("https://jsonplaceholder.typicode.com/comments").then((res) =>
        res.json(),
      ),
      fetch("https://jsonplaceholder.typicode.com/users").then((res) =>
        res.json(),
      ),
    ]).then(([postData, commentData, userData]) => {
      setPost(postData);
      setComments(commentData);
      setUser(userData);
    });
  }, []);

  return (
    <section className="post-section">
      {post.map((post) => {
        const author = user.find((user) => user.id === post.userId);
        const postComment = comments.filter(
          (comment) => comment.id === post.userId,
        );

        return (
          <div key={post.id} className="post">
            <div className="post-title">
              <h3>Author: {author ? author.name : "Unknown"}</h3>
              <p>{post.body}</p>
            </div>
            <p>Comments: {postComment.length}</p>
            <ul>
              {postComment.map((comment) => (
                <li key={comment.id}>{comment.body}</li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
export default Post;
