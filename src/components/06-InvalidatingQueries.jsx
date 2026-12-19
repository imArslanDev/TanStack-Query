import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

function PostList() {
  const { data, isLoading, isFetching, isError, error, dataUpdatedAt } =
    useQuery({
      queryKey: ["posts"],
      queryFn: async () => {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=10"
        );
        if (!res.ok) {
          throw new Error("Failed to fetch posts");
        }
        return res.json();
      },
      staleTime: 1000 * 60,
      gcTime: 1000 * 5,
    });

  const lastUpdated = dataUpdatedAt
    ? new Date(dataUpdatedAt).toLocaleTimeString()
    : "Never";

  return (
    <div className="tq-panel">
      <p className="tq-muted">
        Last fetched: {lastUpdated} | staleTime: 60s | gcTime: 5s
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

const InvalidatingQueries = () => {
  const [show, setShow] = useState(true);
  const queryClient = useQueryClient();

  function invalidateQuery() {
    queryClient.invalidateQueries({
      queryKey: ["posts"],
    });
  }

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h3>Invalidating Queries</h3>
        <p>
          `staleTime` 60s hone ke bawajood `Invalidate Query` data ko stale mark
          kar ke active mounted query ko background mein refetch karwa deta hai.
        </p>
      </div>

      <div className="tq-btn-group">
        <button
          type="button"
          className="tq-btn tq-btn-active"
          onClick={invalidateQuery}
        >
          Invalidate Query
        </button>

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

export default InvalidatingQueries;
