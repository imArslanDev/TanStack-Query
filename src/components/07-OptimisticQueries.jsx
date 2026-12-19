import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

async function fetchPosts() {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

async function updatePostTitle({ id, title }) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ title }),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to update post");
  }

  return res.json();
}

const OptimisticQueries = () => {
  const queryClient = useQueryClient();

  const {
    data: posts,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: updatePostTitle,

    onMutate: async (updatedPost) => {
      await queryClient.cancelQueries({ queryKey: ["posts"] });

      const previousPosts = queryClient.getQueryData(["posts"]);

      queryClient.setQueryData(["posts"], (oldPosts) => {
        if (!oldPosts) return [];
        return oldPosts.map((post) =>
          post.id === updatedPost.id
            ? { ...post, title: updatedPost.title }
            : post,
        );
      });

      return { previousPosts };
    },

    onError: (_err, _updatedPost, context) => {
      if (context?.previousPosts) {
        queryClient.setQueryData(["posts"], context.previousPosts);
      }
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleUpdatePost = (post) => {
    mutate({
      id: post.id,
      title: `${post.title} (Updated Optimistically)`,
    });
  };

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h3>Optimistic Updates</h3>
        <p>
          This example updates the UI immediately before the server responds.
        </p>
      </div>

      {isLoading && <p className="tq-status">Loading...</p>}
      {!isLoading && isFetching && (
        <p className="tq-status">Background Fetching...</p>
      )}
      {isPending && <p className="tq-status">Updating Post...</p>}
      {isError && (
        <p className="tq-status tq-error">
          Something went wrong: {error.message}
        </p>
      )}

      <div className="tq-list">
        {posts?.map((post) => (
          <div key={post.id} className="tq-item">
            <h4>{post.title}</h4>
            <button
              type="button"
              className="tq-btn tq-btn-secondary"
              disabled={isPending}
              onClick={() => handleUpdatePost(post)}
            >
              {isPending ? "Updating..." : "Update Title"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OptimisticQueries;
