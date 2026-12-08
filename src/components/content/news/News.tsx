import { createContext, forwardRef, useCallback, useContext, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, usePresence, useReducedMotion } from 'framer-motion';
import Styles from './news.module.scss';
import { Gallery } from '../../ui/gallery/Gallery';
import { BackToTop } from '../../ui/back-to-top/BackToTop';
import {
  NEWS_DATA,
  CATEGORIES,
  getCategoryColor,
  type TNewsItem,
} from './newsData';

const ArrowUpRight = () => (
  <svg
    aria-hidden="true"
    focusable="false"
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
  >
    <path d="M5 15 15 5M6 5h9v9" />
  </svg>
);

const ALL_NEWS_INITIAL_COUNT = 4;
const MOBILE_INITIAL_COUNT = 2;
const CATEGORY_INITIAL_COUNT = 3;
const MOBILE_PAGE_SIZE = 2;
const DESKTOP_PAGE_SIZE = 3;
const LIST_RESIZE_DURATION = 0.3;

function getInitialCount(category: string, isMobile: boolean) {
  if (isMobile && (category === 'All' || category === 'Exhibition')) return MOBILE_INITIAL_COUNT;
  return category === 'All' ? ALL_NEWS_INITIAL_COUNT : CATEGORY_INITIAL_COUNT;
}

function newsWord(count: number) {
  return count === 1 ? 'article' : 'articles';
}

async function preloadNewsPhotos(news: TNewsItem[], photoIds: Record<number, number>) {
  await Promise.all(news.map(async (item) => {
    const photo = item.photos.find((photo) => photo.id === photoIds[item.id]) ?? item.photos[0];
    if (!photo) return;
    const image = new Image();
    image.src = photo.src;
    // Decode before revealing the card; a failed photo must not block navigation.
    await image.decode().catch(() => undefined);
  }));
}

const NewsHeightExitContext = createContext<((remove: () => void) => () => void) | null>(null);

type AnimatedNewsContentProps = {
  children: ReactNode;
  animateHeight?: boolean;
  clipMargin?: number;
  duration?: number;
  ease?: [number, number, number, number];
  onResizeProgress?: (progress: number) => void;
  onResizeComplete?: () => void;
};

function AnimatedNewsContent({ children, animateHeight = true, clipMargin = 32, duration = LIST_RESIZE_DURATION, ease = [0.2, 0.8, 0.2, 1], onResizeProgress, onResizeComplete }: AnimatedNewsContentProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | null>(null);
  const pendingRemovals = useRef(new Set<() => void>());
  const resizeRange = useRef<{ from: number; to: number } | null>(null);

  const finishRemovals = useCallback(() => {
    const container = containerRef.current;
    const content = contentRef.current;
    if (!container || !content) return;
    // Ignore completion of an older animation if a new resize is pending.
    if (Math.abs(container.getBoundingClientRect().height - content.getBoundingClientRect().height) > 1) return;
    onResizeProgress?.(1);
    onResizeComplete?.();
    const removals = [...pendingRemovals.current];
    pendingRemovals.current.clear();
    removals.forEach((remove) => remove());
  }, [onResizeProgress, onResizeComplete]);

  const waitForHeight = useCallback((remove: () => void) => {
    pendingRemovals.current.add(remove);
    // Also cover removals that do not change the height of a grid row.
    const frame = requestAnimationFrame(finishRemovals);
    return () => {
      cancelAnimationFrame(frame);
      pendingRemovals.current.delete(remove);
    };
  }, [finishRemovals]);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    setHeight(content.getBoundingClientRect().height);
    // Keep this container mounted across categories so every content change,
    // including the controls below the grid, animates from the current height.
    const observer = new ResizeObserver(([entry]) => {
      resizeRange.current = {
        from: containerRef.current?.getBoundingClientRect().height ?? entry.contentRect.height,
        to: entry.contentRect.height,
      };
      setHeight(entry.contentRect.height);
    });
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={containerRef}
      initial={false}
      animate={{ height: animateHeight ? height ?? 'auto' : 'auto' }}
      transition={{ duration: reduceMotion || !animateHeight ? 0 : duration, ease }}
      onUpdate={(latest) => {
        const range = resizeRange.current;
        if (!range || range.from === range.to || typeof latest.height !== 'number') return;
        const progress = (latest.height - range.from) / (range.to - range.from);
        onResizeProgress?.(Math.max(0, Math.min(1, progress)));
      }}
      onAnimationComplete={finishRemovals}
      style={{ overflow: 'clip', overflowClipMargin: `${clipMargin}px` }}
    >
      <NewsHeightExitContext.Provider value={waitForHeight}>
        <div ref={contentRef} style={{ display: 'flow-root' }}>{children}</div>
      </NewsHeightExitContext.Provider>
    </motion.div>
  );
}

