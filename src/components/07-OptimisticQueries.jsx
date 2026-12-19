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
      queryClient.setQueryData(["posts"], context?.previousPosts);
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
    <div className="section flex flex-col gap-small text-white">
      <h3>Optimistic Updates</h3>
      <p>This example updates the UI immediately before the server responds.</p>

      {isLoading && <p>Loading...</p>}
      {isFetching && <p>Background Fetching...</p>}
      {isPending && <p>Updating Post...</p>}
      {isError && <p>Something went wrong: {error.message}</p>}

      {posts &&
        posts.map((post) => (
          <div key={post.id} className="card">
            <h4>{post.title}</h4>
            <button onClick={() => handleUpdatePost(post)}>Update Title</button>
          </div>
        ))}
    </div>
  );
};

export default OptimisticQueries;