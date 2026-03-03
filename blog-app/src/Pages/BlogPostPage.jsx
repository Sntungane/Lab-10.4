import { useParams, Link } from "react-router-dom";
import { posts } from "../data/posts";

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div>
        <h1>Post not found</h1>
        <p>No post exists for slug: {slug}</p>
        <Link to="/blog">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
      <Link to="/blog">← Back to Blog</Link>
    </div>
  );
}