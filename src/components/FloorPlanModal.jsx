import { useEffect, useRef } from 'react';

export default function FloorPlanModal({ media, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!media) return undefined;
    closeBtnRef.current?.focus();
    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [media, onClose]);

  if (!media) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={media.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-inner">
        <div className="lightbox-bar">
          <strong>{media.title}</strong>
          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox-close"
            aria-label="Close enlarged view"
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <img className="lightbox-img" src={media.src} alt={media.title} />
      </div>
    </div>
  );
}
