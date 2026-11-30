function Avatar({ size = 36, src, name = "" }) {
  const style = { width: size, height: size };

  if (!src) {
    return <div className="avatar" style={style} aria-hidden="true" />;
  }

  return (
    <img
      className="avatar"
      style={style}
      src={src}
      alt={name ? `${name}'s profile photo` : ""}
    />
  );
}

export default Avatar;