import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function fetchUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users?_limit=3");
  if (!res.ok) throw new Error("Failed to fetch users");
  return res.json();
}

async function fetchPostsByUser(userId) {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
  );
  if (!res.ok) throw new Error("Failed to fetch user posts");
  return res.json();
}

const DependentQueries = () => {
  const [selectedUserId, setSelectedUserId] = useState(null);

  const {
    data: users,
    isLoading: isUsersLoading,
    isError: isUsersError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers,
  });

  const {
    data: userPosts,
    isLoading: isPostsLoading,
    isFetching: isPostsFetching,
    isError: isPostsError,
  } = useQuery({
    queryKey: ["posts", "by-user", selectedUserId],
    queryFn: () => fetchPostsByUser(selectedUserId),
    enabled: selectedUserId !== null,
  });

  return (
    <div className="tq-card">
      <div className="tq-header">
        <h3>Dependent Queries</h3>
        <p>
          The second query stays disabled until a user is selected, then fetches
          that user&apos;s posts.
        </p>
      </div>

      {isUsersLoading && <p className="tq-status">Loading users...</p>}
      {isUsersError && (
        <p className="tq-status tq-error">Failed to load users.</p>
      )}

      <div className="tq-btn-group">
        {users?.map((user) => (
          <button
            key={user.id}
            type="button"
            className={`tq-btn ${
              selectedUserId === user.id ? "tq-btn-active" : "tq-btn-secondary"
            }`}
            onClick={() => setSelectedUserId(user.id)}
          >
            {user.name}
          </button>
        ))}
      </div>

      {selectedUserId === null && (
        <p className="tq-muted">
          Select a user above to trigger the dependent query.
        </p>
      )}

      {isPostsLoading && <p className="tq-status">Loading user posts...</p>}
      {!isPostsLoading && isPostsFetching && (
        <p className="tq-status">Background fetching posts...</p>
      )}
      {isPostsError && (
        <p className="tq-status tq-error">Failed to load posts for user.</p>
      )}

      <div className="tq-list">
        {userPosts?.map((post) => (
          <div key={post.id} className="tq-item">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DependentQueries;
