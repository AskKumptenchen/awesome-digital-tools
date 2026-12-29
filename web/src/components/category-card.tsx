import Link from 'next/link';

export function CategoryCardBody({
  id,
  name,
  count,
  description,
}: {
  id: string;
  name: string;
  count: number;
  description?: string;
}) {
  return (
    <>
      <div className="cat-card-top">
        <h3>
          <Link href={`/categories/${id}`}>{name}</Link>
        </h3>
        <span className="cat-count">
          {count}
          <small>tools</small>
        </span>
      </div>
      {description ? <p>{description}</p> : null}
      <Link className="card-link" href={`/categories/${id}`}>
        Explore <span aria-hidden="true">&rarr;</span>
      </Link>
    </>
  );
}

/** Static (non-animated) card, e.g. inside an AnimatePresence-free list. */
export function CategoryCard(props: { id: string; name: string; count: number; description?: string }) {
  return (
    <article className="panel cat-card">
      <CategoryCardBody {...props} />
    </article>
  );
}
