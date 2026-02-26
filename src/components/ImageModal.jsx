import React, { useEffect, useState } from "react";
import "./ImageModal.css";
import DownloadButton from "./DownloadButton"; // ✅ Add DownloadButton

function ImageModal({ image, onClose, apiKey }) {
  const [related, setRelated] = useState([]);

  // 🔒 Scroll lock
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, []);

  // 🔹 Fetch related images
  useEffect(() => {
    if (!image) return;

    fetch(
      `https://api.pexels.com/v1/search?query=${image.photographer}&per_page=30`,
      { headers: { Authorization: apiKey } }
    )
      .then(res => res.json())
      .then(data => setRelated(data.photos));
  }, [image, apiKey]);

  if (!image) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="close-btn" onClick={onClose}>✖</span>

        {/* 🔥 Main Image */}
        <div className="main-image-wrapper">
          <img
            src={image.src.large}
            alt={image.photographer}
            className="modal-main-img"
          />
        </div>

        {/* Related Images */}
        {related.length > 0 && <h3>Related Images</h3>}
        <div className="related-masonry">
          {related.map((img) => (
            <div className="related-img-card" key={img.id}>
              <img
                src={img.src.medium}
                alt=""
                className="related-img"
              />
              {/* ✅ Download button per related image */}
              <DownloadButton
                downloadUrl={img.src.original}
                filename={`${img.photographer || "pexels-image"}.jpg`}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageModal;