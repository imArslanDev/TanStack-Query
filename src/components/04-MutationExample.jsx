import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

async function createPost(newPost) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(newPost),
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to create post");
  }

  return res.json();
}

const MutationExample = () => {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const {
    mutate,
    reset,
    data: newPost,
    isPending,
    isSuccess,
    isError,
    error,
  } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      setTitle("");
      setBody("");
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;

    mutate({
      title: title.trim(),
      body: body.trim(),
      userId: 1,
    });
  };

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h2>Mutation</h2>
        <p>Mutations are used to create, update, or delete server data.</p>
      </div>

      <form className="tq-list" onSubmit={handleSubmit}>
        <input
          className="tq-item"
          placeholder="Post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="tq-item"
          rows={4}
          placeholder="Post body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
        />

        <div className="tq-btn-group">
          <button
            type="submit"
            className="tq-btn tq-btn-active"
            disabled={isPending || !title.trim() || !body.trim()}
          >
            {isPending ? "Creating..." : "Create Post"}
          </button>

          {(newPost || isError) && (
            <button
              type="button"
              className="tq-btn tq-btn-secondary"
              onClick={() => reset()}
            >
              Clear Result
            </button>
          )}
        </div>
      </form>

      {isPending && <p className="tq-status">Creating Post...</p>}
      {isError && (
        <p className="tq-status tq-error">
          Something went wrong: {error.message}
        </p>
      )}
      {isSuccess && (
        <p className="tq-status">Post created successfully (mock response).</p>
      )}

      {newPost && (
        <div className="tq-panel">
          <h4>Created Post #{newPost.id}</h4>
          <h5>{newPost.title}</h5>
          <p>{newPost.body}</p>
        </div>
      )}
    </div>
  );
};

export default MutationExample;
