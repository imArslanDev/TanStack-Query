import { useInfiniteQuery } from "@tanstack/react-query";

async function fetchInfinitePosts({ pageParam = 1 }) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_page=${pageParam}&_limit=5`,
  );
  return res.json();
}

const InfiniteQuery = () => {
  const {
    data,
    isLoading,
    isFetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["infinite-posts"],
    queryFn: fetchInfinitePosts,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < 5) return undefined;
      return allPages.length + 1;
    },
  });

  return (
    <div className="card">
      <h3>Infinite Query Example</h3>
      <p>
        This loads one page at a time and appends the new results to the bottom.
      </p>

      {isLoading && <p>Loading...</p>}
      {isLoading && !isFetchingNextPage && <p>Background Fetching...</p>}

      {data?.pages.map((page, pageIndex) => (
        <div key={pageIndex}>
          {page.map((post) => (
            <div key={post.id} className="card">
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      ))}

      <button
        onClick={() => fetchNextPage()}
        disabled={!hasNextPage || isFetchingNextPage}
      >
        {isFetchingNextPage ? "Loading More" : "Load More"}
      </button>

      {!hasNextPage && <p>No more posts to load</p>}
    </div>
  );
};

export default InfiniteQuery;
