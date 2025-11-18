import { useState, useEffect } from 'react';
function Practice() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const postsPerPage = 10;

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true);
            setError(false);
            try {
                const res = await fetch(
                    `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${postsPerPage}`
                )
                if (!res.ok) {
                    throw new Error('Network response was not ok')
                }
                const data = await res.json();
                const totalCount = res.headers.get('X-Total-Count');
                const computedTotalPages = Math.ceil(totalCount / postsPerPage);
                setPosts(data);
                setTotalPages(computedTotalPages);

            } catch (error) {
                setError('Failed to load post')
            }
            finally {
                setLoading(false)
            }
        }
        fetchPosts();
    }
        , [currentPage]);

    if (loading) return <p>"loading...."</p>
    if (error) return <p>{error}</p>

    // const nextPage = () => setCurrentPage((prev) => (prev < totalPages? prev + 1 : prev));
    const nextPage = () => setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
    const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
    return (
        <div>
            <h1> Server side Pagination</h1>
            <ul>

                {posts.map((post) => (
                    <li key={post.id}> 
                        <strong>{post.id}</strong> {post.title}</li>
                )

                )}

            </ul>

            <div>
                <button onClick={prevPage} disabled={currentPage === 1}>Prev</button>
                <span>Page {currentPage} / {totalPages}</span>
                <button onClick={nextPage} disabled={currentPage === totalPages}>Next</button>
            </div>
        </div>
    );

}

export default Practice;