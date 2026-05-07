import { formatDistanceToNowStrict } from "date-fns";

const formatDuration = (isoDuration = "") => {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);

  if (!match) return "";

  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);

  const paddedMinutes = hours > 0 ? String(minutes).padStart(2, "0") : String(minutes);
  const paddedSeconds = String(seconds).padStart(2, "0");

  return hours > 0 ? `${hours}:${paddedMinutes}:${paddedSeconds}` : `${paddedMinutes}:${paddedSeconds}`;
};

const formatViews = (views = "0") => {
  const count = Number(views);

  if (!Number.isFinite(count)) return "0";

  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(count);
};

const VideoCard = ({ video }) => {
  const snippet = video?.snippet ?? {};
  const stats = video?.statistics ?? {};
  const details = video?.contentDetails ?? {};

  const thumbnail = snippet?.thumbnails?.maxres?.url || snippet?.thumbnails?.high?.url || snippet?.thumbnails?.medium?.url || snippet?.thumbnails?.default?.url || "https://picsum.photos/500/300";

  const channelAvatar = "https://img-c.udemycdn.com/user/200_H/272686492_6b9b.jpg";

  const title = snippet?.title || "Untitled video";
  const channelTitle = snippet?.channelTitle || "Unknown channel";
  const viewsText = `${formatViews(stats?.viewCount)} views`;
  const timeText = formatDistanceToNowStrict(snippet?.publishedAt, { addSuffix: true });
  const duration = formatDuration(details?.duration);
  console.log(video);
  

  return (
    <a target="_blank" href={`https://www.youtube.com/watch?v=${video.id}`}>
      <div className="cursor-pointer p-2 rounded-2xl hover:bg-zinc-800 transition-colors">
        <div className="relative">
          <img src={thumbnail} alt={title} className="w-full rounded-2xl" />

          {duration ? <span className="absolute bottom-2 right-2 bg-black/80 text-xs px-2 py-1 rounded">{duration}</span> : null}
        </div>

        <div className="flex gap-3 mt-3">
          <img src={channelAvatar} alt={channelTitle} className="w-9 h-9 rounded-full" />

          <div>
            <h3 className="font-semibold line-clamp-2">{title}</h3>

            <p className="text-zinc-400 text-sm mt-1">{channelTitle}</p>

            <p className="text-zinc-400 text-sm">
              {viewsText}
              {timeText ? ` • ${timeText}` : ""}
            </p>
          </div>
        </div>
      </div>
    </a>
  );
};

export default VideoCard;
