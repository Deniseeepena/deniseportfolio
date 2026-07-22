import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext.jsx";

function ChatIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Starts as a small "you've got a message" launcher icon near the avatar.
// Clicking it opens the greeting bubble; the × closes it back to the icon.
export default function AvatarChatBubble() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="avatar-chat">
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.div
            key="bubble"
            className="avatar-chat-bubble"
            initial={{ opacity: 0, scale: 0.5, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.6, y: 8 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <button
              type="button"
              className="avatar-chat-bubble-close"
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              ✕
            </button>
            <p>{t.hero.chatBubble}</p>
            <span className="avatar-chat-bubble-tail" aria-hidden="true" />
          </motion.div>
        ) : (
          <motion.button
            key="icon"
            type="button"
            className="avatar-chat-icon"
            onClick={() => setOpen(true)}
            aria-label="Open message"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <ChatIcon />
            <span className="avatar-chat-icon-dot" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
