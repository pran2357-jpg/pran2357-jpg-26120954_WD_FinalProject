import React, { useMemo, useState } from 'react';
import { ExternalLink, Heart, MessageCircle, Trash2 } from 'lucide-react';
import {
  placeholderSvg,
  resolveStudioLook,
  STUDIO,
  WA_HELLO,
  waLink,
  WishlistCategory,
} from '../data/studio';

export interface SavedLook {
  k: string;
  svc: string;
  n: string;
  d?: string;
  img?: string;
  cat?: string;
}

interface WishlistSectionProps {
  saved: SavedLook[];
  onRemoveLook: (k: string) => void;
  onZoomImage: (src: string, cap: string) => void;
}

type FilterOption = 'All' | WishlistCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Makeup', 'Mehendi', 'Draping', 'Photoshoot'];

function triggerExternalLink(url: string) {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export default function WishlistSection({
  saved,
  onRemoveLook,
  onZoomImage,
}: WishlistSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [waSentUrl, setWaSentUrl] = useState('');

  const enrichedSaved = useMemo(
    () =>
      saved.map((item) => {
        const resolved = resolveStudioLook(item.k, item.svc, item.n);
        return {
          ...resolved,
          img: item.img || resolved.img,
        };
      }),
    [saved],
  );

  const categoryCounts = useMemo(() => {
    const counts: Record<WishlistCategory, number> = {
      Makeup: 0,
      Mehendi: 0,
      Draping: 0,
      Photoshoot: 0,
    };
    for (const item of enrichedSaved) {
      counts[item.wishlistCategory] += 1;
    }
    return counts;
  }, [enrichedSaved]);

  const filteredItems = useMemo(() => {
    if (filter === 'All') return enrichedSaved;
    return enrichedSaved.filter((item) => item.wishlistCategory === filter);
  }, [enrichedSaved, filter]);

  const wishlistWhatsAppUrl = useMemo(() => {
    const siteBase = `${window.location.origin}${window.location.pathname}`;
    const lines = [
      `${WA_HELLO}Hi ${STUDIO.artist}, here is My Bridal Wishlist from ${STUDIO.name}:`,
      '',
      ...enrichedSaved.map(
        (item, idx) =>
          `${idx + 1}. ${item.n} (${item.wishlistCategory}) — ${siteBase}#/${item.svcKey}`,
      ),
    ];
    return waLink(lines.join('\n'));
  }, [enrichedSaved]);

  const handleEnquireWishlist = () => {
    setWaSentUrl(wishlistWhatsAppUrl);
    triggerExternalLink(wishlistWhatsAppUrl);
  };

  return (
    <>
      <section className="pad dark">
        <p className="lab">Saved Inspirations</p>
        <h1 className="my-4">
          My Bridal <em>Wishlist.</em>
        </h1>
        <p className="max-w-[52ch]">
          Keep every makeup finish, mehendi design, saree drape, and bridal portrait you love in
          one place.
        </p>
      </section>

      <section className="pad">
        {enrichedSaved.length === 0 ? (
          <div className="wl-empty">
            <h2>Your dream bridal look starts here ♡</h2>
            <p>Explore our bridal inspirations and save the looks you love.</p>
            <a className="btn" href="#/services">
              Explore Inspirations
            </a>
          </div>
        ) : (
          <>
            <div className="wl-top-actions">
              <div className="wl-filter-bar" role="tablist" aria-label="Wishlist category filters">
                {FILTER_OPTIONS.map((cat) => {
                  const count =
                    cat === 'All' ? enrichedSaved.length : categoryCounts[cat];
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={filter === cat}
                      className={`wl-filter-btn ${filter === cat ? 'on' : ''}`}
                      onClick={() => setFilter(cat)}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>
              <span className="wl-total-count">
                {enrichedSaved.length} saved inspiration{enrichedSaved.length === 1 ? '' : 's'}
              </span>
            </div>

            {filteredItems.length === 0 ? (
              <div className="wl-empty py-12">
                <p className="mb-4">No inspirations saved under {filter} yet.</p>
                <a className="btn sm" href="#/services">
                  Explore Inspirations
                </a>
              </div>
            ) : (
              <div className="wl-grid">
                {filteredItems.map((item) => (
                  <article key={item.k} className="wl-card">
                    <div
                      className="wl-card-media"
                      onClick={() => onZoomImage(item.img, `${item.wishlistCategory} · ${item.n}`)}
                    >
                      <img
                        src={item.img || placeholderSvg(item.n)}
                        alt={`${item.n} — ${item.wishlistCategory}`}
                        referrerPolicy="no-referrer"
                      />
                      <button
                        type="button"
                        className="card-heart-btn on"
                        aria-label={`Remove ${item.n} from wishlist`}
                        title="Remove from wishlist"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveLook(item.k);
                        }}
                      >
                        <Heart size={17} fill="currentColor" />
                      </button>
                    </div>

                    <div className="wl-card-body">
                      <span className="wl-meta">{item.wishlistCategory}</span>
                      <h3 className="wl-card-title">{item.n}</h3>

                      <div className="wl-simple-actions">
                        <a className="wl-btn-sm" href={`#/${item.svcKey}`}>
                          <ExternalLink size={13} />
                          View Inspiration
                        </a>
                        <button
                          type="button"
                          className="wl-btn-sm"
                          onClick={() => onRemoveLook(item.k)}
                        >
                          <Trash2 size={13} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="wl-footer-cta">
              <button
                type="button"
                className="btn wa inline-flex items-center justify-center gap-2"
                onClick={handleEnquireWishlist}
              >
                <MessageCircle size={17} />
                Enquire About My Wishlist
              </button>
              {waSentUrl && (
                <a
                  className="btn line"
                  href={waSentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open WhatsApp Message ↗
                </a>
              )}
            </div>
          </>
        )}
      </section>
    </>
  );
}
