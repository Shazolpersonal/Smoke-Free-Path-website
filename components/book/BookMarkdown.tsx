"use client";

import React from "react";
import type { ReaderTheme } from "./ChapterAudioPlayer";

interface BookMarkdownProps {
  markdown: string;
  theme?: ReaderTheme;
}

const THEME_PALETTE: Record<
  ReaderTheme,
  {
    h1: string;
    h2: string;
    h3: string;
    text: string;
    muted: string;
    link: string;
    hr: string;
    tableBorder: string;
    tableHead: string;
    tableRowAlt: string;
    code: string;
    cautionBox: string;
    cautionTitle: string;
    scienceBox: string;
    scienceTitle: string;
    spiritualBox: string;
    spiritualTitle: string;
    quoteBox: string;
  }
> = {
  light: {
    h1: "text-[#0F5132]",
    h2: "text-[#0F5132] border-[#E2E8F0]",
    h3: "text-[#166534]",
    text: "text-[#1A2332]",
    muted: "text-[#4A524D]",
    link: "text-[#0F5132] hover:text-[#8A6408]",
    hr: "border-[#E2E8F0]",
    tableBorder: "border-[#D9E0E6]",
    tableHead: "bg-[#0F5132] text-[#FAFAF7]",
    tableRowAlt: "bg-[#F8F5EC]",
    code: "bg-[#F1ECE1] text-[#0F5132]",
    cautionBox: "bg-[#FEF2F2] border-l-[#991B1B] text-[#1A2332]",
    cautionTitle: "text-[#991B1B]",
    scienceBox: "bg-[#EFF8FB] border-l-[#0E5A6F] text-[#1A2332]",
    scienceTitle: "text-[#0E5A6F]",
    spiritualBox: "bg-[#ECFDF5] border-l-[#0F5132] text-[#1A2332]",
    spiritualTitle: "text-[#0F5132]",
    quoteBox: "bg-[#FEF9EC] border-l-[#8A6408] text-[#1A2332]",
  },
  dark: {
    h1: "text-[#2DD4BF]",
    h2: "text-[#2DD4BF] border-[#263140]",
    h3: "text-[#34D399]",
    text: "text-[#F3EFE6]",
    muted: "text-[#C8D1CC]",
    link: "text-[#2DD4BF] hover:text-[#F5C947]",
    hr: "border-[#263140]",
    tableBorder: "border-[#2A3646]",
    tableHead: "bg-[#1A222C] text-[#2DD4BF]",
    tableRowAlt: "bg-[#161C24]",
    code: "bg-[#1A222C] text-[#F5C947]",
    cautionBox: "bg-[#EF4444]/12 border-l-[#F87171] text-[#F3EFE6]",
    cautionTitle: "text-[#FCA5A5]",
    scienceBox: "bg-[#38BDF8]/12 border-l-[#38BDF8] text-[#F3EFE6]",
    scienceTitle: "text-[#7DD3FC]",
    spiritualBox: "bg-[#10B981]/12 border-l-[#2DD4BF] text-[#F3EFE6]",
    spiritualTitle: "text-[#34D399]",
    quoteBox: "bg-[#D4A017]/12 border-l-[#F5C947] text-[#F3EFE6]",
  },
  sepia: {
    h1: "text-[#215732]",
    h2: "text-[#215732] border-[#D8C7A8]",
    h3: "text-[#2F6E42]",
    text: "text-[#36271C]",
    muted: "text-[#5C4738]",
    link: "text-[#215732] hover:text-[#7A521C]",
    hr: "border-[#D8C7A8]",
    tableBorder: "border-[#D8C7A8]",
    tableHead: "bg-[#215732] text-[#FAF3E3]",
    tableRowAlt: "bg-[#EDE0C6]",
    code: "bg-[#E5D7BA] text-[#215732]",
    cautionBox: "bg-[#F7E1E1] border-l-[#9E2A2B] text-[#36271C]",
    cautionTitle: "text-[#8B1E1E]",
    scienceBox: "bg-[#E5EFF1] border-l-[#1D5B6D] text-[#36271C]",
    scienceTitle: "text-[#164A59]",
    spiritualBox: "bg-[#E4EFE2] border-l-[#215732] text-[#36271C]",
    spiritualTitle: "text-[#215732]",
    quoteBox: "bg-[#F3E5C8] border-l-[#8A5A20] text-[#36271C]",
  },
};

