import { useQuery } from "@tanstack/react-query";

async function fetchPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

const WithTanStackQuery = () => {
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
    staleTime: 15_000,
  });

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h2>With TanStack Query</h2>
        <p>
          Automatic caching, background refetching, and unified query states.
        </p>
      </div>

      <div className="tq-btn-group">
        <button
          type="button"
          className="tq-btn tq-btn-secondary"
          onClick={() => refetch()}
          disabled={isFetching}
        >
          {isFetching ? "Refreshing..." : "Refetch Posts"}
        </button>
      </div>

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

export default WithTanStackQuery;