type NewsCardProps = {
  news: TNewsItem;
  onOpen: (news: TNewsItem, trigger: HTMLElement) => void;
  photoId?: number;
  onPhotoChange: (photoId: number) => void;
  featured?: boolean;
  animateOnMount?: boolean;
};

const NewsCard = forwardRef<HTMLElement, NewsCardProps>(function NewsCard({ news, onOpen, photoId, onPhotoChange, featured = false, animateOnMount = false }, ref) {
  const reduceMotion = useReducedMotion();
  const [isPresent, safeToRemove] = usePresence();
  const waitForHeight = useContext(NewsHeightExitContext);

  useEffect(() => {
    if (isPresent || !safeToRemove) return;
    if (reduceMotion || !waitForHeight) {
      safeToRemove();
      return;
    }
    return waitForHeight(safeToRemove);
  }, [isPresent, safeToRemove, reduceMotion, waitForHeight]);

  return (
    <motion.article
      ref={ref}
      className={`${Styles.newsItem} ${featured ? Styles.featured : ''}`}
      initial={animateOnMount && !reduceMotion ? { opacity: 0 } : false}
      animate={{ opacity: 1, pointerEvents: isPresent ? 'auto' : 'none' }}
      transition={{ duration: reduceMotion ? 0 : 0.24 }}
    >
      {news.photos.length > 0 ? (
        <div className={Styles.cardMedia}>
          <Gallery
            variant="card"
            photos={news.photos}
            photoId={photoId}
            onPhotoChange={onPhotoChange}
            onImageClick={(trigger) => onOpen(news, trigger)}
            imageLabel={news.title}
            loading="eager"
          />
        </div>
      ) : (
        <div className={Styles.cardNoPhoto} aria-hidden="true">
          <span className={Styles.noPhotoMark}>
            <svg viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.6" />
              <path d="M7 8h6v5H7zM16 8h2M16 11h2M7 16h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className={Styles.noPhotoCaption}>Company news</span>
        </div>
      )}

      <div className={Styles.cardBody}>
        {featured && <span className={Styles.featuredLabel}>Featured story</span>}
        <div className={Styles.newsMeta}>
          <span
            className={Styles.newsBadge}
            style={{ '--category-color': getCategoryColor(news.category) } as CSSProperties}
          >
            {news.category}
          </span>
          <span className={Styles.newsDate}>{news.date}</span>
        </div>

        <h2 className={Styles.newsTitle}>
          <button type="button" className={Styles.titleButton} onClick={(event) => onOpen(news, event.currentTarget)}>
            {news.title}
          </button>
        </h2>
        <p className={Styles.newsDescription}>{news.description}</p>

        <button
          type="button"
          className={Styles.readMore}
          data-open-news
          onClick={(event) => onOpen(news, event.currentTarget)}
          aria-label={`Read article: ${news.title}`}
        >
          Read article <span aria-hidden="true"><ArrowUpRight /></span>
        </button>
      </div>
    </motion.article>
  );
});

type NewsDialogProps = {
  news: TNewsItem;
  newsIndex: number;
  newsTotal: number;
  onNavigate: (direction: -1 | 1) => void;
  onClose: () => void;
  returnFocusTo: HTMLElement | null;
  photoId?: number;
  onPhotoChange: (photoId: number) => void;
};

