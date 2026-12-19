import { useEffect, useState } from "react";

const WithoutTanStackQueryExample = () => {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchPosts() {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(
          "https://jsonplaceholder.typicode.com/posts?_limit=5",
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await res.json();
        setPosts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchPosts();

    return () => controller.abort();
  }, []);

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h2>Without TanStack Query</h2>
        <p>
          Manual `useState` + `useEffect` fetching with abort cleanup and error
          handling.
        </p>
      </div>

      {isLoading && <p className="tq-status">Loading...</p>}
      {error && (
        <p className="tq-status tq-error">
          Something went wrong: {error.message}
        </p>
      )}

      <div className="tq-list">
        {posts.map((post) => (
          <div key={post.id} className="tq-item">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WithoutTanStackQueryExample;
