import { Link, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Card } from "../components/Card";
import { Button } from "../components/Button";
import { motion } from "framer-motion";
import { client } from "../SanityClient/sanityClient";
import { PortableText } from "@portabletext/react";
import { BlogPost } from "../types/BlogPost/blogPost";
import { blogSeoFallbacks } from "../data/seoFallbacks";
import { BlogSnapshotContext, blogPostQuery } from "../data/blogPrerender";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const BlogDetail = () => {
  const { slug } = useParams();
  const snapshot = useContext(BlogSnapshotContext);
  const initialPost = slug ? snapshot[slug] : undefined;
  const [post, setPost] = useState<BlogPost | null>(initialPost || null);
  const [loading, setLoading] = useState(!initialPost);
  const [failed, setFailed] = useState(false);
  const seoFallback = slug ? blogSeoFallbacks[slug] : undefined;
  useEffect(() => {
    if (!slug) return;
    let active = true;
    setPost(initialPost || null);
    setLoading(!initialPost);
    setFailed(false);
    client
      .fetch(
        blogPostQuery,
        { slug }
      )
      .then((data) => { if (active && data) setPost(data); })
      .catch(() => { if (active) setFailed(true); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [slug, initialPost]);
  if (!post) {
    return (
      <div className="pt-28" aria-busy={loading}>
        <Helmet>
          <title>{seoFallback?.title || "Web Design Insight"} | Nav Web Design</title>
          <meta
            name="description"
            content={seoFallback?.description || "Practical web design and SEO guidance for Toronto service businesses."}
          />
          {slug && <link rel="canonical" href={`https://navwebdesign.com/blog/${slug}`} />}
        </Helmet>
        <section className="page-hero py-20 text-center text-white md:py-28">
          <div className="mx-auto max-w-4xl px-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-indigo-200">Web design insight</p>
            <h1 className="text-4xl font-black md:text-5xl">{seoFallback?.title || "Web Design Insight"}</h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-indigo-100">
              {seoFallback?.description || "Loading the full article…"}
            </p>
          </div>
        </section>
        {!loading && <div className="mx-auto max-w-4xl px-6 py-12"><p role="status" className="mb-6">{failed ? 'This article is temporarily unavailable. Please refresh to try again.' : 'This article could not be found.'}</p><Button to="/blog" variant="secondary">Back to Blog</Button></div>}
      </div>
    );
  }
  return (
    <div className="pt-28">
      <Helmet>
        <title>{post.title} | Nav Web Design</title>
        <meta name="description" content={post.excerpt} />
        <link
          rel="canonical"
          href={`https://navwebdesign.com/blog/${slug}`}
        />
      </Helmet>
      <motion.section
        className="page-hero py-20 text-white md:py-28"
        initial={initialPost ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.h1
            className="mb-4 text-4xl font-black text-white md:text-5xl"
            variants={fadeInUp}
          >
            {post.title}
          </motion.h1>
          <motion.div
            className="mb-2 text-sm text-indigo-100"
            variants={fadeInUp}
          >
            By {post.author} •{" "}
            {new Date(post.publishedAt).toLocaleDateString('en-US', { timeZone: 'UTC' })} • {post.category}
          </motion.div>
        </div>
      </motion.section>
      <section className="max-w-4xl mx-auto py-16 px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <Card className="surface-card space-y-8 p-6 sm:p-10">
            <article className="prose max-w-none text-gray-700">
            <PortableText value={post.content ?? []} />
            </article>
            <p className="text-gray-700">Apply these principles to your business: explore <Link className="underline" to="/services">website services and pricing</Link> or see how <Link className="underline" to="/industries/lawyers">law firm website design</Link> connects practice-area information with consultation requests.</p>
            <div className="flex justify-start mt-4">
              <Button to="/blog" variant="secondary" className="px-8 py-4" arrow>
                Back to Blog
              </Button>
            </div>
          </Card>
        </motion.div>
      </section>
    </div>
  );
};

export default BlogDetail;
