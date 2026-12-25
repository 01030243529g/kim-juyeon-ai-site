import posts from "../data/blog-posts.json";

export default function BlogPosts() {
  return (
    <section className="blog-posts section-pad" id="blog" aria-labelledby="blog-title">
      <div className="section-heading split-heading">
        <div><p className="section-kicker">LATEST BLOG POSTS</p><h2 id="blog-title">네이버 블로그 최신 글</h2></div>
        <p>강의 현장과 배움의 기록, AI 활용 이야기를 만나보세요.</p>
      </div>
      <div className="blog-post-grid">
        {posts.slice(0, 6).map(post => <article className="blog-post-card" key={post.url}>
          <time dateTime={post.date}>{post.date.replaceAll("-", ".")}</time>
          <h3 title={post.title}>{post.title}</h3>
          <p>{post.summary}</p>
          <a href={post.url} target="_blank" rel="noopener noreferrer" aria-label={post.title + " 글 보기 (새 창)"}>글 보기 →</a>
        </article>)}
      </div>
      <a className="blog-more" href="https://blog.naver.com/aibuddy3529" target="_blank" rel="noopener noreferrer">블로그에서 더 보기 →</a>
    </section>
  );
}
