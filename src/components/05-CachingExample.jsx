import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function PostList() {
  const { data, isLoading, isFetching, isError, error, dataUpdatedAt } =
    useQuery({
      queryKey: ["caching-posts"],
      queryFn: async () => {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=10",
        );
        if (!res.ok) {
          throw new Error("Failed to fetch posts");
        }
        return res.json();
      },
      staleTime: 1000 * 5,
      gcTime: 1000 * 5,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      // refetchInterval: 1000 * 3,
    });

  const lastUpdated = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString()
    : "Never";

  return (
    <div className="tq-panel">
      <p className="tq-muted">
        Last fetched: {lastUpdated} | staleTime: 5s | gcTime: 5s
      </p>

      {isLoading && <p className="tq-status">Loading...</p>}
      {!isLoading && isFetching && (
        <p className="tq-status">Background fetching...</p>
      )}
      {isError && (
        <p className="tq-status tq-error">
          Something went wrong: {error.message}
        </p>
      )}

      <div className="tq-list">
        {data?.map((post) => (
          <div key={post.id} className="tq-item">
            <h4>{post.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

const CachingExample = () => {
  const [show, setShow] = useState(true);

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h3>Caching</h3>
        <p>
          Unmount aur 5 seconds ke andar remount karein to cached data foran
          aayega; 5 seconds se zyada wait karein to garbage collection ke baad
          fresh load hoga.
        </p>
      </div>

      <div className="tq-btn-group">
        <button
          type="button"
          className={`tq-btn ${show ? "tq-btn-secondary" : "tq-btn-active"}`}
          onClick={() => setShow((prev) => !prev)}
        >
          {show ? "Unmount Component" : "Mount Component"}
        </button>
      </div>

      {show && <PostList />}
    </div>
  );
};

export default CachingExample;
