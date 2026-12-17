import { useQuery } from "@tanstack/react-query";

async function fetchPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );

  return res.json();
}

const WithTanStackQuery = () => {
  const {
    data: posts,
    isLoading,
    error,
  } = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });
  return (
    <div className="section">
      <h2>Intro and Setup</h2>
      <p>This is our first query without TanStack Query</p>

      {isLoading && <p>Loading...</p>}
      {error && <p>Something went wrong</p>}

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

export default WithTanStackQuery;
