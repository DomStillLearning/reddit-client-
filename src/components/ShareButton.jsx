import { useState } from "react";
import ActionButton from "./ActionButton";

function ShareButton() {
  const [message, setMessage] = useState("Share");

  async function handleShare() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ url });
      } else {
        await navigator.clipboard.writeText(url);
        setMessage("Link copied!");
        setTimeout(() => setMessage("Share"), 2000);
      }
    } catch {
      // The user closed the share sheet; nothing to do.
    }
  }

  return (
    <ActionButton
      icon="↪️"
      label={message}
      onClick={handleShare}
      ariaLabel="Share post"
    />
  );
}

export default ShareButton;