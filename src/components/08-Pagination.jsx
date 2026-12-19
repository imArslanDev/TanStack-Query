import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { useEffect, useState } from "react";

const PAGE_SIZE = 5;

async function fetchPosts(page) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${PAGE_SIZE}`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

const Pagination = () => {
  const [page, setPage] = useState(1);
  const queryClient = useQueryClient();

  const {
    data: posts,
    isLoading,
    isFetching,
    isError,
    error,
    isPlaceholderData,
  } = useQuery({
    queryKey: ["posts", page],
    queryFn: () => fetchPosts(page),
    placeholderData: keepPreviousData,
    staleTime: 15_000,
  });

  useEffect(() => {
    if (!isPlaceholderData && posts?.length === PAGE_SIZE) {
      queryClient.prefetchQuery({
        queryKey: ["posts", page + 1],
        queryFn: () => fetchPosts(page + 1),
        staleTime: 15_000,
      });
    }
  }, [posts, isPlaceholderData, page, queryClient]);

  const hasNextPage = posts ? posts.length === PAGE_SIZE : true;

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h3>Pagination Example</h3>
        <p>
          Page number `queryKey` ka hissa hai (`["posts", page]`), aur
          `keepPreviousData` naya page aane tak purana data dikhata rehta hai.
        </p>
      </div>

      <div className="tq-btn-group">
        <button
          type="button"
          className="tq-btn tq-btn-secondary"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1 || isFetching}
        >
          Prev Page
        </button>

        <button
          type="button"
          className="tq-btn tq-btn-active"
          onClick={() => setPage((prev) => prev + 1)}
          disabled={!hasNextPage || isPlaceholderData || isFetching}
        >
          Next Page
        </button>
      </div>

      <p className="tq-muted">
        Current Page: <strong>{page}</strong>
      </p>

      {isLoading && <p className="tq-status">Loading...</p>}
      {!isLoading && isFetching && (
        <p className="tq-status">
          {isPlaceholderData
            ? "Showing previous page while loading new one..."
            : "Background fetching..."}
        </p>
      )}
      {isError && (
        <p className="tq-status tq-error">
          Something went wrong: {error.message}
        </p>
      )}

      <div
        className="tq-list"
        style={{ opacity: isPlaceholderData ? 0.65 : 1, transition: "opacity 0.2s ease" }}
      >
        {posts?.map((post) => (
          <div key={post.id} className="tq-item">
            <h4>
              #{post.id} {post.title}
            </h4>
            <p>{post.body}</p>
          </div>
        ))}
      </div>

      {!isLoading && posts?.length === 0 && (
        <p className="tq-muted">No more posts found.</p>
      )}
    </div>
  );
};

export default Pagination;
