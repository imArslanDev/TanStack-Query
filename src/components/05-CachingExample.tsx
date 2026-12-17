import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

interface Post {
  id: number;
  title: string;
}

function PostList() {
  const { data, isLoading, isFetching } = useQuery({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
      return res.json();
    },
    staleTime: 1000 * 5,
    gcTime: 1000 * 5,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    // refetchInterval: 1000 * 3
  });

  return (
    <div>
      {isLoading && <p>Loading...</p>}
      {isFetching && <p>Background fetching...</p>}

      {data &&
        data.map((post: Post) => (
          <div key={post.id} className="card">
            <h4>{post.title}</h4>
          </div>
        ))}
    </div>
  );
}

const CachingExample = () => {
  const [show, setShow] = useState(true);
  return (
    <div className="section flex flex-col gap-small text-white">
      <h3>Caching</h3>
      <p>
        Toggle that component off and on to show that TanStack Query keeps data
        in cache.
      </p>

      <button onClick={() => setShow(!show)}>
        {show ? "Unmount Component" : "Mount Component"}
      </button>

      {show && <PostList />}
    </div>
  );
};

export default CachingExample;
