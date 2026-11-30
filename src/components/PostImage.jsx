function PostImage({ src, alt }) {
  if (!src) {
    return <div className="post-card__image" role="img" aria-label="No image" />;
  }

  return (
    <img
      className="post-card__image"
      src={src}
      alt={alt || ""}
      loading="lazy"
    />
  );
}

export default PostImage;