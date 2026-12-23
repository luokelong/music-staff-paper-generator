import React from 'react';
import type {
  BarlineStyle,
  HostTier,
  PaperConfig,
  StaffFormat,
  StaffSize,
  ThemeId,
  ThemeOption,
} from '../types/print';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black staves on pure white paper',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#222222]', 'bg-[#7A7A7A]'],
  },
  {
    id: 'vintage-manuscript',
    name: 'Vintage Manuscript',
    description: 'Warm conservatory ivory with sepia staves',
    isPro: true,
    swatchClasses: ['bg-[#FAF4E6]', 'bg-[#5C4B3B]', 'bg-[#8D765F]'],
  },
  {
    id: 'studio-gray',
    name: 'Studio Practice Gray',
    description: 'Low-glare slate lines built for pencil writing',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#7B8794]', 'bg-[#CBD2D9]'],
  },
  {
    id: 'classic-conservatory',
    name: 'Classic Conservatory',
    description: 'Midnight navy staves with serif title & gold rule',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1B365D]', 'bg-[#A6864B]'],
  },
];

export interface StaffFormatOption {
  id: StaffFormat;
  label: string;
  shortLabel: string;
  countLabel: string;
  countOptions: number[];
  defaultCount: number;
}

export const STAFF_FORMAT_OPTIONS: StaffFormatOption[] = [
  {
    id: 'blank',
    label: 'Blank 5-Line',
    shortLabel: 'Blank',
    countLabel: 'Staves per Page',
    countOptions: [8, 10, 12, 14],
    defaultCount: 12,
  },
  {
    id: 'treble',
    label: 'Treble Clef',
    shortLabel: 'Treble',
    countLabel: 'Staves per Page',
    countOptions: [8, 10, 12, 14],
    defaultCount: 12,
  },
  {
    id: 'bass',
    label: 'Bass Clef',
    shortLabel: 'Bass',
    countLabel: 'Staves per Page',
    countOptions: [8, 10, 12, 14],
    defaultCount: 12,
  },
  {
    id: 'grand',
    label: 'Piano Grand',
    shortLabel: 'Grand Staff',
    countLabel: 'Systems per Page',
    countOptions: [4, 5, 6],
    defaultCount: 5,
  },
  {
    id: 'tab',
    label: 'Guitar Tab',
    shortLabel: 'Guitar Tab',
    countLabel: 'Staves per Page',
    countOptions: [6, 8, 10],
    defaultCount: 8,
  },
];

export const STAFF_SIZE_OPTIONS: {
  id: StaffSize;
  label: string;
  detail: string;
}[] = [
  { id: 'compact', label: 'Compact', detail: 'Dense score' },
  { id: 'standard', label: 'Standard', detail: 'Classic 5.2 pt' },
  { id: 'wide', label: 'Wide', detail: 'Beginner friendly' },
];

export const BARLINE_OPTIONS: {
  id: BarlineStyle;
  label: string;
}[] = [
  { id: 'open', label: 'Open' },
  { id: 'end-bars', label: 'End Bars' },
  { id: 'four-measures', label: '4 Measures' },
];

export function getFormatConfig(format: StaffFormat): StaffFormatOption {
  return (
    STAFF_FORMAT_OPTIONS.find((item) => item.id === format) ??
    STAFF_FORMAT_OPTIONS[0]
  );
}

interface ThemeVectorPalette {
  pageFill: string;
  staffStroke: string;
  barlineStroke: string;
  glyphColor: string;
  titleRuleStroke: string;
  accentRuleStroke: string | null;
  headingFill: string;
  metaFill: string;
  footerFill: string;
  titleFont: string;
  bodyFont: string;
}

