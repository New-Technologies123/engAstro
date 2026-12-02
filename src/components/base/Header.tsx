import {
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type MouseEvent,
  type SetStateAction,
} from 'react';

import Styles from './header.module.scss';

import logoEn from '../../images/logo_fut_en.webp';

import { menuData } from './menuData';

interface MenuItem {
  title: string;
  titleEn?: string;
  url?: string;
  pageType?: string;
  children?: MenuItem[];
}

interface HeaderProps {
  pageType?: string;
}

/* =========================================================
   HELPERS
========================================================= */

const normalizePath = (path: string): string => {
  if (!path) return '/';

  const clean = path.split('?')[0].split('#')[0];

  if (clean === '/') return '/';

  return clean.replace(/\/+$/, '') + '/';
};

const isPathActive = (
  itemUrl?: string,
  currentPath?: string,
): boolean => {
  if (!itemUrl || !currentPath) return false;

  const itemPath = normalizePath(itemUrl);
  const current = normalizePath(currentPath);

  if (itemPath === '/') {
    return current === '/';
  }

  return (
    current === itemPath ||
    current.startsWith(itemPath)
  );
};

const itemHasActiveChild = (
  item: MenuItem,
  currentPath: string,
  pageType?: string,
): boolean => {
  if (
    isPathActive(item.url, currentPath) ||
    (!!item.pageType && item.pageType === pageType)
  ) {
    return true;
  }

  if (!item.children?.length) {
    return false;
  }

  return item.children.some((child) =>
    itemHasActiveChild(
      child,
      currentPath,
      pageType,
    ),
  );
};

/* =========================================================
   TRANSLATION
========================================================= */

const getItemTitle = (
  item: MenuItem,
  lang: 'ru' | 'en',
): string => {
  if (lang === 'en' && item.titleEn) {
    return item.titleEn;
  }

  return item.title;
};

/* =========================================================
   ICONS
========================================================= */

