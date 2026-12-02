import { useRef, useState } from 'react';

export function CardCarousel({
  items,
  renderItem,
  ariaLabel = 'Carrusel de tarjetas',
  desktopColumns = 3,
}) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const hasOverflowOnDesktop = items.length > desktopColumns;

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || !items.length) return;
    const firstChild = el.firstElementChild;
    const cardWidth = firstChild ? firstChild.getBoundingClientRect().width + 18 : el.clientWidth;
    if (cardWidth <= 0) return;
    const idx = Math.round(el.scrollLeft / cardWidth);
    setActiveIndex(Math.min(items.length - 1, Math.max(0, idx)));
  };

  const scrollToIndex = (idx) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(items.length - 1, Math.max(0, idx));
    const targetChild = el.children[clamped];
    if (targetChild) {
      el.scrollTo({ left: targetChild.offsetLeft - el.offsetLeft, behavior: 'smooth' });
    }
    setActiveIndex(clamped);
  };

  return (
    <div
      className={`carousel-shell ${hasOverflowOnDesktop ? 'has-desktop-overflow' : 'desktop-fits'}`}
      role="region"
      aria-label={ariaLabel}
    >
      <div className="carousel-controls-bar">
        <span className="carousel-swipe-hint">Desliza para explorar</span>
        <div className="carousel-arrow-group">
          <button
            type="button"
            className="carousel-arrow-btn"
            aria-label="Anterior"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex <= 0}
          >
            ‹
          </button>
          <span className="carousel-counter">
            {Math.min(activeIndex + 1, items.length)} / {items.length}
          </span>
          <button
            type="button"
            className="carousel-arrow-btn"
            aria-label="Siguiente"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex >= items.length - 1}
          >
            ›
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className={`carousel-track cols-${desktopColumns}`}
        onScroll={handleScroll}
      >
        {items.map((item, idx) => (
          <div key={item.id || idx} className="carousel-slide">
            {renderItem(item, idx)}
          </div>
        ))}
      </div>

      {items.length > 1 ? (
        <div className="carousel-dots" aria-hidden="true">
          {items.map((item, idx) => (
            <button
              key={item.id || idx}
              type="button"
              className={`carousel-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => scrollToIndex(idx)}
              tabIndex={-1}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
