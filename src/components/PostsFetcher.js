import React, { useState, useEffect, useMemo } from "react";

function PostsFetcher() {
  const [limit, setLimit] = useState();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const apiUrl = useMemo(() => {
    return `https://jsonplaceholder.typicode.com/posts?_limit=${limit}`;
  }, [limit]);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch(apiUrl)
      .then((response) => response.json())
      .then((data) => {
        if (isMounted) {
          setPosts(data);
        }
      })
      .catch((error) => console.error("Error fetching posts:", error))
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [apiUrl]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>useMemo + API Caching Example</h2>

      <label>
        <strong>Number of posts to fetch: </strong>
        <input
          type="number"
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
        />
      </label>

      <hr />

      {loading ? (
        <p>Loading posts...</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <strong>{post.title}</strong>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PostsFetcher;