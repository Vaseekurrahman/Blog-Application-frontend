import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deletePost, getPosts } from "../services/api";

const PostList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPost = async () => {
    try {
      setLoading(true);
      const res = await getPosts();
      setPosts(res.data);
    } catch {
      setError("Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this post?"))
      return;

    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Failed to delete post");
    }
  };

  useEffect(() => {
    loadPost();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <h2 className="text-2xl font-semibold text-gray-600">
          Loading Posts...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center mt-10">
        <p className="bg-red-100 text-red-600 px-4 py-2 rounded-lg">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div  className="border-1 w-4/6 border-gray-300 rounded-lg p-4 shadow-md align-self-center mx-auto text-left">
    <div className="">
      {posts.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">
          No posts available.
        </p>
      ) : (
        <div className="grid gap-6 ">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-xl transition duration-300"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-3">
                {post.title}
              </h2>

              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.content}
              </p>

              <p className="text-sm font-medium text-blue-600 mb-4">
                By {post.author}
              </p>

              <div className="flex justify-between gap-3">
                <Link
                  to={`/edit/${post.id}`}
                  className="text-center bg-yellow-500 hover:bg-yellow-600 text-black py-2 rounded-lg transition px-5"
                >
                  Edit
                </Link>

                <button
                  onClick={() => handleDelete(post.id)}
                  className=" bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition px-5"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
    </div>
  );
};

export default PostList;