import React, { useEffect, useState } from "react";
import "./VideoModal.css";
import DownloadButton from "./DownloadButton";

function VideoModal({ video, onClose, apiKey }) {
  const [relatedVideos, setRelatedVideos] = useState([]);
  const [mainVideo, setMainVideo] = useState(video);

  // 🔒 Scroll lock modal
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = prev);
  }, []);

  // Update main video if parent video changes
  useEffect(() => {
    setMainVideo(video);
  }, [video]);

  // Fetch related videos
  useEffect(() => {
    if (!mainVideo) return;

    fetch(
      `https://api.pexels.com/videos/search?query=${mainVideo.user.name}&per_page=20`,
      { headers: { Authorization: apiKey } }
    )
      .then((res) => res.json())
      .then((data) => setRelatedVideos(data.videos))
      .catch((err) => console.error("Related videos error:", err));
  }, [mainVideo, apiKey]);

  if (!mainVideo) return null;

  const mainVideoUrl =
    mainVideo.video_files.find((v) => v.quality === "hd")?.link ||
    mainVideo.video_files[0].link;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close-btn" onClick={onClose}>✖</span>

        {/* Main Video */}
        <div className="video-wrapper">
          <video controls autoPlay>
            <source src={mainVideoUrl} type="video/mp4" />
          </video>
          {/* Download button overlay */}
          <DownloadButton
            downloadUrl={mainVideoUrl}
            filename={`${mainVideo.user.name || "pexels-video"}.mp4`}
            className="download-btn-overlay"
          />
        </div>

        {/* Photographer name below main video */}
        <p className="photographer-name">{mainVideo.user.name}</p>

        {/* Related Videos Masonry */}
        {relatedVideos.length > 0 && <h3>Related Videos</h3>}
        <div className="related-videos-masonry">
          {relatedVideos.map((vid) => {
            const vidUrl =
              vid.video_files.find((f) => f.quality === "hd")?.link ||
              vid.video_files[0].link;

            return (
              <div className="related-video-card" key={vid.id}>
                <video
                  src={vidUrl}
                  className="related-video"
                  muted
                  loop
                  autoPlay
                  onClick={() => setMainVideo(vid)}
                />
                {/* Download button on hover */}
                <DownloadButton
                  downloadUrl={vidUrl}
                  filename={`${vid.user.name || "pexels-video"}.mp4`}
                  className="download-btn-overlay"
                />
                {/* Photographer name on hover */}
                <p className="related-photographer-name">{vid.user.name}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default VideoModal;