import { useEffect, useRef, useState } from 'react';
import { BadgeCheck, Heart, MessageCircle, Share2, Lock, Download, Zap, Play } from 'lucide-react';
import { PREVIEW_SECONDS, profile, type Post } from '@/data/profile';

interface PostCardProps {
  post: Post;
  onDownload: () => void;
}

function PostHeader({ post, premium }: { post: Post; premium: boolean }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3.5">
      <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full ring-2 ring-primary/30">
        <img src={profile.avatar} alt={profile.name} className="h-full w-full object-cover" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1">
          <span className="truncate text-sm font-semibold">{post.name}</span>
          <BadgeCheck className="h-4 w-4 shrink-0 text-primary" />
        </div>
        <span className="text-xs text-muted-foreground">{post.time} ago</span>
      </div>
      {premium && (
        <span className="flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-500/15 to-rose-500/15 px-2.5 py-1 text-xs font-semibold text-amber-600 ring-1 ring-amber-500/20">
          <Lock className="h-3 w-3" />
          Premium
        </span>
      )}
    </div>
  );
}

function PostFooter({ post }: { post: Post }) {
  return (
    <div className="flex items-center gap-6 border-t border-border/50 px-4 py-3 text-muted-foreground">
      <button className="flex items-center gap-1.5 text-sm transition-colors hover:text-red-500">
        <Heart className="h-5 w-5 fill-red-500 text-red-500" />
        {post.likes.toLocaleString()}
      </button>
      <button className="flex items-center gap-1.5 text-sm transition-colors hover:text-foreground">
        <MessageCircle className="h-5 w-5" />
        {post.comments}
      </button>
      <button className="flex items-center gap-1.5 text-sm transition-colors hover:text-foreground">
        <Share2 className="h-5 w-5" />
        {post.shares}
      </button>
    </div>
  );
}

function VideoPostCard({ post, onDownload }: PostCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [locked, setLocked] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const lockedRef = useRef(false);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video) return;

    const onTimeUpdate = () => {
      if (video.currentTime >= PREVIEW_SECONDS && !lockedRef.current) {
        lockedRef.current = true;
        setLocked(true);
        video.pause();
      }
    };
    const onLoadedData = () => setShowHint(false);

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('loadeddata', onLoadedData);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          lockedRef.current = false;
          setLocked(false);
          video.currentTime = 0;
          const p = video.play();
          if (p) p.catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(card);

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('loadeddata', onLoadedData);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="video-card overflow-hidden rounded-2xl border border-border/70 bg-card shadow-md transition-shadow duration-300 hover:shadow-lg"
    >
      <PostHeader post={post} premium />
      <p className="px-4 pb-3 text-sm leading-relaxed text-foreground/90">{post.caption}</p>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-black">
        <video
          ref={videoRef}
          className={`h-full w-full object-cover transition-[filter,transform] duration-700 ease-out ${locked ? 'scale-110 blur-2xl' : ''}`}
          src={post.video}
          poster={post.image}
          autoPlay
          muted
          playsInline
          preload="auto"
        />
        {showHint && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <div className="flex h-14 w-14 animate-pulse items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
              <Play className="h-6 w-6 fill-white text-white" />
            </div>
          </div>
        )}
        {locked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 bg-black/55 p-6 text-center backdrop-blur-[2px]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-black shadow-2xl ring-4 ring-white/20">
              <Lock className="h-7 w-7" />
            </div>
            <p className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-300 bg-clip-text text-lg font-extrabold tracking-tight text-transparent drop-shadow">
              Exclusive Content
            </p>
            <p className="max-w-xs text-sm font-medium leading-relaxed text-white/90 drop-shadow">
              Unlock to watch the full video and so much more 🔥
            </p>
            <button
              type="button"
              onClick={onDownload}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-black shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <Download className="h-4 w-4" />
              {profile.subscription.cta}
            </button>
            <span className="flex items-center gap-1 rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
              <Zap className="h-3 w-3 fill-white text-white" />
              Act fast — limited time offer!
            </span>
          </div>
        )}
      </div>
      <PostFooter post={post} />
    </div>
  );
}

function ImagePostCard({ post, onDownload }: PostCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-md transition-shadow duration-300 hover:shadow-lg">
      <PostHeader post={post} premium={post.locked} />
      <p className="px-4 pb-3 text-sm leading-relaxed text-foreground/90">{post.caption}</p>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
        <img
          src={post.image}
          alt={post.caption}
          loading="lazy"
          className={
            post.locked
              ? 'h-full w-full scale-110 object-cover blur-2xl'
              : 'h-full w-full object-cover transition-transform duration-500 hover:scale-105'
          }
        />
        {post.locked && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 bg-black/55 p-6 text-center backdrop-blur-[2px]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 text-black shadow-2xl ring-4 ring-white/20">
              <Lock className="h-7 w-7" />
            </div>
            <p className="bg-gradient-to-r from-amber-300 via-rose-300 to-amber-300 bg-clip-text text-lg font-extrabold tracking-tight text-transparent drop-shadow">
              Exclusive Content
            </p>
            <p className="max-w-xs text-sm font-medium leading-relaxed text-white/90 drop-shadow">
              Unlock to view the full post 🔥
            </p>
            <button
              type="button"
              onClick={onDownload}
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-black shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <Lock className="h-4 w-4" />
              Unlock now @ {post.unlockPrice}
            </button>
            <span className="flex items-center gap-1 rounded-full bg-rose-500 px-3 py-1 text-xs font-semibold text-white shadow-lg">
              <Zap className="h-3 w-3 fill-white text-white" />
              Act fast — limited time offer!
            </span>
          </div>
        )}
      </div>
      <PostFooter post={post} />
    </div>
  );
}

export default function PostCard({ post, onDownload }: PostCardProps) {
  return post.video ? (
    <VideoPostCard post={post} onDownload={onDownload} />
  ) : (
    <ImagePostCard post={post} onDownload={onDownload} />
  );
}