const THEME_PALETTES: Record<ThemeId, ThemeVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    staffStroke: '#383838',
    barlineStroke: '#222222',
    glyphColor: '#1E1E1E',
    titleRuleStroke: '#7A7A7A',
    accentRuleStroke: null,
    headingFill: '#141414',
    metaFill: '#4F4F4F',
    footerFill: '#6E6E6E',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'vintage-manuscript': {
    pageFill: '#FAF4E6',
    staffStroke: '#6E5B48',
    barlineStroke: '#524234',
    glyphColor: '#48392C',
    titleRuleStroke: '#9A846D',
    accentRuleStroke: null,
    headingFill: '#3B2E23',
    metaFill: '#6D5B4A',
    footerFill: '#7D6A57',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
  },
  'studio-gray': {
    pageFill: '#FFFFFF',
    staffStroke: '#8792A0',
    barlineStroke: '#64707D',
    glyphColor: '#5B6673',
    titleRuleStroke: '#A7B1BC',
    accentRuleStroke: null,
    headingFill: '#333D47',
    metaFill: '#64707D',
    footerFill: '#7D8792',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
  },
  'classic-conservatory': {
    pageFill: '#FFFFFF',
    staffStroke: '#2B4870',
    barlineStroke: '#1B365D',
    glyphColor: '#1B365D',
    titleRuleStroke: '#A6864B',
    accentRuleStroke: '#A6864B',
    headingFill: '#1B365D',
    metaFill: '#495E7C',
    footerFill: '#5E728E',
    titleFont: '"Times", Georgia, serif',
    bodyFont: '"Times", Georgia, serif',
  },
};

const STANDARD_LINE_GAP: Record<StaffSize, number> = {
  compact: 4.5,
  standard: 5.2,
  wide: 6.8,
};

