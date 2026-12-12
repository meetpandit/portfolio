import { useEffect, useState } from "react";
import "./Gallery.css";

const src = (file) => `${import.meta.env.BASE_URL}${file}`;

export default function Gallery({ images, title }) {
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  return (
    <>
      <div className="gallery" role="list" aria-label={`${title} screenshots`}>
        {images.map((img, i) => (
          <figure className="gallery-item" key={img.file} role="listitem">
            <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge: ${img.caption}`}>
              <img src={src(img.file)} alt={img.caption} width={img.w} height={img.h} loading="lazy" />
            </button>
            <figcaption>{img.caption}</figcaption>
          </figure>
        ))}
      </div>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button type="button" className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close">
            ×
          </button>
          <img src={src(images[open].file)} alt={images[open].caption} onClick={(e) => e.stopPropagation()} />
          <p onClick={(e) => e.stopPropagation()}>{images[open].caption}</p>
        </div>
      )}
    </>
  );
}
