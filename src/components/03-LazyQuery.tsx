import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function fetchPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );

  return res.json();
}

interface Post {
  id: number;
  title: string;
  body: string;
}

const LazyQuery = () => {
  const [isLoadData, setIsLoadData] = useState(false);
  const {
    data: posts,
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
    enabled: isLoadData,
  });
  return (
    <div className="section flex flex-col gap-small text-white">
      <h2>Intro and Setup</h2>
      <p>This is our first query without TanStack Query</p>

      {isLoading && <p>Loading...</p>}
      {error && <p>Something went wrong</p>}

      <div className="flex gap-medium">
      <button onClick={() => setIsLoadData(true)}>Load Data</button>
      <button onClick={() => refetch()}>Refetch Data</button>
      </div>

      {posts &&
        posts.map((post: Post) => (
          <div key={post.id} className="card">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
    </div>
  );
};

export default LazyQuery;