import React, { useEffect, useState } from 'react'

const WithoutTanStackQueryExample = () => {
    // States
    const [posts, setPosts] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    // Sidefffect
    useEffect(() => {
        async function fetchPosts() {
            try {
                const res = await fetch(
                    'https://jsonplaceholder.typicode.com/posts?_limit=5'
                )

                if(!res.ok) {
                    throw new Error('Network response was not ok')
                }

                const data = await res.json()
                setPosts(data)

            } catch (err) {
                setError(err)
            } finally {
                setIsLoading(false)
            }
        }

        fetchPosts()
    }, [])  

  return (
    <div className='section'>
        <h2>Intro and Setup</h2>
        <p>This is our first query without TanStack Query</p>

        {isLoading && <p>Loading...</p>}
        {error && <p>Something went wrong</p>}

        {posts.map((post) => (
            <div key={post.id} className='card'>
                <h4>{post.title}</h4>
                <p>{post.body}</p>
            </div>
        ))}
    </div>
  )
}

export default WithoutTanStackQueryExample