const TAB_LINE_GAP: Record<StaffSize, number> = {
  compact: 6.0,
  standard: 7.2,
  wide: 8.8,
};

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}...`;
}

function fmt(n: number): string {
  return Number(n.toFixed(2)).toString();
}

/**
 * Pure vector G-clef (Treble Clef) anchored precisely to the 5-line staff coordinates:
 * y0..y4 = top line .. bottom line, where line 4 (y0 + 3 * g) is the G4 line.
 */
function renderTrebleClef(
  cx: number,
  y0: number,
  g: number,
  color: string,
  key: string
) {
  const px = (u: number) => fmt(cx + u * g);
  const py = (v: number) => fmt(y0 + v * g);

  const mainCurve = [
    `M ${px(-0.42)} ${py(4.86)}`,
    `C ${px(-0.34)} ${py(5.38)} ${px(0.38)} ${py(5.34)} ${px(0.35)} ${py(4.56)}`,
    `C ${px(0.32)} ${py(3.38)} ${px(0.06)} ${py(1.78)} ${px(-0.1)} ${py(0.14)}`,
    `C ${px(-0.2)} ${py(-0.84)} ${px(0.14)} ${py(-1.46)} ${px(0.44)} ${py(-1.38)}`,
    `C ${px(0.76)} ${py(-1.3)} ${px(0.82)} ${py(-0.52)} ${px(0.48)} ${py(0.24)}`,
    `C ${px(0.14)} ${py(1.04)} ${px(-0.96)} ${py(1.86)} ${px(-0.94)} ${py(2.96)}`,
    `C ${px(-0.92)} ${py(3.84)} ${px(-0.16)} ${py(4.18)} ${px(0.5)} ${py(3.96)}`,
    `C ${px(1.06)} ${py(3.76)} ${px(1.12)} ${py(2.86)} ${px(0.74)} ${py(2.36)}`,
    `C ${px(0.42)} ${py(1.94)} ${px(-0.22)} ${py(2.06)} ${px(-0.32)} ${py(2.6)}`,
    `C ${px(-0.4)} ${py(3.06)} ${px(-0.04)} ${py(3.38)} ${px(0.28)} ${py(3.18)}`,
  ].join(' ');

  // Calligraphic accent along the descending belly and upper-right loop
  const accentCurve = [
    `M ${px(0.48)} ${py(0.24)}`,
    `C ${px(0.14)} ${py(1.04)} ${px(-0.96)} ${py(1.86)} ${px(-0.94)} ${py(2.96)}`,
    `C ${px(-0.92)} ${py(3.62)} ${px(-0.42)} ${py(4.02)} ${px(0.12)} ${py(4.04)}`,
  ].join(' ');

  const baseStroke = Math.max(0.95, g * 0.21);
  const accentStroke = Math.max(1.35, g * 0.31);

  return (
    <g key={key}>
      <path
        d={mainCurve}
        fill="none"
        stroke={color}
        strokeWidth={baseStroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={accentCurve}
        fill="none"
        stroke={color}
        strokeWidth={accentStroke}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={cx - 0.42 * g}
        cy={y0 + 4.86 * g}
        r={Math.max(1.15, g * 0.25)}
        fill={color}
      />
    </g>
  );
}

/**
 * Pure vector F-clef (Bass Clef) anchored precisely to the 5-line staff:
 * Starting dot sits on the F3 line (y0 + 1 * g), with two dots straddling it at 0.5g and 1.5g.
 */
function renderBassClef(
  cx: number,
  y0: number,
  g: number,
  color: string,
  key: string
) {
  const px = (u: number) => fmt(cx + u * g);
  const py = (v: number) => fmt(y0 + v * g);

  const hookCurve = [
    `M ${px(-0.56)} ${py(1.02)}`,
    `C ${px(-0.7)} ${py(0.44)} ${px(-0.34)} ${py(-0.02)} ${px(0.18)} ${py(0.02)}`,
    `C ${px(0.84)} ${py(0.08)} ${px(1.04)} ${py(0.8)} ${px(0.94)} ${py(1.56)}`,
    `C ${px(0.82)} ${py(2.42)} ${px(0.16)} ${py(3.24)} ${px(-0.76)} ${py(3.66)}`,
  ].join(' ');

  const heavyArch = [
    `M ${px(0.18)} ${py(0.02)}`,
    `C ${px(0.84)} ${py(0.08)} ${px(1.04)} ${py(0.8)} ${px(0.94)} ${py(1.56)}`,
    `C ${px(0.88)} ${py(1.98)} ${px(0.62)} ${py(2.45)} ${px(0.24)} ${py(2.86)}`,
  ].join(' ');

  return (
    <g key={key}>
      <path
        d={hookCurve}
        fill="none"
        stroke={color}
        strokeWidth={Math.max(1.0, g * 0.22)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={heavyArch}
        fill="none"
        stroke={color}
        strokeWidth={Math.max(1.55, g * 0.36)}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx={cx - 0.56 * g}
        cy={y0 + 1.02 * g}
        r={Math.max(1.45, g * 0.34)}
        fill={color}
      />
      <circle
        cx={cx + 1.48 * g}
        cy={y0 + 0.5 * g}
        r={Math.max(0.95, g * 0.21)}
        fill={color}
      />
      <circle
        cx={cx + 1.48 * g}
        cy={y0 + 1.5 * g}
        r={Math.max(0.95, g * 0.21)}
        fill={color}
      />
    </g>
  );
}

/**
 * Pure vector curly brace for Piano Grand Staff, spanning topY to bottomY inside [xLeft, xRight].
 */
function renderGrandBrace(
  xRight: number,
  topY: number,
  bottomY: number,
  color: string,
  key: string
) {
  const h = bottomY - topY;
  const midY = topY + h / 2;
  const w = 8.2;

  const d = [
    `M ${fmt(xRight)} ${fmt(topY)}`,
    `C ${fmt(xRight - w * 0.92)} ${fmt(topY + h * 0.06)} ${fmt(xRight - w * 0.14)} ${fmt(topY + h * 0.36)} ${fmt(xRight - w)} ${fmt(midY)}`,
    `C ${fmt(xRight - w * 0.14)} ${fmt(topY + h * 0.64)} ${fmt(xRight - w * 0.92)} ${fmt(bottomY - h * 0.06)} ${fmt(xRight)} ${fmt(bottomY)}`,
    `C ${fmt(xRight - w * 0.68)} ${fmt(bottomY - h * 0.08)} ${fmt(xRight + w * 0.06)} ${fmt(topY + h * 0.65)} ${fmt(xRight - w * 0.62)} ${fmt(midY)}`,
    `C ${fmt(xRight + w * 0.06)} ${fmt(topY + h * 0.35)} ${fmt(xRight - w * 0.68)} ${fmt(topY + h * 0.08)} ${fmt(xRight)} ${fmt(topY)}`,
    'Z',
  ].join(' ');

  return <path key={key} d={d} fill={color} />;
}

/**
 * Pure vector TAB lettering stacked cleanly across a 6-line guitar tablature staff.
 */
function renderTabLetters(
  cx: number,
  y0: number,
  tabGap: number,
  color: string,
  pageFill: string,
  key: string
) {
  const staffHeight = tabGap * 5;
  const fontSize = Math.max(8.5, tabGap * 1.48);
  const maskWidth = Math.max(11.5, fontSize * 1.15);

  return (
    <g key={key}>
      <rect
        x={cx - maskWidth / 2}
        y={y0 + 0.6}
        width={maskWidth}
        height={staffHeight - 1.2}
        fill={pageFill}
      />
      <text
        x={cx}
        y={y0 + staffHeight * 0.25}
        fill={color}
        fontFamily='"Helvetica", Arial, sans-serif'
        fontSize={fontSize}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
      >
        T
      </text>
      <text
        x={cx}
        y={y0 + staffHeight * 0.52}
        fill={color}
        fontFamily='"Helvetica", Arial, sans-serif'
        fontSize={fontSize}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
      >
        A
      </text>
      <text
        x={cx}
        y={y0 + staffHeight * 0.79}
        fill={color}
        fontFamily='"Helvetica", Arial, sans-serif'
        fontSize={fontSize}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
      >
        B
      </text>
    </g>
  );
}

export interface MusicStaffCanvasProps {
  staffFormat: StaffFormat;
  stavesPerPage: number;
  staffSize: StaffSize;
  barlineStyle: BarlineStyle;
  showHeader: boolean;
  pieceTitle: string;
  composer: string;
  tempoOrDate: string;
  pageCount: number;
  showPageNumbers: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function MusicStaffCanvas({
  staffFormat,
  stavesPerPage,
  staffSize,
  barlineStyle,
  showHeader,
  pieceTitle,
  composer,
  tempoOrDate,
  pageCount,
  showPageNumbers,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: MusicStaffCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerW = widthPt - marginPt * 2;
  const centerX = widthPt / 2;

  const isGrand = staffFormat === 'grand';
  const isTab = staffFormat === 'tab';
  const hasTreble = staffFormat === 'treble' || isGrand;
  const lineCount = isTab ? 6 : 5;

  const braceReserve = isGrand ? 11 : 0;
  const staffLeftX = innerX + braceReserve;
  const staffRightX = innerX + innerW;

  const trimmedTitle = clampText(pieceTitle, 64);
  const trimmedComposer = clampText(composer, 42);
  const trimmedTempoOrDate = clampText(tempoOrDate, 36);
  const hasTypedHeader =
    trimmedTitle.length > 0 ||
    trimmedComposer.length > 0 ||
    trimmedTempoOrDate.length > 0;

  const footerY = heightPt - marginPt - 2;
  const hasFooterRow = showFreeWatermark || showPageNumbers;
  const bottomZoneLimit = hasFooterRow
    ? footerY - 17
    : heightPt - marginPt - 4;

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const baseLineGap = isTab
    ? TAB_LINE_GAP[staffSize]
    : STANDARD_LINE_GAP[staffSize];

  const renderSingleStaffLines = (
    topY: number,
    gap: number,
    count: number,
    keyPrefix: string
  ) => {
    const strokeW = isTab ? 0.65 : 0.6;
    return Array.from({ length: count }, (_, idx) => {
      const y = topY + idx * gap;
      return (
        <line
          key={`${keyPrefix}-l-${idx}`}
          x1={staffLeftX}
          y1={y}
          x2={staffRightX}
          y2={y}
          stroke={palette.staffStroke}
          strokeWidth={strokeW}
        />
      );
    });
  };

  return (
    <>
      {pages.map((pageNumber, pageIndex) => {
        const isFirstPage = pageNumber === 1;
        const isLastPage = pageNumber === pageCount;

        // Calculate top clearance cleanly per page so clefs never cross 36pt safe margin
        let headerClearanceY = marginPt + 6;
        if (isFirstPage && showHeader) {
          if (hasTypedHeader) {
            const hasSubLine =
              trimmedComposer.length > 0 || trimmedTempoOrDate.length > 0;
            headerClearanceY = marginPt + (hasSubLine ? 62 : 48);
          } else {
            // Matches the clean centered handwriting title line in the reference sheet
            headerClearanceY = marginPt + 46;
          }
        } else if (!isFirstPage && showHeader && trimmedTitle.length > 0) {
          headerClearanceY = marginPt + 28;
        }

        // Compute effective lineGap & system dimensions with automatic safe-fit clamping
        let lineGap = baseLineGap;
        let grandInnerGap = isGrand ? Math.max(22, lineGap * 4.8) : 0;
        const singleHeight = () => (lineCount - 1) * lineGap;
        const systemHeight = () =>
          isGrand ? singleHeight() * 2 + grandInnerGap : singleHeight();

        const clefTopPad = hasTreble ? lineGap * 1.45 : 2;
        const clefBottomPad = staffFormat === 'treble' ? lineGap * 1.25 : 2;
        const topY = Math.max(headerClearanceY, marginPt + clefTopPad);
        const maxBottomY = bottomZoneLimit - clefBottomPad;
        const availableHeight = Math.max(80, maxBottomY - topY);

        const minInterSystemGap = isGrand ? 22 : isTab ? 18 : 14;
        const requiredHeight =
          stavesPerPage * systemHeight() +
          Math.max(0, stavesPerPage - 1) * minInterSystemGap;

        if (requiredHeight > availableHeight) {
          const shrinkRatio = availableHeight / requiredHeight;
          lineGap = Math.max(3.6, lineGap * shrinkRatio);
          if (isGrand) {
            grandInnerGap = Math.max(15, grandInnerGap * shrinkRatio);
          }
        }

        const finalSingleH = singleHeight();
        const finalSystemH = systemHeight();
        const finalTopY = Math.max(
          headerClearanceY,
          marginPt + (hasTreble ? lineGap * 1.45 : 2)
        );
        const finalBottomY =
          bottomZoneLimit - (staffFormat === 'treble' ? lineGap * 1.25 : 2);
        const usableSpan = Math.max(finalSystemH, finalBottomY - finalTopY);
        const systemStep =
          stavesPerPage > 1
            ? (usableSpan - finalSystemH) / (stavesPerPage - 1)
            : 0;

        const clefWidthReserve =
          staffFormat === 'blank'
            ? 0
            : isTab
              ? 24
              : Math.max(20, lineGap * 4.2);

        const writableStartX = staffLeftX + clefWidthReserve;
        const writableWidth = Math.max(40, staffRightX - writableStartX);

        return (
          <div
            key={`${paper.id}-${pageNumber}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${trimmedTitle || 'Music Staff Paper'} - Page ${pageNumber} of ${pageCount}`}
            >
              {/* Full-bleed flat paper background */}
              <rect
                x={0}
                y={0}
                width={widthPt}
                height={heightPt}
                fill={palette.pageFill}
              />

              {/* Page 1 Header Area (Blank centered rule by default, or typed title/composer/date) */}
              {isFirstPage && showHeader ? (
                hasTypedHeader ? (
                  <g>
                    {trimmedTitle ? (
                      <text
                        x={centerX}
                        y={marginPt + 20}
                        fill={palette.headingFill}
                        fontFamily={palette.titleFont}
                        fontSize={17.5}
                        fontWeight={700}
                        textAnchor="middle"
                        dominantBaseline="alphabetic"
                      >
                        {trimmedTitle}
                      </text>
                    ) : (
                      <line
                        x1={centerX - innerW * 0.24}
                        y1={marginPt + 20}
                        x2={centerX + innerW * 0.24}
                        y2={marginPt + 20}
                        stroke={palette.titleRuleStroke}
                        strokeWidth={0.65}
                      />
                    )}

                    {palette.accentRuleStroke && trimmedTitle ? (
                      <line
                        x1={centerX - 64}
                        y1={marginPt + 27}
                        x2={centerX + 64}
                        y2={marginPt + 27}
                        stroke={palette.accentRuleStroke}
                        strokeWidth={0.75}
                      />
                    ) : null}

                    {trimmedTempoOrDate ? (
                      <text
                        x={staffLeftX}
                        y={marginPt + 42}
                        fill={palette.metaFill}
                        fontFamily={palette.bodyFont}
                        fontSize={9.5}
                        fontWeight={400}
                        textAnchor="start"
                        dominantBaseline="alphabetic"
                      >
                        {trimmedTempoOrDate}
                      </text>
                    ) : null}

                    {trimmedComposer ? (
                      <text
                        x={staffRightX}
                        y={marginPt + 42}
                        fill={palette.metaFill}
                        fontFamily={palette.bodyFont}
                        fontSize={9.5}
                        fontWeight={400}
                        textAnchor="end"
                        dominantBaseline="alphabetic"
                      >
                        {trimmedComposer}
                      </text>
                    ) : null}
                  </g>
                ) : (
                  <line
                    x1={centerX - innerW * 0.25}
                    y1={marginPt + 20}
                    x2={centerX + innerW * 0.25}
                    y2={marginPt + 20}
                    stroke={palette.titleRuleStroke}
                    strokeWidth={0.65}
                  />
                )
              ) : null}

              {/* Continuation Page Running Header */}
              {!isFirstPage && showHeader && trimmedTitle ? (
                <text
                  x={staffLeftX}
                  y={marginPt + 11}
                  fill={palette.metaFill}
                  fontFamily={palette.titleFont}
                  fontSize={8.5}
                  fontWeight={400}
                  textAnchor="start"
                  dominantBaseline="alphabetic"
                >
                  {trimmedTitle}
                </text>
              ) : null}

              {/* Musical Staves / Systems */}
              {Array.from({ length: stavesPerPage }, (_, sysIdx) => {
                const sysTopY = finalTopY + sysIdx * systemStep;
                const sysBottomY = sysTopY + finalSystemH;
                const isFinalSystem =
                  isLastPage && sysIdx === stavesPerPage - 1;

                const showLeftBar = isGrand || barlineStyle !== 'open';
                const showRightBar = barlineStyle !== 'open';
                const showMeasureBars = barlineStyle === 'four-measures';

                const trebleTopY = sysTopY;
                const bassTopY = isGrand
                  ? sysTopY + finalSingleH + grandInnerGap
                  : sysTopY;

                return (
                  <g key={`sys-${pageNumber}-${sysIdx}`}>
                    {/* Staff Lines */}
                    {isGrand ? (
                      <>
                        {renderSingleStaffLines(
                          trebleTopY,
                          lineGap,
                          5,
                          `p${pageNumber}-s${sysIdx}-tr`
                        )}
                        {renderSingleStaffLines(
                          bassTopY,
                          lineGap,
                          5,
                          `p${pageNumber}-s${sysIdx}-bs`
                        )}
                      </>
                    ) : (
                      renderSingleStaffLines(
                        sysTopY,
                        lineGap,
                        lineCount,
                        `p${pageNumber}-s${sysIdx}`
                      )
                    )}

                    {/* Left Brace & Connecting Barline for Grand Staff */}
                    {isGrand
                      ? renderGrandBrace(
                          staffLeftX - 2.2,
                          sysTopY,
                          sysBottomY,
                          palette.glyphColor,
                          `p${pageNumber}-s${sysIdx}-brace`
                        )
                      : null}

                    {/* Start Barline */}
                    {showLeftBar ? (
                      <line
                        x1={staffLeftX}
                        y1={sysTopY}
                        x2={staffLeftX}
                        y2={sysBottomY}
                        stroke={palette.barlineStroke}
                        strokeWidth={isGrand ? 0.95 : 0.8}
                      />
                    ) : null}

                    {/* Clefs / TAB Symbol */}
                    {staffFormat === 'treble'
                      ? renderTrebleClef(
                          staffLeftX + Math.max(10.5, lineGap * 2.0),
                          sysTopY,
                          lineGap,
                          palette.glyphColor,
                          `p${pageNumber}-s${sysIdx}-clef`
                        )
                      : null}

                    {staffFormat === 'bass'
                      ? renderBassClef(
                          staffLeftX + Math.max(9.5, lineGap * 1.85),
                          sysTopY,
                          lineGap,
                          palette.glyphColor,
                          `p${pageNumber}-s${sysIdx}-clef`
                        )
                      : null}

                    {isGrand ? (
                      <>
                        {renderTrebleClef(
                          staffLeftX + Math.max(10.5, lineGap * 2.0),
                          trebleTopY,
                          lineGap,
                          palette.glyphColor,
                          `p${pageNumber}-s${sysIdx}-tr-clef`
                        )}
                        {renderBassClef(
                          staffLeftX + Math.max(9.5, lineGap * 1.85),
                          bassTopY,
                          lineGap,
                          palette.glyphColor,
                          `p${pageNumber}-s${sysIdx}-bs-clef`
                        )}
                      </>
                    ) : null}

                    {isTab
                      ? renderTabLetters(
                          staffLeftX + 12,
                          sysTopY,
                          lineGap,
                          palette.glyphColor,
                          palette.pageFill,
                          `p${pageNumber}-s${sysIdx}-tab`
                        )
                      : null}

                    {/* Interior Measure Barlines (4 Equal Measures) */}
                    {showMeasureBars
                      ? [1, 2, 3].map((division) => {
                          const barX =
                            writableStartX + (writableWidth * division) / 4;
                          return (
                            <line
                              key={`p${pageNumber}-s${sysIdx}-bar-${division}`}
                              x1={barX}
                              y1={sysTopY}
                              x2={barX}
                              y2={sysBottomY}
                              stroke={palette.barlineStroke}
                              strokeWidth={0.7}
                            />
                          );
                        })
                      : null}

                    {/* Closing Barline (Classic Thin-Thick Final Double Barline on Last System) */}
                    {showRightBar ? (
                      isFinalSystem ? (
                        <g>
                          <line
                            x1={staffRightX - 3.8}
                            y1={sysTopY}
                            x2={staffRightX - 3.8}
                            y2={sysBottomY}
                            stroke={palette.barlineStroke}
                            strokeWidth={0.7}
                          />
                          <line
                            x1={staffRightX - 1.1}
                            y1={sysTopY}
                            x2={staffRightX - 1.1}
                            y2={sysBottomY}
                            stroke={palette.barlineStroke}
                            strokeWidth={2.2}
                          />
                        </g>
                      ) : (
                        <line
                          x1={staffRightX}
                          y1={sysTopY}
                          x2={staffRightX}
                          y2={sysBottomY}
                          stroke={palette.barlineStroke}
                          strokeWidth={0.8}
                        />
                      )
                    ) : null}
                  </g>
                );
              })}

              {/* Conditional Free-Tier Centered Footer Watermark (Never on Pro themes or Pro tier) */}
              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#9A9A9A"
                  fontFamily={palette.bodyFont}
                  fontSize={7.8}
                  fontWeight={400}
                  letterSpacing={0.35}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              {/* Optional Right-Aligned Page Number (Non-colliding with centered watermark) */}
              {showPageNumbers ? (
                <text
                  x={staffRightX}
                  y={footerY}
                  fill={palette.footerFill}
                  fontFamily={palette.bodyFont}
                  fontSize={8.2}
                  fontWeight={400}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  {pageCount > 1
                    ? `Page ${pageNumber} of ${pageCount}`
                    : `Page ${pageNumber}`}
                </text>
              ) : null}
            </svg>
          </div>
        );
      })}
    </>
  );
}
