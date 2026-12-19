import { useInfiniteQuery } from "@tanstack/react-query";

const PAGE_SIZE = 5;

async function fetchInfinitePosts({ pageParam = 1 }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_page=${pageParam}&_limit=${PAGE_SIZE}`,
  );

  if (!res.ok) {
    throw new Error("Failed to fetch infinite posts");
  }

  return res.json();
}

const InfiniteQuery = () => {
  const {
    data,
    isLoading,
    isFetching,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["infinite-posts"],
    queryFn: fetchInfinitePosts,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length < PAGE_SIZE) return undefined;
      return allPages.length + 1;
    },
  });

  const totalPosts = data?.pages.reduce((sum, page) => sum + page.length, 0) ?? 0;

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h3>Infinite Query Example</h3>
        <p>
          This loads one page at a time and appends the new results to the
          bottom.
        </p>
      </div>

      {data && (
        <p className="tq-muted">
          Loaded posts: <strong>{totalPosts}</strong> across{" "}
          <strong>{data.pages.length}</strong> page(s)
        </p>
      )}

      {isLoading && <p className="tq-status">Loading...</p>}
      {!isLoading && isFetching && !isFetchingNextPage && (
        <p className="tq-status">Background Fetching...</p>
      )}
      {isError && (
        <p className="tq-status tq-error">
          Something went wrong: {error.message}
        </p>
      )}

      <div className="tq-list">
        {data?.pages.map((page, pageIndex) => (
          <div key={pageIndex} className="tq-list">
            {page.map((post) => (
              <div key={post.id} className="tq-item">
                <h4>
                  #{post.id} {post.title}
                </h4>
                <p>{post.body}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="tq-btn-group">
        <button
          type="button"
          className="tq-btn tq-btn-active"
          onClick={() => fetchNextPage()}
          disabled={isLoading || !hasNextPage || isFetchingNextPage}
        >
          {isFetchingNextPage
            ? "Loading More..."
            : hasNextPage
              ? "Load More"
              : "All Posts Loaded"}
        </button>
      </div>

      {!isLoading && !hasNextPage && (
        <p className="tq-muted">No more posts to load</p>
      )}
    </div>
  );
};

export default InfiniteQuery;