function renderInlineText(
  text: string,
  codeClass: string,
  linkClass: string,
): React.ReactNode[] {
  // Handle <br> tags, bold **...**, italic *...*, inline `code`, markdown links [label](url), and Arabic script runs
  const segments = text.split(/(<br\s*\/?>)/gi);
  const out: React.ReactNode[] = [];

  segments.forEach((seg, segIdx) => {
    if (/^<br\s*\/?>$/i.test(seg)) {
      out.push(<br key={`br-${segIdx}`} />);
      return;
    }

    const tokenRegex =
      /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF\s]+[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF])/g;

    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let tokenIdx = 0;

    while ((match = tokenRegex.exec(seg)) !== null) {
      if (match.index > lastIndex) {
        out.push(seg.slice(lastIndex, match.index));
      }

      const token = match[0];
      const key = `${segIdx}-${tokenIdx++}`;

      if (token.startsWith("**") && token.endsWith("**")) {
        const inner = token.slice(2, -2);
        out.push(
          <strong key={key} className="font-bold">
            {renderInlineText(inner, codeClass, linkClass)}
          </strong>,
        );
      } else if (token.startsWith("*") && token.endsWith("*")) {
        const inner = token.slice(1, -1);
        out.push(
          <em key={key} className="italic">
            {renderInlineText(inner, codeClass, linkClass)}
          </em>,
        );
      } else if (token.startsWith("`") && token.endsWith("`")) {
        out.push(
          <code
            key={key}
            className={`px-1.5 py-0.5 rounded text-[0.9em] font-mono ${codeClass}`}
          >
            {token.slice(1, -1)}
          </code>,
        );
      } else if (token.startsWith("[")) {
        const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          const isExternal = href.startsWith("http");
          out.push(
            <a
              key={key}
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noopener noreferrer" : undefined}
              className={`underline decoration-dotted underline-offset-4 font-semibold transition-colors ${linkClass}`}
            >
              {label}
            </a>,
          );
        } else {
          out.push(token);
        }
      } else {
        // Arabic script block
        out.push(
          <span
            key={key}
            dir="rtl"
            lang="ar"
            className="font-amiri text-[1.22em] leading-[2.0] inline-block px-1"
          >
            {token}
          </span>,
        );
      }

      lastIndex = match.index + token.length;
    }

    if (lastIndex < seg.length) {
      out.push(seg.slice(lastIndex));
    }
  });

  return out;
}

function isTableDivider(line: string): boolean {
  return /^\|\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)+\|?$/.test(line.trim());
}

