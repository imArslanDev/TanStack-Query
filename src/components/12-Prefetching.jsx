import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

async function fetchPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

async function fetchPostById(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) throw new Error("Failed to fetch post detail");
  return res.json();
}

const Prefetching = () => {
  const queryClient = useQueryClient();
  const [activePostId, setActivePostId] = useState(null);

  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const activePostQuery = useQuery({
    queryKey: ["post", activePostId],
    queryFn: () => fetchPostById(activePostId),
    enabled: activePostId !== null,
    staleTime: 30_000,
  });

  const handlePrefetchPost = (id) => {
    queryClient.prefetchQuery({
      queryKey: ["post", id],
      queryFn: () => fetchPostById(id),
      staleTime: 30_000,
    });
  };

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h3>Prefetching</h3>
        <p>
          Hover over a post title to prefetch it into the cache; clicking opens
          it immediately.
        </p>
      </div>

      {isLoading && <p className="tq-status">Loading posts...</p>}

      <div className="tq-grid-2">
        <div className="tq-list">
          {posts?.map((post) => (
            <button
              key={post.id}
              type="button"
              className={`tq-row-btn ${
                activePostId === post.id ? "tq-row-btn-active" : ""
              }`}
              onMouseEnter={() => handlePrefetchPost(post.id)}
              onFocus={() => handlePrefetchPost(post.id)}
              onClick={() => setActivePostId(post.id)}
            >
              <span>#{post.id}</span>
              <span>{post.title}</span>
            </button>
          ))}
        </div>

        <div className="tq-panel">
          <h4>Post Preview</h4>
          {activePostId === null && (
            <p className="tq-muted">Hover to prefetch, click to view.</p>
          )}
          {activePostQuery.isLoading && (
            <p className="tq-status">Loading post...</p>
          )}
          {activePostQuery.data && (
            <article>
              <h5>{activePostQuery.data.title}</h5>
              <p>{activePostQuery.data.body}</p>
            </article>
          )}
        </div>
      </div>
    </div>
  );
};

export default Prefetching;
