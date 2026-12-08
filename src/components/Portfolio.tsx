import { useEffect, useRef, useState } from "react";
import portfolio from "../data/portfolio";
import PortfolioItem from "./PortfolioItem";
import Title from "./Title";

const ITEMS_PER_PAGE = 4;

function Portfolio() {
  const [page, setPage] = useState(1);
  const [gridMinHeight, setGridMinHeight] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);

  // Card heights depend on the width, so forget the saved height when it changes
  useEffect(() => {
    let width = window.innerWidth;
    const handleResize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      setGridMinHeight(0);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.ceil(portfolio.length / ITEMS_PER_PAGE);
  const start = (page - 1) * ITEMS_PER_PAGE;
  const visible = portfolio.slice(start, start + ITEMS_PER_PAGE);

  const goTo = (p: number) => {
    if (p < 1 || p > totalPages || p === page) return;
    // Don't let a shorter page pull the buttons upwards
    const height = gridRef.current?.offsetHeight ?? 0;
    setGridMinHeight((prev) => Math.max(prev, height));
    setPage(p);
  };

  const btnBase =
    "h-8 min-w-8 px-2.5 rounded-lg text-xs font-medium border transition-colors duration-150 " +
    "disabled:opacity-40 disabled:cursor-not-allowed";
  const btnIdle =
    "bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 " +
    "border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800";
  const btnActive =
    "bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 border-stone-900 dark:border-stone-100";

  return (
    <div className="main-container py-5 md:py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Title id="portfolio">Portfolio</Title>

        <div
          ref={gridRef}
          className="grid grid-cols-2 lg:grid-cols-2 gap-2 content-start"
          style={{ minHeight: gridMinHeight }}
        >
          {visible.map((project, i) => (
            <PortfolioItem
              key={project.title}
              index={i}
              imgUrl={project.imgUrl}
              title={project.title}
              stack={project.stack}
              link={project.link}
              description={project.description}
            />
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Portfolio pagination"
            className="flex items-center justify-center gap-1.5 mt-5"
          >
            <button
              type="button"
              className={`${btnBase} ${btnIdle}`}
              onClick={() => goTo(page - 1)}
              disabled={page === 1}
              aria-label="Previous page"
            >
              ‹ Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                type="button"
                className={`${btnBase} ${p === page ? btnActive : btnIdle}`}
                onClick={() => goTo(p)}
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p}`}
              >
                {p}
              </button>
            ))}

            <button
              type="button"
              className={`${btnBase} ${btnIdle}`}
              onClick={() => goTo(page + 1)}
              disabled={page === totalPages}
              aria-label="Next page"
            >
              Next ›
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}

export default Portfolio;
