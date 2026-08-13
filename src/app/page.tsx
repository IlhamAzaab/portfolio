import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Stack from "@/components/sections/stack";
import Projects from "@/components/sections/projects";
import Research from "@/components/sections/research";
import Contact from "@/components/sections/contact";
import Marquee from "@/components/marquee";
import BlogTeaser from "@/components/sections/blog-teaser";
import { getPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPosts().slice(0, 3);

  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Stack />
      <Projects />
      <Research />
      {posts.length > 0 && <BlogTeaser posts={posts} />}
      <Contact />
    </>
  );
}