function parseTableCells(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

export function BookMarkdown({ markdown, theme = "light" }: BookMarkdownProps) {
  const palette = THEME_PALETTE[theme];
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];

  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const rawLine = lines[i];
    const line = rawLine.trim();

    if (!line) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line)) {
      blocks.push(<hr key={blockKey++} className={`my-8 border-t ${palette.hr}`} />);
      i++;
      continue;
    }

    // Headings
    const headingMatch = /^(#{1,4})\s+(.+)$/.exec(line);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const text = headingMatch[2];
      if (level === 1) {
        blocks.push(
          <h2
            key={blockKey++}
            className={`text-2xl md:text-3xl font-bold font-hind-siliguri leading-[1.3] mb-4 ${palette.h1}`}
          >
            {renderInlineText(text, palette.code, palette.link)}
          </h2>,
        );
      } else if (level === 2) {
        blocks.push(
          <h3
            key={blockKey++}
            className={`text-xl md:text-2xl font-bold font-hind-siliguri leading-[1.35] mt-9 mb-3.5 pb-2 border-b ${palette.h2}`}
          >
            {renderInlineText(text, palette.code, palette.link)}
          </h3>,
        );
      } else {
        blocks.push(
          <h4
            key={blockKey++}
            className={`text-lg md:text-xl font-bold font-hind-siliguri leading-[1.35] mt-7 mb-2.5 ${palette.h3}`}
          >
            {renderInlineText(text, palette.code, palette.link)}
          </h4>,
        );
      }
      i++;
      continue;
    }

    // Blockquote / Callout
    if (line.startsWith(">")) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }

      const joined = quoteLines.join("\n");
      const isCaution = joined.includes("[!CAUTION]");
      const isScience = joined.includes("সহজ বিজ্ঞান");
      const isSpiritual = joined.includes("আধ্যাত্মিক শক্তি");

      let boxClass = palette.quoteBox;
      let label: string | null = null;
      let labelClass = "";

      if (isCaution) {
        boxClass = palette.cautionBox;
        label = "⚠️ জরুরি ডাক্তারি সতর্কতা";
        labelClass = palette.cautionTitle;
      } else if (isScience) {
        boxClass = palette.scienceBox;
        label = "🧠 সহজ বিজ্ঞান";
        labelClass = palette.scienceTitle;
      } else if (isSpiritual) {
        boxClass = palette.spiritualBox;
        label = "🤲 মনের জোর ও দোয়া";
        labelClass = palette.spiritualTitle;
      }

      const cleanedLines = quoteLines.filter(
        (ql) => ql.trim() !== "[!CAUTION]",
      );

      blocks.push(
        <blockquote
          key={blockKey++}
          className={`my-6 rounded-r-2xl rounded-l-md border-l-4 p-5 md:p-6 space-y-3 ${boxClass}`}
        >
          {label && (
            <div className={`text-xs sm:text-sm leading-[1.55] font-bold font-hind-siliguri ${labelClass}`}>
              {label}
            </div>
          )}
          {cleanedLines.map((ql, idx) =>
            ql.trim() ? (
              <p key={idx} className="leading-[1.85] font-noto-bengali">
                {renderInlineText(ql, palette.code, palette.link)}
              </p>
            ) : null,
          )}
        </blockquote>,
      );
      continue;
    }

    // Markdown table
    if (
      line.startsWith("|") &&
      i + 1 < lines.length &&
      isTableDivider(lines[i + 1])
    ) {
      const headers = parseTableCells(line);
      i += 2; // skip header + divider
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseTableCells(lines[i]));
        i++;
      }

      blocks.push(
        <div
          key={blockKey++}
          className={`my-6 w-full max-w-full min-w-0 overflow-x-auto rounded-xl border ${palette.tableBorder}`}
        >
          <table className="w-full min-w-[460px] text-left border-collapse text-sm md:text-base font-noto-bengali">
            <thead>
              <tr className={palette.tableHead}>
                {headers.map((h, hIdx) => (
                  <th
                    key={hIdx}
                    className="px-4 py-3 font-bold font-hind-siliguri whitespace-nowrap"
                  >
                    {renderInlineText(h, palette.code, palette.link)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr
                  key={rIdx}
                  className={`border-t ${palette.tableBorder} ${
                    rIdx % 2 === 1 ? palette.tableRowAlt : ""
                  }`}
                >
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3.5 align-top leading-[1.75]">
                      {renderInlineText(cell, palette.code, palette.link)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Bullet / Ordered lists (supports indented sub-bullets)
    if (/^([-*]|\d+\.|[০-৯]+\.)\s+/.test(line)) {
      const items: Array<{ text: string; ordered: boolean; marker?: string; indent: boolean }> = [];
      while (i < lines.length) {
        const curRaw = lines[i];
        const curTrim = curRaw.trim();
        const bulletMatch = /^([-*])\s+(.+)$/.exec(curTrim);
        const orderedMatch = /^(\d+|[০-৯]+)\.\s+(.+)$/.exec(curTrim);

        if (bulletMatch) {
          items.push({
            text: bulletMatch[2],
            ordered: false,
            indent: /^\s{2,}/.test(curRaw),
          });
          i++;
        } else if (orderedMatch) {
          items.push({
            text: orderedMatch[2],
            ordered: true,
            marker: orderedMatch[1],
            indent: /^\s{2,}/.test(curRaw),
          });
          i++;
        } else {
          break;
        }
      }

      blocks.push(
        <ul key={blockKey++} className="my-5 space-y-3 font-noto-bengali">
          {items.map((item, idx) => (
            <li
              key={idx}
              className={`flex items-start gap-2.5 leading-[1.85] ${
                item.indent ? "ml-6 text-[0.95em]" : ""
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex-none mt-0.5 font-bold ${palette.h3}`}
              >
                {item.ordered ? `${item.marker}.` : "•"}
              </span>
              <span className="min-w-0">
                {renderInlineText(item.text, palette.code, palette.link)}
              </span>
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Normal paragraph (combine consecutive non-empty plain text lines)
    const paraLines: string[] = [line];
    i++;
    while (i < lines.length) {
      const next = lines[i].trim();
      if (
        !next ||
        /^---+$/.test(next) ||
        /^#{1,4}\s+/.test(next) ||
        next.startsWith(">") ||
        next.startsWith("|") ||
        /^([-*]|\d+\.|[০-৯]+\.)\s+/.test(next)
      ) {
        break;
      }
      paraLines.push(next);
      i++;
    }

    blocks.push(
      <p
        key={blockKey++}
        className={`my-5 leading-[1.9] font-noto-bengali ${palette.text}`}
      >
        {paraLines.map((pLine, pIdx) => (
          <React.Fragment key={pIdx}>
            {pIdx > 0 && " "}
            {renderInlineText(pLine, palette.code, palette.link)}
          </React.Fragment>
        ))}
      </p>,
    );
  }

  return <div className="max-w-[66ch] mx-auto space-y-1">{blocks}</div>;
}
