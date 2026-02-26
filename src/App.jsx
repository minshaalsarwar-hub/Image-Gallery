import './App.css';
import { useEffect, useState } from "react";
import DownloadButton from './components/DownloadButton'; 
import ImageModal from './components/ImageModal';
import VideoModal from './components/VideoModal';
import VoiceSearch from "./components/VoiceSearch";

function App() {
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("all");
  const [selectedVideo, setSelectedVideo] = useState(null);

  const API_KEY = "f2eMU61ewThI5VNXi0yRmsnoRlCKrSSNZWgaIHUvKwtRdCzyhB9d4nZ9";

  // Load Images
  useEffect(() => {
    fetch("https://api.pexels.com/v1/curated?per_page=100", {
      headers: { Authorization: API_KEY },
    })
      .then(res => res.json())
      .then(data => setImages(data.photos));
  }, []);

  // Load Videos
  useEffect(() => {
    fetch("https://api.pexels.com/videos/popular?per_page=40", {
      headers: { Authorization: API_KEY },
    })
      .then(res => res.json())
      .then(data => setVideos(data.videos));
  }, []);

  // Search
  const handleSearch = async () => {
    if (!search) return;

    const imgRes = await fetch(
      `https://api.pexels.com/v1/search?query=${search}&per_page=80`,
      { headers: { Authorization: API_KEY } }
    );
    const imgData = await imgRes.json();
    setImages(imgData.photos);

    const vidRes = await fetch(
      `https://api.pexels.com/videos/search?query=${search}&per_page=40`,
      { headers: { Authorization: API_KEY } }
    );
    const vidData = await vidRes.json();
    setVideos(vidData.videos);
  };

  return (
    <div className="app-container">
      <h1>Image Gallery</h1>

      {/* Search */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>

        <VoiceSearch
          onResult={(text) => {
            setSearch(text);
            setTimeout(handleSearch, 300);
          }}
        />
      </div>

      {/* Filters */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("images")}>Images</button>
        <button onClick={() => setFilter("videos")}>Videos</button>
      </div>

      {/* Gallery */}
      <div className="gallery">

        {(filter === "all" || filter === "images") &&
          images.map(img => (
            <div className="image-card" key={img.id}>
              <img
                src={img.src.medium}
                alt={img.photographer}
                onClick={() => setSelectedImage(img)}
              />
              <DownloadButton
                downloadUrl={img.src.original}
                filename={`${img.photographer}.jpg`}
              />
            </div>
          ))}

        {(filter === "all" || filter === "videos") &&
          videos.map(video => (
            <div className="image-card" key={video.id}>
              <video
                src={video.video_files[0].link}
                className="video-thumb"
                muted
                loop
                autoPlay
                onClick={() => setSelectedVideo(video)}
              />
            </div>
          ))}
      </div>

      {/* CONDITIONAL MODALS (FIXED) */}
      {selectedImage && (
        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
          apiKey={API_KEY}
        />
      )}

      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
          apiKey={API_KEY}
        />
      )}
    </div>
  );
}

export default App;