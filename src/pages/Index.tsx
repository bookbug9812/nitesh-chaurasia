import { useState } from 'react';
import { Instagram, Twitter, Youtube, Globe, BadgeCheck, Download, ChevronDown } from 'lucide-react';
import { profile, INITIAL_VISIBLE_POSTS, type SocialIcon } from '@/data/profile';
import PostCard from '@/components/profile/PostCard';
import PaidCard from '@/components/profile/PaidCard';
import InstallModal from '@/components/InstallModal';
import { trackEvent } from '@/lib/tracker';

const socialIcons: Record<SocialIcon, typeof Instagram> = {
  instagram: Instagram,
  twitter: Twitter,
  youtube: Youtube,
  globe: Globe,
};

export default function Index() {
  const [showAll, setShowAll] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openInstall = (source: string) => {
    trackEvent('install_click', { source });
    setIsModalOpen(true);
  };

  const visible = showAll ? profile.posts : profile.posts.slice(0, INITIAL_VISIBLE_POSTS);
  const hidden = profile.posts.length - INITIAL_VISIBLE_POSTS;

  return (
    <div className="profile-theme min-h-screen bg-gradient-to-b from-background via-background to-muted/40 text-foreground">
      <div className="mx-auto max-w-3xl pb-20">
        {/* Cover */}
        <div className="relative h-60 w-full overflow-hidden sm:h-80 md:rounded-b-3xl">
          <img src={profile.cover} alt="Profile cover" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        </div>

        <div className="px-5">
          {/* Avatar + name */}
          <div className="relative z-10 -mt-16 flex flex-col items-center sm:-mt-24 sm:flex-row sm:items-end sm:gap-5">
            <div className="h-32 w-32 shrink-0 overflow-hidden rounded-full border-4 border-background bg-muted shadow-2xl ring-1 ring-primary/20 sm:h-40 sm:w-40">
              <img src={profile.avatar} alt={profile.name} className="h-full w-full object-cover" />
            </div>
            <div className="mt-3 flex-1 text-center sm:mb-3 sm:text-left">
              <div className="flex items-center justify-center gap-1.5 sm:justify-start">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{profile.name}</h1>
                <BadgeCheck className="h-4 w-4 shrink-0 text-primary" />
              </div>
              <p className="text-sm text-muted-foreground">{profile.username}</p>
            </div>
            <div className="mt-4 flex gap-2 sm:mb-3 sm:mt-0">
              <button className="rounded-full bg-secondary px-7 py-2.5 text-sm font-medium text-secondary-foreground shadow-sm">
                Message
              </button>
            </div>
          </div>

          {/* Subscription promo */}
          <div className="mt-6 rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-rose-500/5 p-5 text-center">
            <p className="mx-auto max-w-xl text-sm font-medium leading-relaxed text-foreground/90">
              {profile.subscription.promo}
            </p>
            <button
              type="button"
              onClick={() => openInstall('subscription_promo')}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-6 py-3 text-base font-semibold text-bg shadow-lg transition-all duration-300 hover:scale-[1.02] hover:opacity-90 sm:w-auto"
            >
              <Download className="h-4 w-4" />
              {profile.subscription.cta}
            </button>
          </div>

          {/* Socials */}
          <div className="mt-6 flex items-center justify-center gap-3 sm:justify-start">
            {profile.socials.map((s) => {
              const Icon = socialIcons[s.icon];
              return (
                <a
                  key={s.label}
                  href={s.url}
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border/70 bg-card/80 text-foreground/80 shadow-sm backdrop-blur transition-all duration-300 hover:scale-110 hover:border-primary hover:text-primary hover:shadow-md"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          {/* Paid cards */}
          <div className="mt-10">
            <h2 className="mb-1 text-xl font-bold tracking-tight">Connect with me</h2>
            <p className="mb-4 text-sm text-muted-foreground">Pick a plan and let's get closer 😍</p>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profile.paidCards.map((card) => (
                <PaidCard key={card.id} card={card} onDownload={() => openInstall(`paid_card_${card.id}`)} />
              ))}
            </div>
          </div>

          {/* Posts feed */}
          <div className="mt-10">
            <h2 className="mb-1 text-xl font-bold tracking-tight">Our Super Models</h2>
            <p className="mb-4 text-sm text-muted-foreground">Fresh drops, just for you 🔥</p>
            <div className="flex flex-col gap-5">
              {visible.map((post) => (
                <PostCard key={post.id} post={post} onDownload={() => openInstall(`post_${post.id}`)} />
              ))}
            </div>
            {!showAll && hidden > 0 && (
              <button
                type="button"
                onClick={() => {
                  setShowAll(true);
                  trackEvent('load_more_click');
                }}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/40 bg-primary px-6 py-3.5 text-base font-bold text-primary-foreground shadow-lg transition-all duration-300 hover:scale-[1.02] hover:opacity-90"
              >
                <ChevronDown className="h-5 w-5" />
                Load More Supermodel ({hidden})
              </button>
            )}
          </div>
        </div>
      </div>

      <InstallModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
