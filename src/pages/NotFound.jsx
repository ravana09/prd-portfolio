export default function NotFound() {
  return (
    <section className="section wrap" data-tone="#FBF8F3">
      <h1 className="title">Page not found</h1>
      <p className="lede">This address does not exist, or the page has moved.</p>
      <p className="not-found-link">
        <a className="button" href="/">
          Go to the home page
        </a>
      </p>
    </section>
  );
}
