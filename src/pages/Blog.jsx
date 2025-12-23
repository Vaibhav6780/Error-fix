import { useState, useEffect } from "react";
import { Button } from "../components/ui/Button.jsx";
import BlogCard from "../components/layout/BlogCard.jsx";
import { client } from "../lib/sanityClient.js";
import { urlFor } from "../lib/imageBuilder.js";
import { PortableText } from "@portabletext/react";
import { useParams } from "react-router-dom";

const BLOG_QUERY = `
*[_type == "post"]
| order(publishedAt desc){
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  publishedAt,
  "author": author->name
}
`;

const Blog = () => {
  useEffect(() => {
    document.title = "Blogs | Discipline Fitness Coach";
  }, []);

  const [posts, setPosts] = useState([]);
  const [visiblePosts, setVisiblePosts] = useState(6);
  useEffect(() => {
  client.fetch(BLOG_QUERY).then((data) => {
    console.log("SANITY BLOG DATA:", data);
    setPosts(data);
  }).catch(console.error);
}, []);
  useEffect(() => {
    client.fetch(BLOG_QUERY).then(setPosts).catch(console.error);
  }, []);

  const loadMore = () => {
    setVisiblePosts((prev) => prev + 3);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* HERO */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-4xl font-bold lg:text-5xl">
              Insights & <span className="text-primary">Articles</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Expert advice, training tips, and nutrition insights to help you on your fitness journey.
            </p>
          </div>

          {/* FEATURED POST */}
          {posts.length > 0 && posts[0].mainImage && (
            <BlogCard
              featured
              image={urlFor(posts[0].mainImage).width(1200).url()}
              title={posts[0].title}
              excerpt={posts[0].excerpt}
              author={posts[0].author || "Discipline Fitness"}
              date={new Date(posts[0].publishedAt).toLocaleDateString()}
              link={`/blog/${posts[0].slug.current}`}
            />
          )}
        </div>
      </section>

      {/* GRID */}
      <section className="pb-16 lg:pb-24">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-2xl font-bold">Recent Articles</h2>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.slice(1, visiblePosts).map((post) => {
              if (!post.mainImage) return null;

              return (
                <BlogCard
                  key={post._id}
                  image={urlFor(post.mainImage).width(600).url()}
                  title={post.title}
                  excerpt={post.excerpt}
                  author={post.author || "Discipline Fitness"}
                  date={new Date(post.publishedAt).toLocaleDateString()}
                  link={`/blog/${post.slug.current}`}
                />
              );
            })}
          </div>

          {/* LOAD MORE */}
          {visiblePosts < posts.length && (
            <div className="mt-12 text-center">
              <Button variant="outline" size="lg" onClick={loadMore}>
                Load More Articles
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Blog;