import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

interface Post {
  id: number;
  title: string;
  body: string;
}

async function createPost(newPost: Post) {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify(newPost),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  });

  return res.json();
}

const MutationExample = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const {
    mutate,
    data: newPost,
    isPending,
    isError,
    error
   } = useMutation({mutationFn: createPost})

  return (
    <div className="section flex flex-col gap-small text-white">
      <h2>Mutation</h2>
      <p>Mutations are used to create, update or delete data.</p>

      <input
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Post body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <button onClick={() => mutate({id: Date.now(), title, body})}>Create Post</button>

      {isPending && <p>Creating Post...</p>}
      {isError && <p>Something went wrong: {error.message}</p>}

      {newPost &&
        <div key={newPost.id} className="card">
            <h4>{newPost.title}</h4>
            <p>{newPost.body}</p>
          </div>
      }
    </div>
  );
};

export default MutationExample;
