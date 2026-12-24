import {
  ChevronLeft,
  ChevronRight,
  FileText,
  Star,
  X,
  ChevronDown,
  Folder,
} from "react-feather";

function PaperSidebar({
  papers,
  selectedPaper,
  onPaperChange,
  importantQuestions,
  onQuestionSelect,
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
  expandedCategories,
  onCategoryToggle,
}) {
  // Defines the display order of exam categories
  const examTypes = ["Minor 1", "Minor 2", "Major"];

  // Groups papers by exam type and sorts them by year
  const groupedPapers = examTypes.map((examType) => ({
    examType: examType,

    papers: papers
      .filter((paper) => paper.examType === examType)
      .sort((a, b) => b.year - a.year),
  }));
  return (
    <>
      {/* Mobile sidebar backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 top-16 z-30 bg-black/40 lg:hidden"
        />
      )}
      <aside
        className={`
        fixed
        left-0
        top-16
        z-40
        flex
        h-[calc(100dvh-4rem)]
        overflow-hidden
        w-64
        max-w-[85vw]
        flex-col
        border-r
        border-slate-200
        bg-white
        transition-all
        duration-300
        dark:border-slate-800
        dark:bg-slate-950

        ${isMobileOpen ? "visible translate-x-0" : "invisible -translate-x-full pointer-events-none"}

        lg:visible lg:pointer-events-auto lg:translate-x-0
        lg:max-w-none
        ${isCollapsed ? "lg:w-20" : "lg:w-64"}
      `}
      >
        {/* Header */}
        <div
          className={`
    flex
    h-14
    shrink-0
    items-center
    justify-between
    px-3
    border-b
    border-slate-200
    dark:border-slate-800

    ${isCollapsed ? "lg:justify-center lg:px-0" : ""}
  `}
        >
          <span
            className={`
      min-w-0 truncate px-2 text-xs font-semibold tracking-wider
      text-slate-500 dark:text-slate-400
      ${isCollapsed ? "lg:hidden" : ""}
    `}
          >
            QUESTION PAPERS
          </span>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>

          {/* Desktop collapse button */}
          <button
            type="button"
            onClick={() => setIsCollapsed((current) => !current)}
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800 lg:flex"
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isCollapsed ? (
              <ChevronRight size={18} />
            ) : (
              <ChevronLeft size={18} />
            )}
          </button>
        </div>

        {/* Years */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-2 py-5 sm:px-3">
          <p className={`mb-3 px-2 text-[11px] font-semibold tracking-wider text-slate-400 ${isCollapsed ? "lg:hidden" : ""}`}>
            PAPERS
          </p>

          {/* Grouped question papers */}
<div className="space-y-3">
  {groupedPapers.map((group) => {
    const isExpanded = expandedCategories.includes(group.examType);

    const isActiveCategory =
      selectedPaper.examType === group.examType;

    return (
      <div key={group.examType}>

        {/* Exam category button */}
        <button
          type="button"
          onClick={() => {
            // Expand the desktop sidebar if it is collapsed
            if (isCollapsed && window.matchMedia("(min-width: 1024px)").matches) {
              setIsCollapsed(false);

              if (!isExpanded) {
                onCategoryToggle(group.examType);
              }
            } else {
              onCategoryToggle(group.examType);
            }
          }}
          aria-expanded={isExpanded}
          title={group.examType}
          className={`
            flex w-full min-w-0 items-center gap-2 sm:gap-3 rounded-lg
            px-2 sm:px-3 py-2.5 text-sm font-semibold
            transition-colors

            ${
              isActiveCategory
                ? "text-blue-600 dark:text-blue-400"
                : "text-slate-600 dark:text-slate-300"
            }

            hover:bg-slate-100
            dark:hover:bg-slate-800

            ${isCollapsed ? "lg:justify-center lg:px-2" : ""}
          `}
        >
          <Folder size={17} strokeWidth={1.8} className="shrink-0" />

          <span
            className={`
              min-w-0 flex-1 text-left
              ${isCollapsed ? "lg:hidden" : ""}
            `}
          >
            {group.examType}
          </span>

          <span className={`shrink-0 ${isCollapsed ? "lg:hidden" : ""}`}>
            {isExpanded ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}
          </span>
        </button>

        {/* Papers inside the category */}
        {isExpanded && (
          <div
            className={`
              ml-2 mt-1 space-y-1 sm:ml-3
              border-l border-slate-200 pl-2 sm:pl-3
              dark:border-slate-800
              ${isCollapsed ? "lg:hidden" : ""}
            `}
          >
            {group.papers.length === 0 ? (
              <p className="px-3 py-2 text-xs text-slate-400">
                No papers available.
              </p>
            ) : (
              group.papers.map((paper) => {
                const isSelected =
                  selectedPaper.id === paper.id;

                return (
                  <button
                    key={paper.id}
                    type="button"
                    onClick={() => {
                      onPaperChange(paper);
                      setIsMobileOpen(false);
                    }}
                    className={`
                      flex w-full min-w-0 items-center gap-2 sm:gap-3
                      rounded-lg px-2 sm:px-3 py-2.5
                      text-left transition-colors

                      ${
                        isSelected
                          ? "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-400"
                          : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                      }
                    `}
                  >
                    <FileText
                      size={16}
                      strokeWidth={1.8}
                      className="shrink-0"
                    />

                    <span className="text-sm font-medium">
                      {paper.year}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
    );
  })}
</div>

          {/* Important Questions */}
          <section className="mt-8">
            <p className={`mb-3 px-2 text-[11px] font-semibold tracking-wider text-slate-400 ${isCollapsed ? "lg:hidden" : ""}`}>
              IMPORTANT QUESTIONS
            </p>

            {importantQuestions.length === 0 ? (
              <p className={`px-2 text-xs leading-5 text-slate-400 dark:text-slate-500 ${isCollapsed ? "lg:hidden" : ""}`}>
                Questions you mark as important will appear here.
              </p>
            ) : (
              <div className="space-y-1">
                {importantQuestions.map((question) => (
                  <button
                    key={question.id}
                    type="button"
                    onClick={() => {
                      onQuestionSelect(question.id);
                      setIsMobileOpen(false);
                    }}
                    title={
                      isCollapsed ? `Question ${question.number}` : undefined
                    }
                    className={`
                    flex
                    w-full
                    items-center
                    rounded-lg
                    text-left
                    text-slate-600
                    transition-colors
                    hover:bg-slate-100
                    hover:text-slate-900
                    dark:text-slate-300
                    dark:hover:bg-slate-800
                    dark:hover:text-white

                    ${
                      isCollapsed
                        ? "gap-3 px-3 py-2.5 lg:justify-center lg:gap-0 lg:px-2 lg:py-3"
                        : "gap-3 px-3 py-2.5"
                    }
                  `}
                  >
                    <Star size={16} strokeWidth={1.8} className="shrink-0" />

                    <span className={`min-w-0 truncate text-xs font-medium ${isCollapsed ? "lg:hidden" : ""}`}>
                      Question {question.number}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Original Paper */}
        <div className="shrink-0 border-t border-slate-200 p-3 dark:border-slate-800">
          <button
            type="button"
            title={isCollapsed ? "Original Paper" : undefined}
            className={`
            flex
            w-full
            items-center
            rounded-lg
            text-slate-600
            transition
            hover:bg-slate-100
            hover:text-slate-900
            dark:text-slate-300
            dark:hover:bg-slate-800
            dark:hover:text-white

            ${isCollapsed ? "gap-3 px-3 py-2.5 lg:justify-center lg:gap-0 lg:px-2 lg:py-3" : "gap-3 px-3 py-2.5"}
          `}
          >
            <FileText size={17} strokeWidth={1.8} className="shrink-0" />

            <span className={`min-w-0 text-sm font-medium ${isCollapsed ? "lg:hidden" : ""}`}>Original Paper</span>
          </button>
        </div>
      </aside>
    </>
  );
}

export default PaperSidebar;
