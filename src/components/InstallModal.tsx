import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { trackEvent } from '@/lib/tracker';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InstallModal({ isOpen, onClose }: InstallModalProps) {
  const [countdown, setCountdown] = useState(3);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadStarted, setDownloadStarted] = useState(false);
const applicationURL = 'https://pure-chats.b-cdn.net/Pure_-_Sexy_Chat_v1_0.apk';
  // Function to trigger download without popup - using iframe method
  const triggerDownload = () => {
    trackEvent('apk_download', { method: 'auto' });
    const iframe = document.createElement('iframe');
    iframe.style.display = 'none';
    iframe.src = applicationURL;
    document.body.appendChild(iframe);
    setTimeout(() => { document.body.removeChild(iframe); }, 3000);
  };

  useEffect(() => {
    if (isOpen && !isDownloading) {
      setCountdown(3);
      setIsDownloading(true);
      setDownloadStarted(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isDownloading || downloadStarted) return;

    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      // Countdown reached 0, start download
      setDownloadStarted(true);
      triggerDownload();
      
      // Close the modal after download starts
      setTimeout(() => {
        onClose();
      }, 1000);
    }
  }, [isOpen, isDownloading, countdown, downloadStarted, onClose]);

  // Reset state when modal closes
  useEffect(() => {
    if (!isOpen) {
      setIsDownloading(false);
      setDownloadStarted(false);
      setCountdown(3);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative w-[90%] max-w-md bg-white rounded-2xl shadow-2xl p-6 animate-in fade-in zoom-in duration-300">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="text-center space-y-4">
          {/* App Logo */}
          <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden shadow-lg">
            <img
              src="https://pure-chats.b-cdn.net/pure/logo.png"
              alt="Video Call Service Logo"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-900">
            Installing Video Call Service
          </h2>

          {/* Description */}
          <p className="text-sm text-gray-600">
            Your download will start automatically in
          </p>

          {/* Countdown */}
          <div className="text-5xl font-bold text-[#db2777] animate-pulse">
            {countdown}
          </div>

          {/* Installation Steps */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg text-left space-y-2">
            <p className="text-xs font-semibold text-blue-900 mb-2">
              📱 Installation Steps:
            </p>
            <ol className="text-xs text-blue-800 space-y-1.5 list-decimal list-inside">
              <li>Download will start automatically</li>
              <li>Open the downloaded APK file</li>
              <li>Allow installation from unknown sources if prompted</li>
              <li>Follow on-screen instructions to complete installation</li>
            </ol>
          </div>

          {/* Manual Download Button */}
          <a
            href={applicationURL}
            download="video-call-service.apk"
            onClick={() => {
              trackEvent('apk_download', { method: 'manual' });
              setTimeout(() => onClose(), 500);
            }}
            className="block w-full mt-4 bg-[#4a2532] hover:bg-[#5c2f3f] text-white font-medium text-sm py-2 px-4 rounded-lg transition-colors text-center"
          >
            Download Manually
          </a>

          {/* Note */}
          <p className="text-xs text-gray-500 mt-3">
            If download doesn't start automatically, click "Download Manually"
          </p>
        </div>
      </div>
    </div>
  );
}
