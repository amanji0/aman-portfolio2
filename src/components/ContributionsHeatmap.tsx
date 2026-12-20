"use client";

import { useMemo, useState } from "react";
import contribData from "@/data/contributions.json";
import { PROFILE } from "@/data/portfolio";

interface DayEntry {
  date: string;
  row: number;
  col: number;
  level: number;
  tip: string;
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function ContributionsHeatmap() {
  const [hoveredTip, setHoveredTip] = useState<{ text: string; x: number; y: number } | null>(null);

  const { grid, monthLabels, total, year } = useMemo(() => {
    const days = contribData.days as DayEntry[];
    const maxCol = Math.max(...days.map((d) => d.col), 52);
    const matrix: (DayEntry | null)[][] = Array.from({ length: 7 }, () =>
      Array.from({ length: maxCol + 1 }, () => null)
    );

    for (const d of days) {
      if (d.row >= 0 && d.row < 7 && d.col >= 0 && d.col <= maxCol) {
        matrix[d.row][d.col] = d;
      }
    }

    const labels: string[] = Array.from({ length: maxCol + 1 }, () => "");
    let lastMonth = -1;
    for (let col = 0; col <= maxCol; col++) {
      // Find first valid date in this column
      const cell = matrix.map((r) => r[col]).find(Boolean);
      if (cell) {
        const m = parseInt(cell.date.split("-")[1], 10) - 1;
        if (m !== lastMonth) {
          // Avoid overlapping month labels on very first column if partial
          if (col === 0 && parseInt(cell.date.split("-")[2], 10) > 10) {
            continue;
          }
          labels[col] = MONTH_NAMES[m];
          lastMonth = m;
        }
      }
    }

    return {
      grid: matrix,
      monthLabels: labels,
      total: contribData.total,
      year: contribData.year,
    };
  }, []);

  return (
    <div id="contributions" className="intro-contributions">
      <div className="w-full min-w-0">
        <p className="section-label" data-tone="red">
          Contributions
        </p>
        <p className="hm-total">
          <span>{total}</span> contributions in {year}
        </p>

        <div className="hm-scroll">
          <div className="hm" role="img" aria-label={`${total} contributions in ${year}`}>
            <div className="hm-row" aria-hidden="true">
              {monthLabels.map((m, idx) => (
                <span key={idx} className="hm-month">
                  {m}
                </span>
              ))}
            </div>
            {grid.map((rowCells, rIdx) => (
              <div key={rIdx} className="hm-row" aria-hidden="true">
                {rowCells.map((cell, cIdx) =>
                  cell ? (
                    <i
                      key={`${rIdx}-${cIdx}`}
                      className="hm-cell"
                      data-l={cell.level}
                      title={cell.tip}
                      onMouseEnter={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        setHoveredTip({
                          text: cell.tip,
                          x: rect.left + rect.width / 2,
                          y: rect.top,
                        });
                      }}
                      onMouseLeave={() => setHoveredTip(null)}
                    />
                  ) : (
                    <i key={`${rIdx}-${cIdx}`} className="hm-cell hm-empty" />
                  )
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="hm-foot">
          <span>
            Activity on{" "}
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-(--fg)"
            >
              GitHub
            </a>
          </span>
          <span className="inline-flex items-center gap-1.5" aria-hidden="true">
            <span>Less</span>
            <i className="hm-cell hm-legend" data-l="0" />
            <i className="hm-cell hm-legend" data-l="1" />
            <i className="hm-cell hm-legend" data-l="2" />
            <i className="hm-cell hm-legend" data-l="3" />
            <i className="hm-cell hm-legend" data-l="4" />
            <span>More</span>
          </span>
        </div>
      </div>

      {hoveredTip && (
        <div
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-md px-2 py-1 text-[11px] font-medium whitespace-nowrap shadow-md"
          style={{
            left: hoveredTip.x,
            top: hoveredTip.y - 6,
            background: "var(--fg)",
            color: "var(--bg)",
          }}
        >
          {hoveredTip.text}
        </div>
      )}
    </div>
  );
}
