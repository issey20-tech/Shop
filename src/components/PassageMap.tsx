import styles from "./PassageMap.module.css";

// Hand-plotted coastlines, 89 units per degree from 71.7°E, 10.1°N.
// Coral reefs are schematic, enlarged to stay legible at phone widths.
const island = "M724 30 732 27 740 25 756 25 763 33 778 49 791 65 807 80 813 95 825 102 835 115 840 129 848 137 844 136 843 143 849 142 856 148 862 159 869 167 876 178 878 192 886 203 892 214 901 227 904 244 904 265 908 276 905 283 902 296 894 314 885 326 877 335 865 340 855 347 846 350 828 354 817 357 808 365 800 368 791 372 781 370 771 366 759 362 752 359 742 345 739 336 736 321 733 313 725 296 724 282 726 271 724 259 720 249 721 232 719 223 718 206 714 189 712 174 716 163 720 165 718 173 720 183 722 185 721 167 719 152 726 147 732 138 733 123 732 112 732 104 719 90 724 92 732 95 741 85 748 69 756 59 770 54 758 46 750 45 743 36 735 33 728 33Z";
const peninsula = "M401 -20 406 9 409 18 409 31 413 48 416 59 420 64 425 80 430 90 433 100 438 108 442 109 445 117 449 122 459 137 468 149 473 155 478 158 486 166 505 176 520 180 531 175 538 172 546 168 551 168 562 160 567 155 571 148 573 142 570 138 573 130 573 120 579 117 577 113 581 103 596 94 612 88 629 84 640 80 651 75 664 77 661 73 651 69 649 65 644 59 643 55 645 50 647 43 653 31 658 25 662 18 669 12 671 1 671 -20Z";
const atolls = [
  "M112 263l8-5 7 7 5 21-2 19-8 1-9-11-5-17Z",
  "M103 311l10-3 9 10-3 9-19-1-4-6Z",
  "M106 336l20-8 9 1-4 27-14 21-11-3-6-18Z",
  "M124 380l9-6 4 16-6 16-13-1-4-12Z",
  "M104 388l9-3-3 18 5 17-9 6-9-12Z",
  "M141 380l16-4 13 8-3 9-13 4-5-11Z",
  "M113 435l9 6-6 18-10-2-2-8Z",
  "M141 432l15-12 8 5 4 17-7 16-10-6Z",
  "M146 475l13-4 12 19-5 20-7 12-11-7-6-23Z",
  "M155 535l6-1 6 17-10 13-8-8Z",
  "M110 476l12 5-3 17-7 17 3 26-10 19-15 2-3-21 7-24 6-21Z",
  "M165 571l14 1-4 8-12 6-2 13-9 3-7-21Z",
  "M100 577l9-4 23 13-9 28-21 5-8-18Z",
  "M146 609l16-1 7 12-10 19-13-6-4-11Z",
];
const passage = "M161 526C300 328 473 255 724 282";

export function PassageMap({ dv }: { dv: boolean }) {
  return (
    <div className={styles.chart} dir="ltr">
      <svg viewBox="0 0 1000 630" role="img" lang={dv ? "dv" : "en"}
        aria-label={dv ? "މާލެއިން ކޮޅުނބަށް ދިޔަ ދަތުރު" : "Route from Malé, Maldives, to Colombo, Sri Lanka"}>
        <defs>
          <pattern id="sea-grid" width="89" height="89" x="27" y="9" patternUnits="userSpaceOnUse">
            <path d="M89 0H0V89" stroke="#2d685d" strokeWidth="1.4" opacity=".22" fill="none"/>
            <path d="M4 0H0V4" stroke="#528479" strokeWidth="2" opacity=".4" fill="none"/>
          </pattern>
          <pattern id="land-hatch" width="5" height="5" patternTransform="rotate(32)" patternUnits="userSpaceOnUse">
            <path d="M0 0V5" stroke="#456d62" strokeWidth="1.2" opacity=".48" />
          </pattern>
          <g id="shore">
            <path d={island} />
            <path d={peninsula} />
            <path d="M664 77l13-2 11 8-16-5Z M714 90l8 1 7 6-11-2Z M710 57l8 1 1 3-7 1Z M725 39l8-1 5 6-6 3Z"/>
          </g>
          <g id="stop">
            <circle r="18" stroke="currentColor" strokeWidth="1" fill="none" opacity=".7"/>
            <circle r="9" fill="currentColor" stroke="#f6f3ea" strokeWidth="3"/>
          </g>
        </defs>
        <rect width="100%" height="100%" fill="url(#sea-grid)"/>
        <g strokeLinejoin="round" fill="none">
          <use href="#shore" stroke="#528578" strokeWidth="20" opacity=".06"/>
          <use href="#shore" stroke="#528578" strokeWidth="9" opacity=".14"/>
          <use href="#shore" fill="#c3d4c7" stroke="#578177" strokeWidth="1.6"/>
          <use href="#shore" fill="url(#land-hatch)"/>
          {atolls.map((d) => <path key={d} d={d} stroke="#477264" strokeDasharray="5 2 1 3 6" strokeWidth="2.6" fill="#bad3c8" fillOpacity=".73" />)}
        </g>
        <g transform="translate(141 106)" stroke="#396157" fill="none">
          <circle r="29"/>
          <circle r="24" strokeDasharray="1 4"/>
          <path d="M-36 0H36M0 39V-39M0-39 8 0 0 39-8 0Z"/>
          <path d="M0-39 8 0H0L-8 0 0 39Z" fill="#396157"/>
          <text y="-51" lang="en" stroke="none" fill="#396157" fontSize="18" textAnchor="middle">N</text>
        </g>
        <g className={styles.labels} direction={dv ? "rtl" : "ltr"} textAnchor="middle">
          <text x="553" y="70" className={styles.region}>{dv ? "އިންޑިއާ" : "India"}</text>
          <text x="545" y="444" className={styles.ocean}>{dv ? "އިންޑިޔަން އޯޝަން" : "Indian Ocean"}</text>
          <text x="207" y="542" textAnchor={dv ? "end" : "start"}>{dv ? "މާލެ" : "Malé"}</text>
          <text x="207" y="587" className={styles.region} textAnchor={dv ? "end" : "start"}>{dv ? "ދިވެހިރާއްޖެ" : "Maldives"}</text>
          <text x="794" y="233" className={styles.region}>{dv ? "ސްރީލަންކާ" : "Sri Lanka"}</text>
          <text x="683" y="246" textAnchor={dv ? "start" : "end"}>{dv ? "ކޮޅުނބު" : "Colombo"}</text>
        </g>
        <g color="#c04b2a" fill="none" stroke="currentColor">
          <path d={passage} strokeWidth="2.4" strokeDasharray="5 8"/>
          <path d={passage} pathLength="1" strokeWidth="3.2" className={styles.line}/>
          <use href="#stop" x="161" y="526" stroke="none"/>
          <use href="#stop" x="724" y="282" stroke="none"/>
          <g className={styles.plane} style={{offsetPath: `path("${passage}")`}}>
            <path d="M23 0Q22-3 17-3H6L-6-19H-10L-5-3-15-2-19-8H-22L-20 0-22 8H-19L-15 2-5 3-10 19H-6L6 3H17Q22 3 23 0Z"
              fill="currentColor" stroke="#f6f3ea" strokeWidth="5" paintOrder="stroke"/>
          </g>
        </g>
      </svg>
    </div>
  );
}
