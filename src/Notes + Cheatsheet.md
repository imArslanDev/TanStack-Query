# TanStack Query Notes & Cheatsheet (React + JavaScript)

## 1. Core Mental Model

* **Server state vs Client state:** TanStack Query server state (caching, background refetching, deduplication, invalidation) handle karta hai; `useState` UI/form state ke liye rakhein.
* **Query Key:** Cache identity hai. Array ke andar parameters daalein (`["posts", page]`, `["posts", "by-user", userId]`) taake har variant ka cache alag rahe.
* **Always check `res.ok`:** `fetch()` HTTP 404/500 par throw nahi karta; `if (!res.ok) throw new Error(...)` zaroori hai taake `isError` trigger ho.
* **Client Components never `async`:** React components sync rakhein; `async` sirf fetch helper functions ya `mutationFn` / `onMutate` ke andar rakhein.

---

## 2. States Cheatsheet (`useQuery`)

| Flag / Property | Kab `true` hota hai | Best Use |
| --- | --- | --- |
| `isLoading` | Pehli dafa data fetch ho raha ho aur cache mein kuch na ho | Initial skeleton / `"Loading..."` |
| `isFetching` | Koi bhi network request active ho (initial ya background) | Subtle `"Background fetching..."` indicator |
| `isError` / `error` | `queryFn` error throw kare | Error banner (`error.message`) |
| `isPlaceholderData` | `keepPreviousData` ki wajah se purana page dikh raha ho | List ko thora dim karna (`opacity: 0.65`) |
| `dataUpdatedAt` | Last successful fetch ka timestamp | Cache freshness debug/display |

---

## 3. Timing & Refetch Options Cheatsheet

* `staleTime`: Data kitni der tak "fresh" rahega (fresh data par background refetch skip hota hai).
* `gcTime`: Unused cache memory mein kitni der rahega unmount ke baad.
* `enabled`: Conditional / lazy / dependent queries ke liye (`enabled: Boolean(userId)`).
* `refetchOnWindowFocus`: Tab switch karke wapas aane par refetch.
* `refetchOnReconnect`: Internet wapas aane par refetch.
* `refetchInterval`: Polling (ms mein).

---

## 4. Concept-by-Concept Code Cheatsheet

### A. Without TanStack Query (AbortController Pattern)

```
useEffect(() => {
  const controller = new AbortController();

  async function load() {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error("Network response was not ok");
      setPosts(await res.json());
    } catch (err) {
      if (err.name !== "AbortError") setError(err);
    } finally {
      if (!controller.signal.aborted) setIsLoading(false);
    }
  }

  load();
  return () => controller.abort();
}, []);
```

### B. Basic Query & Caching

```
const { data, isLoading, isFetching, refetch } = useQuery({
  queryKey: ["posts"],
  queryFn: fetchPosts,
  staleTime: 15_000,
  gcTime: 60_000,
});
```

### C. Lazy Query

```
const [shouldLoad, setShouldLoad] = useState(false);

const { data, refetch } = useQuery({
  queryKey: ["posts"],
  queryFn: fetchPosts,
  enabled: shouldLoad,
});
```

### D. Dependent Queries

```
const usersQuery = useQuery({ queryKey: ["users"], queryFn: fetchUsers });

const postsQuery = useQuery({
  queryKey: ["posts", "by-user", selectedUserId],
  queryFn: () => fetchPostsByUser(selectedUserId),
  enabled: selectedUserId !== null,
});
```

### E. Parallel Queries (Static & Dynamic)

```
// Static
const postsQuery = useQuery({ queryKey: ["posts"], queryFn: fetchPosts });
const commentsQuery = useQuery({ queryKey: ["comments"], queryFn: fetchComments });

// Dynamic
const postQueries = useQueries({
  queries: ids.map((id) => ({
    queryKey: ["post", id],
    queryFn: () => fetchPostById(id),
  })),
});
```

### F. Prefetching (Hover / Focus)

```
const queryClient = useQueryClient();

const prefetchPost = (id) => {
  queryClient.prefetchQuery({
    queryKey: ["post", id],
    queryFn: () => fetchPostById(id),
    staleTime: 30_000,
  });
};
```

### G. Pagination (`keepPreviousData`)

```
const { data, isPlaceholderData } = useQuery({
  queryKey: ["posts", page],
  queryFn: () => fetchPosts(page),
  placeholderData: keepPreviousData,
});
```

### H. Infinite Query

```
const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
  queryKey: ["infinite-posts"],
  queryFn: fetchInfinitePosts,
  initialPageParam: 1,
  getNextPageParam: (lastPage, allPages) =>
    lastPage.length < 5 ? undefined : allPages.length + 1,
});
```

### I. Mutation & Invalidation

```
const queryClient = useQueryClient();

const { mutate, isPending, reset } = useMutation({
  mutationFn: createPost,
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["posts"] });
  },
});
```

### J. Optimistic Updates (Cancel -> Snapshot -> Patch -> Rollback -> Settle)

```
const { mutate } = useMutation({
  mutationFn: updatePostTitle,
  onMutate: async (updatedPost) => {
    await queryClient.cancelQueries({ queryKey: ["posts"] });
    const previousPosts = queryClient.getQueryData(["posts"]);

    queryClient.setQueryData(["posts"], (old = []) =>
      old.map((p) => (p.id === updatedPost.id ? { ...p, title: updatedPost.title } : p)),
    );

    return { previousPosts };
  },
  onError: (_err, _vars, context) => {
    if (context?.previousPosts) {
      queryClient.setQueryData(["posts"], context.previousPosts);
    }
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ["posts"] });
  },
});
```

---

## 5. Common Gotchas Checklist

* \[ \] `isFetching` ki jagah ghalti se `isLoading` to nahi check kar liya background indicator mein?
* \[ \] `queryKey` mein dynamic params (`page`, `userId`, `id`) shamil hain?
* \[ \] `fetch` helper mein `if (!res.ok) throw ...` hai?
* \[ \] `onError` rollback mein `context?.previousPosts` guard maujood hai?
* \[ \] Mock APIs (jaise JSONPlaceholder) `POST`/`PATCH`/`DELETE` persist nahi kartin—`invalidateQueries` ke baad original mock data wapas aa sakta hai.