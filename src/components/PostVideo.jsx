function PostVideo({ src, label }) {
  return (
    <video
      className="post-card__video"
      src={src}
      controls
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}

export default PostVideo;