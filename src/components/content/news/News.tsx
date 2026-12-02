
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

import type {
  CSSProperties,
  KeyboardEvent,
  PointerEvent,
} from 'react';

import { createPortal } from 'react-dom';

import Styles from './news.module.scss';

import { Gallery } from '../../ui/gallery/Gallery';
import { BackToTop } from '../../ui/back-to-top/BackToTop';

import {
  NEWS_DATA,
  CATEGORIES,
  getCategoryColor,
  type TNewsItem,
} from './newsData';

/* =========================================================
   CONSTANTS
========================================================= */

const MOBILE_INITIAL_COUNT = 2;
const DESKTOP_INITIAL_COUNT = 4;

const MOBILE_PAGE_SIZE = 2;
const DESKTOP_PAGE_SIZE = 3;

/*
 * The first category in newsData.ts is "All".
 * It is used as the default filter and displays every story.
 */
const ALL_CATEGORY = 'All';

/* =========================================================
   HELPERS
========================================================= */

function newsWord(count: number): string {
  const form = new Intl.PluralRules('en').select(count);

  return form === 'one' ? 'news item' : 'news items';
}

/*
 * Keep the category values from newsData.ts unchanged.
 * Only the labels shown to the user are translated.
 */
function categoryLabel(category: string): string {
  const labels: Record<string, string> = {
    All: 'All',
    Exhibition: 'Exhibitions',
    Partnership: 'Partnerships',
    Award: 'Awards',
    Ecology: 'Ecology',

    // Compatibility with Russian category values, if present.
    Все: 'All',
    'Новости компании': 'Company news',
    Выставка: 'Exhibition',
    Проекты: 'Projects',
    Партнерства: 'Partnerships',
    Награды: 'Awards',
    Экология: 'Ecology',
    Событие: 'Event',
  };

  return labels[category] ?? category;
}

/* =========================================================
   NEWS CARD
========================================================= */

type NewsCardProps = {
  news: TNewsItem;
  onOpen: (
    news: TNewsItem,
    trigger: HTMLElement,
  ) => void;
  photoId?: number;
  onPhotoChange: (photoId: number) => void;
  featured?: boolean;
};

function NewsCard({
  news,
  onOpen,
  photoId,
  onPhotoChange,
  featured = false,
}: NewsCardProps) {
  return (
    <article
      className={`${Styles.newsItem} ${
        featured ? Styles.featured : ''
      }`}
    >
      {news.photos.length > 0 ? (
        <div
          className={Styles.cardGallery}
          data-news-gallery
        >
          <Gallery
            photos={news.photos}
            photoId={photoId}
            onPhotoChange={onPhotoChange}
          />
        </div>
      ) : (
        <div
          className={Styles.cardNoPhoto}
          aria-hidden="true"
        >
          <span className={Styles.noPhotoMark}>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <rect
                x="3"
                y="4"
                width="18"
                height="16"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.6"
              />

              <path
                d="M7 8h6v5H7zM16 8h2M16 11h2M7 16h11"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>

          <span className={Styles.noPhotoCaption}>
            Company news
          </span>
        </div>
      )}

      <div className={Styles.cardBody}>
        {featured && (
          <span className={Styles.featuredLabel}>
            Featured story
          </span>
        )}

        <div className={Styles.newsMeta}>
          <span
            className={Styles.newsBadge}
            style={
              {
                '--category-color': getCategoryColor(
                  news.category,
                ),
              } as CSSProperties
            }
          >
            {categoryLabel(news.category)}
          </span>

          <span className={Styles.newsDate}>
            {news.date}
          </span>
        </div>

        <h2 className={Styles.newsTitle}>
          <button
            type="button"
            className={Styles.titleButton}
            onClick={(event) =>
              onOpen(news, event.currentTarget)
            }
          >
            {news.title}
          </button>
        </h2>

        <p className={Styles.newsDescription}>
          {news.description}
        </p>

        <button
          type="button"
          className={Styles.readMore}
          data-open-news
          onClick={(event) =>
            onOpen(news, event.currentTarget)
          }
          aria-label={`Read story: ${news.title}`}
        >
          Read story{' '}
          <span aria-hidden="true">↗</span>
        </button>
      </div>
    </article>
  );
}

/* =========================================================
   NEWS DETAILS DIALOG
========================================================= */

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

