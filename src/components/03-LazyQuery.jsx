import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function fetchPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

const LazyQuery = () => {
  const [isLoadData, setIsLoadData] = useState(false);

  const {
    data: posts,
    isLoading,
    isFetching,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    enabled: isLoadData,
    staleTime: 15_000,
  });

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h2>Lazy Query</h2>
        <p>
          Query stays disabled (`enabled: false`) until you click Load Data.
        </p>
      </div>

      <div className="tq-btn-group">
        <button
          type="button"
          className={`tq-btn ${isLoadData ? "tq-btn-active" : "tq-btn-secondary"}`}
          onClick={() => setIsLoadData(true)}
          disabled={isLoadData && isFetching}
        >
          {isLoadData ? "Loaded" : "Load Data"}
        </button>

        <button
          type="button"
          className="tq-btn tq-btn-secondary"
          onClick={() => refetch()}
          disabled={!isLoadData || isFetching}
        >
          {isFetching && posts ? "Refetching..." : "Refetch Data"}
        </button>
      </div>

      {!isLoadData && (
        <p className="tq-muted">
          Click &ldquo;Load Data&rdquo; to trigger the initial fetch.
        </p>
      )}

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
        {posts?.map((post) => (
          <div key={post.id} className="tq-item">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LazyQuery;
