import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function fetchPosts(page) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=5`,
  );
  return res.json();
}

const Pagination = () => {
  const [page, setPage] = useState(1);

  const {
    data: posts,
    isLoading,
    isFetching,
    isPlaceholderData,
  } = useQuery({
    queryKey: ["posts", page],
    queryFn: () => fetchPosts(page),
    placeholderData: keepPreviousData,
  });

  return (
    <div className="card">
      <h3>Pagination Example</h3>
      <p>
        Pagination is a great when we want users to move page by page, This uses
        a normal query, but the page number is part of the query key
      </p>

      <div style={{ marginBottom: "10px" }}>
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          Prev Page
        </button>

        <button onClick={() => setPage((prev) => prev + 1)}>Next Page</button>
      </div>

      <p>Current Page: {page}</p>

      {isLoading && <p>Loading...</p>}
      {isFetching && <p>Fetching...</p>}
      {isPlaceholderData && (
        <p>Showing previous page while loading new one...</p>
      )}

      {posts &&
        posts.map((post) => (
          <div key={post.id} className="card">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
  );
};

export default Pagination;
