import { useQueries, useQuery } from "@tanstack/react-query";

async function fetchPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=3"
  );
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

async function fetchComments() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/comments?_limit=3"
  );
  if (!res.ok) throw new Error("Failed to fetch comments");
  return res.json();
}

async function fetchSinglePost(id) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch post ${id}`);
  return res.json();
}

const ParallelQueries = () => {
  const postsQuery = useQuery({
    queryKey: ["parallel-posts"],
    queryFn: fetchPosts,
  });

  const commentsQuery = useQuery({
    queryKey: ["parallel-comments"],
    queryFn: fetchComments,
  });

  const postIds = [1, 2, 3];
  const featuredQueries = useQueries({
    queries: postIds.map((id) => ({
      queryKey: ["featured-post", id],
      queryFn: () => fetchSinglePost(id),
    })),
  });

  const isFeaturedLoading = featuredQueries.some((q) => q.isLoading);

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h3>Parallel Queries</h3>
        <p>
          Posts, comments, and featured posts all fetch concurrently instead of
          in a waterfall.
        </p>
      </div>

      <div className="tq-grid-2">
        <div className="tq-panel">
          <h4>Posts ({postsQuery.data?.length ?? 0})</h4>
          {postsQuery.isLoading && <p className="tq-status">Loading posts...</p>}
          {postsQuery.data?.map((post) => (
            <div key={post.id} className="tq-item">
              <strong>#{post.id}</strong> {post.title}
            </div>
          ))}
        </div>

        <div className="tq-panel">
          <h4>Comments ({commentsQuery.data?.length ?? 0})</h4>
          {commentsQuery.isLoading && (
            <p className="tq-status">Loading comments...</p>
          )}
          {commentsQuery.data?.map((comment) => (
            <div key={comment.id} className="tq-item">
              <strong>{comment.name}</strong>
              <p>{comment.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="tq-panel tq-mt">
        <h4>Dynamic Parallel (useQueries)</h4>
        {isFeaturedLoading && (
          <p className="tq-status">Loading featured posts...</p>
        )}
        {featuredQueries.map((query, idx) => (
          <div key={postIds[idx]} className="tq-item">
            {query.isError
              ? `Error loading post ${postIds[idx]}`
              : query.data?.title}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ParallelQueries;
