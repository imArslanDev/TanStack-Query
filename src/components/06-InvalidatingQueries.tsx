import { useQuery, useQueryClient } from "@tanstack/react-query";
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
    staleTime: 1000 * 60,
    gcTime: 1000 * 5,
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

const InvalidatingQueries = () => {
  const [show, setShow] = useState(true);
  const queryClient = useQueryClient()

  function invalidateQuery() {
    queryClient.invalidateQueries({
      queryKey: ["posts"]
    })
  }
  return (
    <div className="section flex flex-col gap-small text-white">
      <h3>Invalidating Queries</h3>
      <p>
        Toggle that component off and on to show that TanStack Query keeps data
        in cache.
      </p>

      <button onClick={invalidateQuery}>Invalidate Query</button>

      <button onClick={() => setShow(!show)}>
        {show ? "Unmount Component" : "Mount Component"}
      </button>

      {show && <PostList />}
    </div>
  );
};

export default InvalidatingQueries;
