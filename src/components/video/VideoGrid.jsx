import { useEffect, useState } from "react";
import VideoCard from "./VideoCard";

const API_URL = import.meta.env.VITE_API_URL;

const normalizeVideos = (payload) => {
  const rawItems = payload?.data?.data ?? [];

  return rawItems.flatMap((entry) => {
    if (Array.isArray(entry?.items)) {
      return entry.items;
    }

    if (entry?.items) {
      return [entry.items];
    }

    return [entry];
  });
};

const VideoGrid = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!API_URL) {
      setError("Missing VITE_API_URL in .env");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const loadVideos = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const payload = await response.json();

        if (payload?.success === false) {
          throw new Error(payload?.message || "Failed to load videos");
        }

        setVideos(normalizeVideos(payload));
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Failed to load videos");
        }
      } finally {
        setLoading(false);
      }
    };

    loadVideos();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-4 animate-pulse">
        {Array.from({ length: 9 }).map((_, index) => (
          <div key={`skeleton-${index}`} className="p-2 rounded-2xl">
            <div className="aspect-video w-full rounded-2xl bg-zinc-800" />

            <div className="flex gap-3 mt-3">
              <div className="w-9 h-9 rounded-full bg-zinc-800" />

              <div className="flex-1 space-y-2">
                <div className="h-4 rounded bg-zinc-800 w-3/4" />
                <div className="h-3 rounded bg-zinc-800 w-1/2" />
                <div className="h-3 rounded bg-zinc-800 w-2/3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="mt-4 text-red-400">{error}</div>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-4">
      {videos.map((video) => (
        <VideoCard key={video.id} video={video} />
      ))}
    </div>
  );
};

export default VideoGrid;