function NewsDialog({
  news,
  newsIndex,
  newsTotal,
  onNavigate,
  onClose,
  returnFocusTo,
  photoId,
  onPhotoChange,
}: NewsDialogProps) {
  const titleId = useId();

  const dialogRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const dragStartY = useRef<number | null>(null);
  const dragPointerId = useRef<number | null>(null);
  const dragDistance = useRef(0);

  const dismissTimer = useRef<number | null>(null);

  /* -------------------------------------------------------
     Lock page scrolling and manage focus
  ------------------------------------------------------- */

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    closeRef.current?.focus();

    return () => {
      if (dismissTimer.current !== null) {
        window.clearTimeout(dismissTimer.current);
      }

      document.body.style.overflow = previousOverflow;

      if (returnFocusTo?.isConnected) {
        returnFocusTo.focus();
      }
    };
  }, [returnFocusTo]);

  /* -------------------------------------------------------
     Reset scroll when changing the story
  ------------------------------------------------------- */

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [news.id]);

  /* -------------------------------------------------------
     Keyboard navigation and focus trap
  ------------------------------------------------------- */

  const handleKeyDown = (
    event: KeyboardEvent<HTMLDivElement>,
  ) => {
    /*
     * The Gallery may open its own enlarged-image viewer.
     * Let that viewer handle keyboard interactions first.
     */
    if (
      document.querySelector(
        '[class*="modalOverlay"]',
      )
    ) {
      return;
    }

    if (event.key === 'Escape') {
      event.stopPropagation();
      onClose();
      return;
    }

    if (
      event.key !== 'Tab' ||
      !dialogRef.current
    ) {
      return;
    }

    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(
        [
          'button:not([disabled])',
          'a[href]',
          'input:not([disabled])',
          '[tabindex]:not([tabindex="-1"])',
        ].join(', '),
      ),
    ).filter(
      (element) =>
        element.getClientRects().length > 0,
    );

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!first || !last) {
      return;
    }

    if (
      event.shiftKey &&
      document.activeElement === first
    ) {
      event.preventDefault();
      last.focus();
    } else if (
      !event.shiftKey &&
      document.activeElement === last
    ) {
      event.preventDefault();
      first.focus();
    }
  };

  /* -------------------------------------------------------
     Mobile swipe-to-dismiss
  ------------------------------------------------------- */

  const resetDrag = () => {
    dragStartY.current = null;
    dragPointerId.current = null;
    dragDistance.current = 0;

    dialogRef.current?.classList.remove(
      Styles.dragging,
    );

    dialogRef.current?.style.removeProperty(
      '--drag-y',
    );
  };

  const handleDragStart = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (
      !window.matchMedia('(max-width: 700px)').matches
    ) {
      return;
    }

    if (
      event.pointerType === 'mouse' &&
      event.button !== 0
    ) {
      return;
    }

    if (
      (event.target as Element).closest('button')
    ) {
      return;
    }

    dragStartY.current = event.clientY;
    dragPointerId.current = event.pointerId;
    dragDistance.current = 0;

    event.currentTarget.setPointerCapture(
      event.pointerId,
    );
  };

  const handleDragMove = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (
      dragPointerId.current !== event.pointerId ||
      dragStartY.current === null
    ) {
      return;
    }

    const distance = Math.max(
      0,
      event.clientY - dragStartY.current,
    );

    dragDistance.current = distance;

    if (distance > 0 && dialogRef.current) {
      dialogRef.current.classList.add(
        Styles.dragging,
      );

      dialogRef.current.style.setProperty(
        '--drag-y',
        `${distance}px`,
      );
    }
  };

  const handleDragEnd = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (
      dragPointerId.current !== event.pointerId
    ) {
      return;
    }

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId,
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    }

    const shouldClose =
      dragDistance.current > 110;

    if (shouldClose && dialogRef.current) {
      dragStartY.current = null;
      dragPointerId.current = null;

      dialogRef.current.classList.remove(
        Styles.dragging,
      );

      dialogRef.current.style.setProperty(
        '--drag-y',
        '100dvh',
      );

      dismissTimer.current = window.setTimeout(
        onClose,
        220,
      );
    } else {
      resetDrag();
    }
  };

  const handleDragCancel = (
    event: PointerEvent<HTMLDivElement>,
  ) => {
    if (
      dragPointerId.current !== event.pointerId
    ) {
      return;
    }

    if (
      event.currentTarget.hasPointerCapture(
        event.pointerId,
      )
    ) {
      event.currentTarget.releasePointerCapture(
        event.pointerId,
      );
    }

    resetDrag();
  };

  /* -------------------------------------------------------
     Render dialog in document.body
  ------------------------------------------------------- */

  return createPortal(
    <div
      className={Styles.newsModalOverlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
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
            <strong>News</strong>

            <span>
              {newsIndex + 1} of {newsTotal}
            </span>
          </div>

          <div className={Styles.modalActions}>
            {newsTotal > 1 && (
              <>
                <button
                  type="button"
                  className={Styles.newsNavButton}
                  onClick={() => onNavigate(-1)}
                  disabled={newsIndex === 0}
                  aria-label="Previous story"
                >
                  ←
                </button>

                <button
                  type="button"
                  className={Styles.newsNavButton}
                  onClick={() => onNavigate(1)}
                  disabled={
                    newsIndex === newsTotal - 1
                  }
                  aria-label="Next story"
                >
                  →
                </button>
              </>
            )}

            <button
              ref={closeRef}
              type="button"
              className={Styles.closeButton}
              onClick={onClose}
              aria-label="Close story"
            >
              <svg
                viewBox="0 0 24 24"
                width="22"
                height="22"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className={Styles.modalScroll}
        >
          <div className={Styles.modalIntro}>
            <div className={Styles.newsMeta}>
              <span
                className={Styles.newsBadge}
                style={
                  {
                    '--category-color':
                      getCategoryColor(news.category),
                  } as CSSProperties
                }
              >
                {categoryLabel(news.category)}
              </span>

              <span className={Styles.newsDate}>
                {news.date}
              </span>
            </div>

            <h2
              id={titleId}
              className={Styles.modalTitle}
            >
              {news.title}
            </h2>

            <p className={Styles.modalSubtitle}>
              {news.description}
            </p>
          </div>

          {news.photos.length > 0 && (
            <div className={Styles.modalGallery}>
              <Gallery
                photos={news.photos}
                photoId={photoId}
                onPhotoChange={onPhotoChange}
              />

              <p className={Styles.galleryHint}>
                Click a photo to enlarge it. If there
                are multiple photos, you can browse
                through them.
              </p>
            </div>
          )}

          <div className={Styles.modalContent}>
            {news.content.map(
              (paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ),
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/* =========================================================
   MAIN NEWS PAGE
========================================================= */

export const News = () => {
  /*
   * IMPORTANT:
   * The English newsData.ts uses "All" as its first category.
   * Selecting "All" must display the complete NEWS_DATA array.
   */
  const [activeFilter, setActiveFilter] = useState(
    ALL_CATEGORY,
  );

  const [isMobile, setIsMobile] = useState(true);

  const [visibleCount, setVisibleCount] = useState(
    MOBILE_INITIAL_COUNT,
  );

  const [selectedNews, setSelectedNews] =
    useState<TNewsItem | null>(null);

  const [returnFocusTo, setReturnFocusTo] =
    useState<HTMLElement | null>(null);

  const [photoIds, setPhotoIds] = useState<
    Record<number, number>
  >({});

  const titleRef = useRef<HTMLDivElement>(null);

  /* -------------------------------------------------------
     Responsive layout
  ------------------------------------------------------- */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      '(max-width: 700px)',
    );

    const updateLayout = () => {
      const mobile = mediaQuery.matches;

      setIsMobile(mobile);

      setVisibleCount(
        mobile
          ? MOBILE_INITIAL_COUNT
          : DESKTOP_INITIAL_COUNT,
      );
    };

    updateLayout();

    mediaQuery.addEventListener(
      'change',
      updateLayout,
    );

    return () => {
      mediaQuery.removeEventListener(
        'change',
        updateLayout,
      );
    };
  }, []);

  /* -------------------------------------------------------
     Pagination settings
  ------------------------------------------------------- */

  const initialCount = isMobile
    ? MOBILE_INITIAL_COUNT
    : DESKTOP_INITIAL_COUNT;

  const pageSize = isMobile
    ? MOBILE_PAGE_SIZE
    : DESKTOP_PAGE_SIZE;

  /* -------------------------------------------------------
     Filter news
  ------------------------------------------------------- */

  const isAllFilter =
    activeFilter === ALL_CATEGORY;

  const filteredNews = isAllFilter
    ? NEWS_DATA
    : NEWS_DATA.filter(
        (news) => news.category === activeFilter,
      );

  const visibleNews = filteredNews.slice(
    0,
    visibleCount,
  );

  const hasMoreNews =
    visibleCount < filteredNews.length;

  const canCollapse =
    visibleCount > initialCount;

  const selectedNewsIndex = selectedNews
    ? filteredNews.findIndex(
        (news) => news.id === selectedNews.id,
      )
    : -1;

  /* -------------------------------------------------------
     Open and close story
  ------------------------------------------------------- */

  const openNews = useCallback(
    (
      news: TNewsItem,
      trigger: HTMLElement,
    ) => {
      setReturnFocusTo(trigger);
      setSelectedNews(news);
    },
    [],
  );

  const closeNews = useCallback(() => {
    setSelectedNews(null);
  }, []);

  /* -------------------------------------------------------
     Remember selected photo for each story
  ------------------------------------------------------- */

  const updatePhotoId = useCallback(
    (newsId: number, photoId: number) => {
      setPhotoIds((current) => ({
        ...current,
        [newsId]: photoId,
      }));
    },
    [],
  );

  /* -------------------------------------------------------
     Navigate between stories in the current category
  ------------------------------------------------------- */

  const navigateNews = (
    direction: -1 | 1,
  ) => {
    const nextNews =
      filteredNews[selectedNewsIndex + direction];

    if (nextNews) {
      setSelectedNews(nextNews);
    }
  };

  /* -------------------------------------------------------
     Change category
  ------------------------------------------------------- */

  const handleFilterChange = (
    category: string,
  ) => {
    setActiveFilter(category);

    setVisibleCount(initialCount);

    setSelectedNews(null);
  };

  /* -------------------------------------------------------
     Collapse list and return to the page heading
  ------------------------------------------------------- */

  const handleCollapse = () => {
    setVisibleCount(initialCount);

    window.requestAnimationFrame(() => {
      titleRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  };

  /* -------------------------------------------------------
     Render
  ------------------------------------------------------- */

  return (
    <>
      <section
        className={Styles.newsPage}
        aria-label="Company news"
      >
        {/* PAGE HEADER */}

        <div
          ref={titleRef}
          className={Styles.pageHeader}
        >
          <span className={Styles.eyebrow}>
            Company life{' '}
            <span aria-hidden="true">/</span>{' '}
            News
          </span>

          <h1>News and events</h1>

          <p>
            Exhibitions, projects, partnerships and
            key company events.
          </p>
        </div>

        {/* FILTERS AND NEWS COUNT */}

        <div className={Styles.toolbar}>
          <div className={Styles.filtersWrap}>
            <div
              className={Styles.filters}
              role="group"
              aria-label="News filters"
            >
              {CATEGORIES.map((category) => {
                const isActive =
                  activeFilter === category;

                return (
                  <button
                    key={category}
                    type="button"
                    className={[
                      Styles.filterBtn,
                      isActive ? Styles.active : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                    aria-pressed={isActive}
                    onClick={() =>
                      handleFilterChange(category)
                    }
                  >
                    {categoryLabel(category)}
                  </button>
                );
              })}
            </div>
          </div>

          <p
            className={Styles.newsCount}
            aria-live="polite"
          >
            {isMobile
              ? `${visibleNews.length} of ${
                  filteredNews.length
                } ${newsWord(filteredNews.length)}`
              : `Showing ${
                  visibleNews.length
                } of ${
                  filteredNews.length
                } ${newsWord(filteredNews.length)}`}
          </p>
        </div>

        {/* NEWS LIST */}

        {visibleNews.length > 0 ? (
          <div className={Styles.newsContent}>
            {visibleNews.map((news, index) => (
              <NewsCard
                key={news.id}
                news={news}
                featured={
                  index === 0 && isAllFilter
                }
                onOpen={openNews}
                photoId={photoIds[news.id]}
                onPhotoChange={(photoId) =>
                  updatePhotoId(news.id, photoId)
                }
              />
            ))}
          </div>
        ) : (
          <p className={Styles.emptyState}>
            There are no stories in this category yet.
          </p>
        )}

        {/* SHOW MORE / SHOW LESS */}

        {(hasMoreNews || canCollapse) && (
          <div className={Styles.controlsContainer}>
            {hasMoreNews && (
              <button
                type="button"
                className={Styles.showMoreBtn}
                onClick={() => {
                  setVisibleCount((count) =>
                    Math.min(
                      count + pageSize,
                      filteredNews.length,
                    ),
                  );
                }}
              >
                Show more{' '}
                <span aria-hidden="true">↓</span>
              </button>
            )}

            {canCollapse && (
              <button
                type="button"
                className={Styles.hideBtn}
                onClick={handleCollapse}
              >
                Show less ↑
              </button>
            )}
          </div>
        )}
      </section>

      <BackToTop />

      {/* STORY DIALOG */}

      {selectedNews && (
        <NewsDialog
          news={selectedNews}
          newsIndex={selectedNewsIndex}
          newsTotal={filteredNews.length}
          onNavigate={navigateNews}
          onClose={closeNews}
          returnFocusTo={returnFocusTo}
          photoId={photoIds[selectedNews.id]}
          onPhotoChange={(photoId) =>
            updatePhotoId(selectedNews.id, photoId)
          }
        />
      )}
    </>
  );
};