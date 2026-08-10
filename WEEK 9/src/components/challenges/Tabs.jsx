import { useState } from 'react';

/**
 * Day 3 challenge: reusable Tabs.
 * `tabs` is an array of { label, content }.
 */
function Tabs({ tabs }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      <div role="tablist" aria-label="Tabs" className="flex gap-1 border-b-2 border-line">
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            role="tab"
            aria-selected={activeIndex === i}
            id={`tab-${i}`}
            aria-controls={`tabpanel-${i}`}
            onClick={() => setActiveIndex(i)}
            className={[
              'px-4 py-2 font-body text-sm font-semibold transition-colors',
              activeIndex === i
                ? 'border-b-2 border-rust text-rust'
                : 'text-ink/60 hover:text-ink',
            ].join(' ')}
            style={{ marginBottom: '-2px' }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`tabpanel-${activeIndex}`}
        aria-labelledby={`tab-${activeIndex}`}
        className="animate-[fadein_150ms_ease-in] py-4"
      >
        {tabs[activeIndex]?.content}
      </div>
    </div>
  );
}

export default Tabs;