const ChevronDown = ({
  className = '',
}: {
  className?: string;
}) => (
  <svg
    className={className}
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M6 9l6 6 6-6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowRight = ({
  className = '',
}: {
  className?: string;
}) => (
  <svg
    className={className}
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M5 12h13M13 6l6 6-6 6"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LocationIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <circle
      cx="12"
      cy="9"
      r="2.3"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

const MailIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect
      x="3"
      y="5"
      width="18"
      height="14"
      rx="2"
      stroke="currentColor"
      strokeWidth="1.6"
    />
    <path
      d="m4 7 8 6 8-6"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M7.2 3.8 9.8 3a1.5 1.5 0 0 1 1.8.8l1.1 2.7a1.5 1.5 0 0 1-.3 1.6l-1.7 1.7a14 14 0 0 0 3.5 3.5l1.7-1.7a1.5 1.5 0 0 1 1.6-.3l2.7 1.1a1.5 1.5 0 0 1 .8 1.8l-.8 2.6a2 2 0 0 1-2 1.4C10.6 18.2 5.8 13.4 5.8 6.8a2 2 0 0 1 1.4-2Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/* =========================================================
   LANGUAGE SWITCHER
========================================================= */

interface LanguageSwitcherProps {
  lang: 'ru' | 'en';
  onChange: (language: 'ru' | 'en') => void;
  className?: string;
}

const LanguageSwitcher = ({
  lang,
  onChange,
  className = '',
}: LanguageSwitcherProps) => (
  <div
    className={[
      Styles.languageSwitcher,
      className,
    ]
      .filter(Boolean)
      .join(' ')}
    aria-label={
      lang === 'en'
        ? 'Language selection'
        : 'Выбор языка'
    }
  >
    <div className={Styles.langToggle}>
      <div
        className={[
          Styles.langSlider,
          lang === 'en'
            ? Styles.langSliderEn
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={() => onChange('ru')}
        className={
          lang === 'ru'
            ? Styles.languageActive
            : ''
        }
        aria-pressed={lang === 'ru'}
        aria-label="Русский язык"
      >
        RU
      </button>

      <button
        type="button"
        onClick={() => onChange('en')}
        className={
          lang === 'en'
            ? Styles.languageActive
            : ''
        }
        aria-pressed={lang === 'en'}
        aria-label="English language"
      >
        EN
      </button>
    </div>
  </div>
);

/* =========================================================
   DESKTOP MEGA MENU ITEM
========================================================= */

interface DesktopMenuItemProps {
  item: MenuItem;
  currentPath: string;
  pageType?: string;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  lang: 'ru' | 'en';
}

const DesktopMenuItem = ({
  item,
  currentPath,
  pageType,
  isOpen,
  onOpen,
  onClose,
  lang,
}: DesktopMenuItemProps) => {
  const hasChildren = Boolean(
    item.children && item.children.length,
  );

  const active = itemHasActiveChild(
    item,
    currentPath,
    pageType,
  );

  const title = getItemTitle(item, lang);

  return (
    <div
      className={[
        Styles.desktopNavItem,
        active
          ? Styles.desktopNavItemActive
          : '',
      ]
        .filter(Boolean)
        .join(' ')}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <a
        href={item.url || '#'}
        className={[
          Styles.navLink,
          active
            ? Styles.navLinkActive
            : '',
          isOpen
            ? Styles.navLinkOpen
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-current={
          active && !hasChildren
            ? 'page'
            : undefined
        }
      >
        <span>{title}</span>

        {hasChildren && (
          <ChevronDown
            className={[
              Styles.arrowDown,
              isOpen
                ? Styles.arrowOpen
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
          />
        )}
      </a>

      {hasChildren && isOpen && (
        <div className={Styles.megaMenu}>
          <div className={Styles.megaInner}>
            <div className={Styles.megaIntro}>
              <div
                className={
                  Styles.megaEyebrow
                }
              >
                {lang === 'en'
                  ? 'ENGINEERING SOLUTIONS'
                  : 'ИНЖЕНЕРНЫЕ РЕШЕНИЯ'}
              </div>

              <h3>{title}</h3>

              <p>
                {lang === 'en'
                  ? 'Comprehensive solutions and equipment for energy industry enterprises.'
                  : 'Комплексные решения и оборудование для предприятий ТЭК.'}
              </p>

              {item.url && (
                <a
                  href={item.url}
                  className={
                    Styles.megaAllLink
                  }
                >
                  {lang === 'en'
                    ? 'Open section'
                    : 'Открыть раздел'}

                  <ArrowRight
                    className={
                      Styles.arrowRight
                    }
                  />
                </a>
              )}
            </div>

            <div
              className={Styles.megaColumns}
            >
              {item.children?.map(
                (child, index) => {
                  const childActive =
                    itemHasActiveChild(
                      child,
                      currentPath,
                      pageType,
                    );

                  const childTitle =
                    getItemTitle(
                      child,
                      lang,
                    );

                  return (
                    <div
                      className={
                        Styles.megaColumn
                      }
                      key={`${child.title}-${index}`}
                    >
                      <a
                        href={
                          child.url || '#'
                        }
                        className={[
                          Styles.megaColumnTitle,
                          childActive
                            ? Styles.megaColumnActive
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <span
                          className={
                            Styles.megaNumber
                          }
                        >
                          {String(
                            index + 1,
                          ).padStart(2, '0')}
                        </span>

                        <span>
                          {childTitle}
                        </span>

                        <ArrowRight
                          className={
                            Styles.arrowRight
                          }
                        />
                      </a>

                      {child.children
                        ?.length ? (
                        <div
                          className={
                            Styles.desktopChildren
                          }
                        >
                          {child.children.map(
                            (
                              grandchild,
                              childIndex,
                            ) => {
                              const grandchildActive =
                                itemHasActiveChild(
                                  grandchild,
                                  currentPath,
                                  pageType,
                                );

                              const grandchildTitle =
                                getItemTitle(
                                  grandchild,
                                  lang,
                                );

                              return (
                                <a
                                  key={`${grandchild.title}-${childIndex}`}
                                  href={
                                    grandchild.url ||
                                    '#'
                                  }
                                  className={[
                                    Styles.desktopChildLink,
                                    grandchildActive
                                      ? Styles.desktopChildActive
                                      : '',
                                  ]
                                    .filter(
                                      Boolean,
                                    )
                                    .join(' ')}
                                >
                                  <span>
                                    {
                                      grandchildTitle
                                    }
                                  </span>

                                  <ArrowRight
                                    className={
                                      Styles.arrowRight
                                    }
                                  />
                                </a>
                              );
                            },
                          )}
                        </div>
                      ) : null}
                    </div>
                  );
                },
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================
   MOBILE MENU ITEM
========================================================= */

interface MobileMenuItemProps {
  item: MenuItem;
  currentPath: string;
  pageType?: string;
  level?: number;
  openItems: string[];
  setOpenItems: Dispatch<
    SetStateAction<string[]>
  >;
  parentId?: string;
  lang: 'ru' | 'en';
}

const MobileMenuItem = ({
  item,
  currentPath,
  pageType,
  level = 0,
  openItems,
  setOpenItems,
  parentId = '',
  lang,
}: MobileMenuItemProps) => {
  const itemId =
    parentId +
    (parentId ? '-' : '') +
    (item.url || item.title);

  const hasChildren = Boolean(
    item.children && item.children.length,
  );

  const isOpen =
    openItems.includes(itemId);

  const active = itemHasActiveChild(
    item,
    currentPath,
    pageType,
  );

  const title = getItemTitle(item, lang);

  const toggleItem = (
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    event.preventDefault();
    event.stopPropagation();

    if (!hasChildren) return;

    setOpenItems((previous) => {
      if (previous.includes(itemId)) {
        return previous.filter(
          (id) => id !== itemId,
        );
      }

      return [...previous, itemId];
    });
  };

  return (
    <div
      className={[
        Styles.mobileItem,
        active
          ? Styles.mobileItemActive
          : '',
      ]
        .filter(Boolean)
        .join(' ')}
      data-level={level}
    >
      <div
        className={Styles.mobileItemRow}
      >
        <a
          href={item.url || '#'}
          className={
            Styles.mobileItemLink
          }
          aria-current={
            active && !hasChildren
              ? 'page'
              : undefined
          }
        >
          {title}
        </a>

        {hasChildren && (
          <button
            type="button"
            className={[
              Styles.mobileArrowButton,
              isOpen
                ? Styles.mobileArrowButtonOpen
                : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={toggleItem}
            aria-label={
              isOpen
                ? lang === 'en'
                  ? `Collapse ${title}`
                  : `Свернуть ${title}`
                : lang === 'en'
                  ? `Open ${title}`
                  : `Открыть ${title}`
            }
            aria-expanded={isOpen}
          >
            <ChevronDown
              className={
                isOpen
                  ? Styles.mobileArrowOpen
                  : ''
              }
            />
          </button>
        )}
      </div>

      {hasChildren && isOpen && (
        <div
          className={
            Styles.mobileChildren
          }
        >
          {item.children?.map(
            (child, index) => (
              <MobileMenuItem
                key={`${child.title}-${index}`}
                item={child}
                currentPath={
                  currentPath
                }
                pageType={pageType}
                level={level + 1}
                openItems={openItems}
                setOpenItems={
                  setOpenItems
                }
                parentId={itemId}
                lang={lang}
              />
            ),
          )}
        </div>
      )}
    </div>
  );
};

/* =========================================================
   HEADER
========================================================= */

export const Header = ({
  pageType,
}: HeaderProps) => {
  const [mobileOpen, setMobileOpen] =
    useState(false);

  const [openDesktopMenu, setOpenDesktopMenu] =
    useState<string | null>(null);

  const [openItems, setOpenItems] =
    useState<string[]>([]);

  const [isScrolled, setIsScrolled] =
    useState(false);

  const [currentPath, setCurrentPath] =
    useState('/');

  const [lang, setLang] =
    useState<'ru' | 'en'>('en');

  /* =====================================================
     CURRENT PAGE
  ===================================================== */

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const updatePath = () => {
      setCurrentPath(
        normalizePath(
          window.location.pathname,
        ),
      );
    };

    updatePath();

    window.addEventListener(
      'popstate',
      updatePath,
    );

    return () => {
      window.removeEventListener(
        'popstate',
        updatePath,
      );
    };
  }, []);

  /* =====================================================
     SCROLL
  ===================================================== */

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleScroll = () => {
      setIsScrolled(
        window.scrollY > 8,
      );
    };

    handleScroll();

    window.addEventListener(
      'scroll',
      handleScroll,
      {
        passive: true,
      },
    );

    return () => {
      window.removeEventListener(
        'scroll',
        handleScroll,
      );
    };
  }, []);

  /* =====================================================
     LANGUAGE
  ===================================================== */

  const changeLanguage = (
    newLang: 'ru' | 'en',
  ) => {
    setLang(newLang);

    if (typeof window === 'undefined') {
      return;
    }

    if (newLang === 'en') {
      window.location.href =
        'https://eng.tech-new.ru';
    } else {
      window.location.href =
        'https://tech-new.ru';
    }
  };

  /* =====================================================
     CLOSE MOBILE MENU
  ===================================================== */

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setOpenItems([]);
  };

  /* =====================================================
     CART
  ===================================================== */

  const goToBasket = () => {
    closeMobileMenu();

    if (typeof window === 'undefined') {
      return;
    }

    window.dispatchEvent(
      new CustomEvent(
        'toggleGlobalCart',
      ),
    );
  };

  /* =====================================================
     ESCAPE
  ===================================================== */

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleEscape = (
      event: KeyboardEvent,
    ) => {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    };

    document.addEventListener(
      'keydown',
      handleEscape,
    );

    return () => {
      document.removeEventListener(
        'keydown',
        handleEscape,
      );
    };
  }, [mobileOpen]);

  /* =====================================================
     BODY LOCK
  ===================================================== */

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow =
      'hidden';

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [mobileOpen]);

  /* =====================================================
     MAIN LINKS
  ===================================================== */

  const mainLinks = useMemo(
    () => [
      {
        title:
          lang === 'en'
            ? 'Home'
            : 'Главная',
        url: '/home/',
        pageType: 'home',
      },
      {
        title:
          lang === 'en'
            ? 'About'
            : 'О компании',
        url: '/about/',
        pageType: 'about',
      },
    ],
    [lang],
  );

  /* =====================================================
     SECONDARY LINKS
  ===================================================== */

  const secondaryLinks = useMemo(
    () => [
      {
        title:
          lang === 'en'
            ? 'Documents'
            : 'Документы',
        url: '/documents/',
        pageType: 'documents',
      },
      {
        title:
          lang === 'en'
            ? 'News'
            : 'Новости',
        url: '/news/',
        pageType: 'news',
      },
      {
        title:
          lang === 'en'
            ? 'Careers'
            : 'Карьера',
        url: '/careers/',
        pageType: 'careers',
      },
      {
        title:
          lang === 'en'
            ? 'Contacts'
            : 'Контакты',
        url: '/contact/',
        pageType: 'contact',
      },
    ],
    [lang],
  );

  const isMainLinkActive = (
    url: string,
    type: string,
  ) => {
    return (
      isPathActive(
        url,
        currentPath,
      ) ||
      pageType === type
    );
  };

  return (
    <>
      <header
        className={[
          Styles.header,
          isScrolled
            ? Styles.headerScrolled
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {/* =================================================
            TOP CONTACT BAR
        ================================================= */}

        <div className={Styles.topBar}>
          <div
            className={
              Styles.topBarInner
            }
          >
            <div
              className={
                Styles.topBarLeft
              }
            >
              <span
                className={
                  Styles.topBarLabel
                }
              >
                {lang === 'en'
                  ? '"New Technologies" EPE LLC'
                  : 'ООО ИПП «Новые Технологии»'}
              </span>
            </div>

            <div
              className={
                Styles.topBarContacts
              }
            >
              <a
                href="#"
                className={
                  Styles.topContact
                }
                onClick={(event) =>
                  event.preventDefault()
                }
              >
                <span
                  className={
                    Styles.contactIcon
                  }
                >
                  <LocationIcon />
                </span>

                {lang === 'en'
                  ? 'Ufa, 32/2 Zaki Validi St.'
                  : 'Уфа, ул. Заки Валиди 32/2'}
              </a>

              <a
                href="mailto:nt@tech-new.ru"
                className={
                  Styles.topContact
                }
              >
                <span
                  className={
                    Styles.contactIcon
                  }
                >
                  <MailIcon />
                </span>

                nt@tech-new.ru
              </a>

              <a
                href="tel:+73472939333"
                className={
                  Styles.topContact
                }
              >
                <span
                  className={
                    Styles.contactIcon
                  }
                >
                  <PhoneIcon />
                </span>

                +7 (347) 293-93-33
              </a>
            </div>
          </div>
        </div>

        {/* =================================================
            MAIN HEADER
        ================================================= */}

        <div className={Styles.headerMain}>
          <div
            className={
              Styles.headerInner
            }
          >
            <a
              href="/home/"
              className={Styles.logo}
              aria-label={
                lang === 'en'
                  ? '"New Technologies" EPE LLC'
                  : 'ИПП «Новые Технологии»'
              }
            >
              <img
                src={logoEn.src}
                alt={
                  lang === 'en'
                    ? '"New Technologies" EPE LLC'
                    : 'ИПП «Новые Технологии»'
                }
              />
            </a>

            {/* =========================================
                DESKTOP NAV
            ========================================= */}

            <nav
              className={
                Styles.desktopNav
              }
              aria-label={
                lang === 'en'
                  ? 'Main navigation'
                  : 'Основная навигация'
              }
            >
              {mainLinks.map((link) => {
                const active =
                  isMainLinkActive(
                    link.url,
                    link.pageType,
                  );

                return (
                  <div
                    key={link.url}
                    className={
                      Styles.desktopNavItem
                    }
                  >
                    <a
                      href={link.url}
                      className={[
                        Styles.navLink,
                        active
                          ? Styles.navLinkActive
                          : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                      aria-current={
                        active
                          ? 'page'
                          : undefined
                      }
                    >
                      {link.title}
                    </a>
                  </div>
                );
              })}

              {menuData.map(
                (item, index) => {
                  const menuKey =
                    item.url ||
                    item.title ||
                    String(index);

                  return (
                    <DesktopMenuItem
                      key={menuKey}
                      item={
                        item as MenuItem
                      }
                      currentPath={
                        currentPath
                      }
                      pageType={
                        pageType
                      }
                      isOpen={
                        openDesktopMenu ===
                        menuKey
                      }
                      onOpen={() =>
                        setOpenDesktopMenu(
                          menuKey,
                        )
                      }
                      onClose={() =>
                        setOpenDesktopMenu(
                          null,
                        )
                      }
                      lang={lang}
                    />
                  );
                },
              )}

              {secondaryLinks.map(
                (link) => {
                  const active =
                    isMainLinkActive(
                      link.url,
                      link.pageType,
                    );

                  return (
                    <div
                      key={link.url}
                      className={
                        Styles.desktopNavItem
                      }
                    >
                      <a
                        href={link.url}
                        className={[
                          Styles.navLink,
                          active
                            ? Styles.navLinkActive
                            : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        aria-current={
                          active
                            ? 'page'
                            : undefined
                        }
                      >
                        {link.title}
                      </a>
                    </div>
                  );
                },
              )}
            </nav>

            {/* =========================================
                ACTIONS
            ========================================= */}

            <div
              className={
                Styles.headerActions
              }
            >
              {/* DESKTOP LANGUAGE */}

              <LanguageSwitcher
                lang={lang}
                onChange={
                  changeLanguage
                }
              />

              {/* MOBILE LANGUAGE */}

              <LanguageSwitcher
                lang={lang}
                onChange={
                  changeLanguage
                }
                className={
                  Styles.languageSwitcherHeaderMobile
                }
              />

              {/* PROJECT BUTTON */}

              <a
                href="/contact/"
                className={
                  Styles.projectButton
                }
              >
                {lang === 'en'
                  ? 'Discuss a project'
                  : 'Обсудить проект'}

                <ArrowRight />
              </a>

              {/* BURGER */}

              <button
                type="button"
                className={[
                  Styles.burger,
                  mobileOpen
                    ? Styles.burgerOpen
                    : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() =>
                  setMobileOpen(
                    (previous) =>
                      !previous,
                  )
                }
                aria-label={
                  mobileOpen
                    ? lang === 'en'
                      ? 'Close menu'
                      : 'Закрыть меню'
                    : lang === 'en'
                      ? 'Open menu'
                      : 'Открыть меню'
                }
                aria-expanded={
                  mobileOpen
                }
              >
                <span />
                <span />
                <span />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =====================================================
          MOBILE OVERLAY
      ===================================================== */}

      <div
        className={[
          Styles.mobileOverlay,
          mobileOpen
            ? Styles.mobileOverlayVisible
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* =====================================================
          MOBILE PANEL
      ===================================================== */}

      <aside
        className={[
          Styles.mobilePanel,
          mobileOpen
            ? Styles.mobilePanelVisible
            : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-hidden={!mobileOpen}
      >
        <div
          className={
            Styles.mobilePanelHeader
          }
        >
          <div>
            <span
              className={
                Styles.mobileMenuLabel
              }
            >
              {lang === 'en'
                ? 'MENU'
                : 'МЕНЮ'}
            </span>

            <span
              className={
                Styles.mobileMenuSub
              }
            >
              {lang === 'en'
                ? '"New Technologies" EPE LLC'
                : 'ИПП «Новые Технологии»'}
            </span>
          </div>

          <button
            type="button"
            className={
              Styles.mobileClose
            }
            onClick={closeMobileMenu}
            aria-label={
              lang === 'en'
                ? 'Close menu'
                : 'Закрыть меню'
            }
          >
            <span />
            <span />
          </button>
        </div>

        <nav
          className={Styles.mobileNav}
          aria-label={
            lang === 'en'
              ? 'Mobile navigation'
              : 'Мобильная навигация'
          }
        >
          {mainLinks.map((item) => (
            <a
              key={item.title}
              href={item.url}
              className={[
                Styles.mobileMainLink,
                isMainLinkActive(
                  item.url,
                  item.pageType,
                )
                  ? Styles.mobileMainLinkActive
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {item.title}
            </a>
          ))}

          {menuData.map(
            (
              item: MenuItem,
              index: number,
            ) => (
              <MobileMenuItem
                key={`${item.title}-${index}`}
                item={item}
                currentPath={
                  currentPath
                }
                pageType={pageType}
                openItems={openItems}
                setOpenItems={
                  setOpenItems
                }
                lang={lang}
              />
            ),
          )}

          {secondaryLinks.map((item) => (
            <a
              key={item.title}
              href={item.url}
              className={[
                Styles.mobileMainLink,
                isMainLinkActive(
                  item.url,
                  item.pageType,
                )
                  ? Styles.mobileMainLinkActive
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              {item.title}
            </a>
          ))}

          {/* =================================================
              MOBILE CONTACTS
          ================================================= */}

          <div
            className={Styles.mobileExtra}
          >
            <div
              className={
                Styles.mobileContacts
              }
            >
              <span
                className={
                  Styles.mobileContactsTitle
                }
              >
                {lang === 'en'
                  ? 'CONTACTS'
                  : 'КОНТАКТЫ'}
              </span>

              <a
                href="https://yandex.ru/maps/?text=Уфа%2C%20ул.%20Заки%20Валиди%2032%2F2"
                target="_blank"
                rel="noreferrer"
                className={
                  Styles.mobileAddress
                }
              >
                <span
                  className={
                    Styles.mobileContactIcon
                  }
                >
                  <LocationIcon />
                </span>

                <span>
                  {lang === 'en'
                    ? 'Ufa, 32/2 Zaki Validi St.'
                    : 'Уфа, ул. Заки Валиди 32/2'}
                </span>
              </a>

              <a href="mailto:nt@tech-new.ru">
                <span
                  className={
                    Styles.mobileContactIcon
                  }
                >
                  <MailIcon />
                </span>

                <span>
                  nt@tech-new.ru
                </span>
              </a>

              <a href="tel:+73472939333">
                <span
                  className={
                    Styles.mobileContactIcon
                  }
                >
                  <PhoneIcon />
                </span>

                <span>
                  +7 (347) 293-93-33
                </span>
              </a>
            </div>

            <a
              href="/contact/"
              className={
                Styles.mobileProjectButton
              }
            >
              <span>
                {lang === 'en'
                  ? 'Discuss a project'
                  : 'Обсудить проект'}
              </span>

              <ArrowRight />
            </a>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Header;