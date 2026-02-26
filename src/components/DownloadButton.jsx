import React from 'react';
import './DownloadButton.css';

function DownloadButton({ downloadUrl, filename }) {
  const handleDownload = async () => {
    try {
      // Fetch the image as blob
      const response = await fetch(downloadUrl, { mode: 'cors' });
      const blob = await response.blob();

      // Create a temporary <a> element to trigger download
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = filename || 'pexels-image.jpg';
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Revoke object URL to free memory
      window.URL.revokeObjectURL(link.href);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Unable to download image. CORS may block this image.");
    }
  };

  return (
    <button className="download-btn" onClick={handleDownload}>
      Download
    </button>
  );
}

export default DownloadButton;