function NewsDialog({ news, newsIndex, newsTotal, onNavigate, onClose, returnFocusTo, photoId, onPhotoChange }: NewsDialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dragStartY = useRef<number | null>(null);
  const dragPointerId = useRef<number | null>(null);
  const dragDistance = useRef(0);
  const dismissTimer = useRef<number | null>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    return () => {
      if (dismissTimer.current !== null) window.clearTimeout(dismissTimer.current);
      document.body.style.overflow = previousOverflow;
      if (returnFocusTo?.isConnected) returnFocusTo.focus();
    };
  }, [returnFocusTo]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [news.id]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    // Gallery opens its own photo viewer above this dialog. Let that viewer
    // handle Escape and Tab while a photo is enlarged.
    if (document.querySelector('[class*="modalOverlay"]')) return;

    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
      return;
    }

    if (event.key !== 'Tab' || !dialogRef.current) return;

    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((element) => element.getClientRects().length > 0);

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (!first || !last) return;

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const resetDrag = () => {
    dragStartY.current = null;
    dragPointerId.current = null;
    dragDistance.current = 0;
    dialogRef.current?.classList.remove(Styles.dragging);
    dialogRef.current?.style.removeProperty('--drag-y');
  };

  const handleDragStart = (event: PointerEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(max-width: 700px)').matches) return;
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if ((event.target as Element).closest('button')) return;
    dragStartY.current = event.clientY;
    dragPointerId.current = event.pointerId;
    dragDistance.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleDragMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragPointerId.current !== event.pointerId || dragStartY.current === null) return;
    const distance = Math.max(0, event.clientY - dragStartY.current);
    dragDistance.current = distance;
    if (distance > 0 && dialogRef.current) {
      dialogRef.current.classList.add(Styles.dragging);
      dialogRef.current.style.setProperty('--drag-y', `${distance}px`);
    }
  };

  const handleDragEnd = (event: PointerEvent<HTMLDivElement>) => {
    if (dragPointerId.current !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const shouldClose = dragDistance.current > 110;
    if (shouldClose && dialogRef.current) {
      dragStartY.current = null;
      dragPointerId.current = null;
      dialogRef.current.classList.remove(Styles.dragging);
      dialogRef.current.style.setProperty('--drag-y', '100dvh');
      dismissTimer.current = window.setTimeout(onClose, 220);
    } else {
      resetDrag();
    }
  };

  const handleDragCancel = (event: PointerEvent<HTMLDivElement>) => {
    if (dragPointerId.current !== event.pointerId) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    resetDrag();
  };

  return createPortal(
    <div
      className={Styles.newsModalOverlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className={Styles.newsModal}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onKeyDown={handleKeyDown}
      >
        <div
          className={Styles.modalTopbar}
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragCancel}
        >
          <div className={Styles.modalPosition}>
            <strong>Article</strong>
            <span>{newsIndex + 1} of {newsTotal}</span>
          </div>
          <div className={Styles.modalActions}>
            {newsTotal > 1 && (
              <>
                <button
                  type="button"
                  className={Styles.newsNavButton}
                  onClick={() => onNavigate(-1)}
                  disabled={newsIndex === 0}
                  aria-label="Previous article"
                >←</button>
                <button
                  type="button"
                  className={Styles.newsNavButton}
                  onClick={() => onNavigate(1)}
                  disabled={newsIndex === newsTotal - 1}
                  aria-label="Next article"
                >→</button>
              </>
            )}
            <button
              ref={closeRef}
              type="button"
              className={Styles.closeButton}
              onClick={onClose}
              aria-label="Close article"
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        <div ref={scrollRef} className={Styles.modalScroll}>
          <div className={Styles.modalIntro}>
            <div className={Styles.newsMeta}>
              <span
                className={Styles.newsBadge}
                style={{ '--category-color': getCategoryColor(news.category) } as CSSProperties}
              >
                {news.category}
              </span>
              <span className={Styles.newsDate}>{news.date}</span>
            </div>
            <h2 id={titleId} className={Styles.modalTitle}>{news.title}</h2>
            <p className={Styles.modalSubtitle}>{news.description}</p>
          </div>

          {news.photos.length > 0 && (
            <div className={Styles.modalGallery}>
              <Gallery photos={news.photos} photoId={photoId} onPhotoChange={onPhotoChange} />
              <p className={Styles.galleryHint}>Click a photo to enlarge it. Use the arrows to browse additional photos.</p>
            </div>
          )}

          <div className={Styles.modalContent}>
            {news.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

export const News = () => {
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState('All');
  const [isMobile, setIsMobile] = useState(true);
  const [visibleCount, setVisibleCount] = useState(MOBILE_INITIAL_COUNT);
  const [selectedNews, setSelectedNews] = useState<TNewsItem | null>(null);
  const [returnFocusTo, setReturnFocusTo] = useState<HTMLElement | null>(null);
  const [photoIds, setPhotoIds] = useState<Record<number, number>>({});
  const listStartRef = useRef<HTMLDivElement>(null);
  const loadRequestRef = useRef(0);
  const [isLoadingCards, setIsLoadingCards] = useState(false);
  const [animateCategoryHeight, setAnimateCategoryHeight] = useState(true);
  const [collapseScroll, setCollapseScroll] = useState<{ requestId: number; from: number; to: number } | null>(null);

  useEffect(() => {
    if (!collapseScroll) return;
    const rootStyle = document.documentElement.style;
    const previousAnchor = rootStyle.overflowAnchor;
    rootStyle.overflowAnchor = 'none';
    return () => { rootStyle.overflowAnchor = previousAnchor; };
  }, [collapseScroll]);

  useEffect(() => () => { loadRequestRef.current += 1; }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 700px)');
    const updateLayout = () => {
      loadRequestRef.current += 1;
      setCollapseScroll(null);
      setIsLoadingCards(false);
      const mobile = mediaQuery.matches;
      setIsMobile(mobile);
      setVisibleCount(getInitialCount(activeFilter, mobile));
    };
    updateLayout();
    mediaQuery.addEventListener('change', updateLayout);
    return () => mediaQuery.removeEventListener('change', updateLayout);
  }, [activeFilter]);

  const initialCount = getInitialCount(activeFilter, isMobile);
  const pageSize = isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE;

  const filteredNews = activeFilter === 'All'
    ? NEWS_DATA
    : NEWS_DATA.filter((news) => news.category === activeFilter);
  const visibleNews = filteredNews.slice(0, visibleCount);
  const hasMoreNews = visibleCount < filteredNews.length;
  const canCollapse = visibleCount > initialCount;
  const selectedNewsIndex = selectedNews
    ? filteredNews.findIndex((news) => news.id === selectedNews.id)
    : -1;

  const openNews = useCallback((news: TNewsItem, trigger: HTMLElement) => {
    setReturnFocusTo(trigger);
    setSelectedNews(news);
  }, []);
  const closeNews = useCallback(() => setSelectedNews(null), []);

  const updatePhotoId = useCallback((newsId: number, photoId: number) => {
    setPhotoIds((current) => ({ ...current, [newsId]: photoId }));
  }, []);

  const navigateNews = (direction: -1 | 1) => {
    const nextNews = filteredNews[selectedNewsIndex + direction];
    if (nextNews) setSelectedNews(nextNews);
  };

  const handleFilterChange = async (category: string) => {
    const requestId = ++loadRequestRef.current;
    setCollapseScroll(null);
    setIsLoadingCards(true);
    const nextNews = category === 'All' ? NEWS_DATA : NEWS_DATA.filter((news) => news.category === category);
    await preloadNewsPhotos(nextNews.slice(0, getInitialCount(category, isMobile)), photoIds);
    if (requestId !== loadRequestRef.current) return;
    setAnimateCategoryHeight(true);
    setActiveFilter(category);
    setVisibleCount(getInitialCount(category, isMobile));
    setSelectedNews(null);
    setIsLoadingCards(false);
  };

  const handleShowMore = async () => {
    const requestId = ++loadRequestRef.current;
    setCollapseScroll(null);
    const nextCount = Math.min(visibleCount + pageSize, filteredNews.length);
    setIsLoadingCards(true);
    await preloadNewsPhotos(filteredNews.slice(visibleCount, nextCount), photoIds);
    if (requestId !== loadRequestRef.current) return;
    setAnimateCategoryHeight(false);
    setVisibleCount(nextCount);
    setIsLoadingCards(false);
  };

  const handleCollapse = () => {
    const requestId = ++loadRequestRef.current;
    setIsLoadingCards(false);
    setAnimateCategoryHeight(false);
    setVisibleCount(initialCount);
    const listStart = listStartRef.current;
    if (listStart) {
      const target = Math.max(0, Math.min(
        window.scrollY + listStart.getBoundingClientRect().top - 100,
        document.documentElement.scrollHeight - window.innerHeight,
      ));
      setCollapseScroll({ requestId, from: window.scrollY, to: target });
    }
  };

  const syncCollapseScroll = useCallback((progress: number) => {
    if (!collapseScroll || collapseScroll.requestId !== loadRequestRef.current) return;
    const top = collapseScroll.from + (collapseScroll.to - collapseScroll.from) * progress;
    window.scrollTo({ top, behavior: 'instant' });
  }, [collapseScroll]);

  const finishCollapseScroll = useCallback(() => {
    if (collapseScroll?.requestId === loadRequestRef.current) setCollapseScroll(null);
  }, [collapseScroll]);

  return (
    <>
      <section className={Styles.newsPage} aria-label="Company news" aria-busy={isLoadingCards}>
        <div className={Styles.pageHeader}>
          <div className={Styles.headerCopy}>
            <span className={Styles.eyebrow}>Company life <span aria-hidden="true">/</span> News</span>
            <h1>News and events</h1>
            <p>Exhibitions, projects, partnerships and key company events.</p>
          </div>
          <div className={Styles.headerAside}>
            <span>Latest update</span>
            <strong>{NEWS_DATA[0].date}</strong>
            <span>Keep up with the latest company news</span>
          </div>
        </div>

        <div ref={listStartRef} className={Styles.toolbar}>
          <div className={Styles.filtersWrap}>
            <div
              className={Styles.filters}
              role="group"
              aria-label="Filter news"
            >
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`${Styles.filterBtn} ${activeFilter === category ? Styles.active : ''}`}
                  aria-pressed={activeFilter === category}
                  onClick={() => handleFilterChange(category)}
                >
                  {category === 'All' ? 'All news' : category}
                </button>
              ))}
            </div>
          </div>
          <div className={Styles.toolbarMeta}>
            <span className={Styles.filterHint} aria-hidden="true">
              Browse categories
              <svg viewBox="0 0 24 24" fill="none" focusable="false">
                <path d="M4 12h16m-4-4 4 4-4 4M8 8l-4 4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <p className={Styles.newsCount} aria-live="polite">
              {isMobile ? `${visibleNews.length} of ${filteredNews.length} ${newsWord(filteredNews.length)}` : `Showing ${visibleNews.length} of ${filteredNews.length} ${newsWord(filteredNews.length)}`}
            </p>
          </div>
        </div>

        <AnimatedNewsContent animateHeight={animateCategoryHeight}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFilter}
              initial={{ opacity: reduceMotion ? 1 : 0 }}
              animate={{ opacity: 1, transition: { duration: reduceMotion ? 0 : 0.18 } }}
              exit={{ opacity: reduceMotion ? 1 : 0, transition: { duration: reduceMotion ? 0 : 0.12 } }}
            >
              {visibleNews.length > 0 ? (
                <AnimatedNewsContent
                  clipMargin={0}
                  duration={collapseScroll ? 0.65 : LIST_RESIZE_DURATION}
                  ease={collapseScroll ? [0.4, 0, 0.2, 1] : undefined}
                  onResizeProgress={collapseScroll ? syncCollapseScroll : undefined}
                  onResizeComplete={collapseScroll ? finishCollapseScroll : undefined}
                >
                  <div className={Styles.newsContent} style={{ position: 'relative' }}>
                    <AnimatePresence initial={false} mode="popLayout">
                      {visibleNews.map((news, index) => (
                        <NewsCard
                          key={news.id}
                          news={news}
                          featured={index === 0 && activeFilter === 'All'}
                          animateOnMount={index >= initialCount}
                          onOpen={openNews}
                          photoId={photoIds[news.id]}
                          onPhotoChange={(photoId) => updatePhotoId(news.id, photoId)}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </AnimatedNewsContent>
              ) : (
                <p className={Styles.emptyState}>There are no articles in this category yet.</p>
              )}

              {(hasMoreNews || canCollapse) && (
                <div className={Styles.controlsContainer}>
                  {hasMoreNews && (
                    <button
                      type="button"
                      className={Styles.showMoreBtn}
                      onClick={handleShowMore}
                      disabled={isLoadingCards}
                    >
                      {isLoadingCards ? 'Loading…' : 'Show more'} <span aria-hidden="true">↓</span>
                    </button>
                  )}
                  {canCollapse && (
                    <button type="button" className={Styles.hideBtn} onClick={handleCollapse}>
                      Show less ↑
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </AnimatedNewsContent>
      </section>

      <BackToTop />
      {selectedNews && (
        <NewsDialog
          news={selectedNews}
          newsIndex={selectedNewsIndex}
          newsTotal={filteredNews.length}
          onNavigate={navigateNews}
          onClose={closeNews}
          returnFocusTo={returnFocusTo}
          photoId={photoIds[selectedNews.id]}
          onPhotoChange={(photoId) => updatePhotoId(selectedNews.id, photoId)}
        />
      )}
    </>
  );
};
