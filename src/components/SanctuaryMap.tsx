import styles from "./SanctuaryMap.module.css";

// A sketch of the ascent, not a geographic trace. The summit is a sight
// from the trail rather than a stop on the way to camp.
const ascent = "M63 567Q110 527 190 525C217 525 214 518 183 510S139 495 171 484Q219 470 239 469C269 467 299 472 305 464S273 449 305 439Q326 431 394 417C445 401 489 398 532 393S600 388 564 379S505 368 529 361C576 349 656 356 678 346S641 329 679 320Q708 313 805 308";

export function SanctuaryMap({ dv }: { dv: boolean }) {
  return (
    <div className={styles.chart} dir="ltr">
      <svg role="img" lang={dv ? "dv" : "en"} viewBox="0 0 1000 630"
        aria-label={dv ? "މަޗަޕުޗަރޭ ފެންނަ މަގުން މިރަރ ލޭކާއި އަންނަޕޫރުނާ ބޭސް ކޭމްޕަށް" : "Illustrated ascent past a view of Machapuchare to Mirror Lake (Tolyong), 3,980 m, and Annapurna Base Camp, 4,130 m. Not to scale."}>
        <defs>
          <pattern id="altitude-grid" width="86" height="86" patternUnits="userSpaceOnUse" x="27" y="17">
            <path d="M86 0H0V86" stroke="#547c72" opacity=".18" fill="none" strokeWidth="1.6"/>
            <path d="M0 5V0H5" stroke="#547c72" opacity=".38" fill="none" strokeWidth="2"/>
          </pattern>
          <pattern id="rock" width="5" height="5" patternTransform="rotate(-29)" patternUnits="userSpaceOnUse">
            <path d="M0 0V5" stroke="#2f584f" strokeWidth="1.6" opacity=".68"/>
          </pattern>
          <pattern id="moraine" width="6" height="6" patternTransform="rotate(51)" patternUnits="userSpaceOnUse">
            <path d="M0 0V6" stroke="#43695c" strokeWidth="1.3" opacity=".53"/>
          </pattern>
          <g id="waypoint" stroke="#bf512e">
            <circle r="18" fill="none" strokeWidth="1.4"/>
            <circle r="9" fill="#bf512e" stroke="#f6f3ea" strokeWidth="3"/>
          </g>
          <g id="fir" stroke="#48675d" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M0 0V-41m-3 13 3-8 4 9m-10 7 6-11 7 13M-8-12l8-13 9 13M-11-5l11-13L10-6m-17 0 7-6 6 6"/>
          </g>
          <g id="wood">
            <use href="#fir" transform="translate(0 0) scale(.68)"/>
            <use href="#fir" transform="translate(17 3) scale(1.05)"/>
            <use href="#fir" transform="translate(39 -3) scale(.8)"/>
          </g>
          <path id="shadows" d="M209 99l11 25 12 11 11 27 32 29-11 2 39 57-37-30-25-10-17-36 3 32-11-19-7-51-9 13Z
            M254 110l14 36 27 30-9 1 31 31 21 8 32 40-45-30-37-16-42-65Z
            M86 192l40 42-11-4 5 23-20-18-30 5Z
            M730 89l12 36 21 14 22 47 39 29-19-1 9 20-25-15-42-45-1 29-13-22 2-17-12-22Z
            M842 59l12 28 36 30 16 48-21-20-15-4 6 22-20-20-11-33-12 6Z
            M604 155l20 26 39 21 10 22 29 24-54-15-24-20-16 6-17-14Z"/>
        </defs>
        <rect width="100%" height="100%" fill="url(#altitude-grid)"/>
        <g fill="none" stroke="#bf7441">
          <circle cx="456" cy="160" r="62" opacity=".4"/>
          <circle cx="456" cy="160" r="53" strokeDasharray="1 5" strokeWidth="5"/>
          <circle cx="456" cy="160" r="44" fill="#d79555" opacity=".86"/>
        </g>
        {/* Snow ridges and engraved shadow faces */}
        <g strokeLinejoin="round" strokeLinecap="round">
          <path fill="#dce4da" stroke="#9fbaac" d="M0 204 39 187 73 208 151 153 256 209 332 158 364 186 385 172 444 221 473 208 487 216 535 166 568 184 655 131 709 210 811 162 964 105 1000 135V335H0Z"/>
          <path fill="#fcfaf2" stroke="#557c71" strokeWidth="2" d="M-2 242 40 218 48 221 86 192 111 199 146 167 159 166 195 123 209 99 235 136 254 110 272 145 294 163 320 207 338 216 347 215 382 249 414 261 453 241 481 246 535 192 565 195 604 155 627 162 648 145 663 153 708 113 718 114 730 89 761 119 779 110 802 83 813 85 842 59 872 88 890 95 920 142 942 130 954 137 1004 106V355H-2Z"/>
          <use href="#shadows" fill="#bbd0c5"/>
          <use href="#shadows" fill="url(#rock)"/>
          <path fill="none" stroke="#6b8e81" strokeWidth="1.7" d="M204 115l-23 51-21 14-29 53m69-87-23 42 1 14-22 30m59-71-16 38 1 20-7 16m46-48 16 42 24 21m-26-128 6 26 12 10 22 32m432-81-25 47-17 6-9 22-24 14m70-58-4 25-17 27m134-108-19 36-35 26m51-42-22 44-8 5-9 30m77-82 15 34 17 11m-326 28-14 35-25 11-21 31"/>
          <path fill="#bfd1c6" d="M0 246l60 12 43-12 27 27 26-21 46-41 42 52 44-22 30 29 29-9 43 24 94-37 17 12 48-22 35 9 53-24 66 18 47-47 41 23 52-48 50 32 107-47v223H0Z"/>
          <path fill="url(#moraine)" d="M0 284l63 19 69-31 35 12 35-73-7 55 31 38 63-63-42 67 41-20 42 16 59-19 43 8 51-45-18 49 93-39 30 7 49-42-17 43 90-7 41-64-9 41 103-65-24 56 42-13 40 5 107-65v206H0Z"/>
          <path d="M0 290 69 307 162 281 236 324 290 317 380 343 436 299 514 284 583 290 621 273 698 291 750 252 821 247 907 189 1000 217V390H0Z" fill="#79998e"/>
          <path d="M0 359 69 342 114 353 183 334 246 358 282 356 315 368 383 339 424 326 456 303 482 308 556 300 651 266 719 275 781 259 839 268 896 248 1000 238V465H0Z" fill="#e2e8df" stroke="#618577" strokeWidth="2"/>
          <path d="M0 436Q64 414 128 433L245 401 305 407 431 357 512 354 564 334 642 324 677 310 781 308 912 276 1000 289V465H0Z" fill="#f6f3ea"/>
          <path d="M0 448 71 433 114 449 163 433 219 426 309 409M307 394 387 368 434 364M433 344 527 324 587 317M906 301 970 284 1000 290" stroke="#91ab9b" fill="none" strokeWidth="1.5"/>
        </g>
        <use href="#wood" x="51" y="425"/>
        <use href="#wood" transform="translate(100 438) scale(.65)"/>
        <use href="#wood" transform="translate(201 408) scale(.7)"/>
        <use href="#wood" transform="translate(640 565) scale(.65)"/>
        <path d="M406 417q24-14 65-11l-9 5 54 5-26 7-35 1-11 4-39-2Z" fill="#78a9a5"/>
        <path d="M420 416h36m-14 5h30" stroke="#f6f3ea" strokeWidth="2"/>
        {/* Tent and pennant */}
        <g transform="translate(854 295)" stroke="#426659" strokeWidth="2" strokeLinejoin="round">
          <path d="M0 0H74L48-36H20Z" fill="#f6f3ea"/>
          <path d="M20-36 43 0H74L48-36Z" fill="url(#rock)"/>
          <path d="M10 0 20-20 30 0Z" fill="#426659"/>
          <path d="M48-36v-30l24 7-24 8" fill="#bf512e"/>
        </g>
        <g fill="none" strokeLinecap="round">
          <path d={ascent} stroke="#f6f3ea" strokeWidth="9"/>
          <path d={ascent} stroke="#ae502e" strokeWidth="3.4" strokeDasharray="1 10"/>
          <path d={ascent} stroke="#bf512e" strokeWidth="3.7" className={styles.trail} pathLength="1"/>
        </g>
        <use href="#waypoint" x="394" y="417"/>
        <use href="#waypoint" x="805" y="308"/>
        <g className={styles.labels} textAnchor="middle" direction={dv ? "rtl" : "ltr"}>
          <text x="226" y="63">{dv ? "މަޗަޕުޗަރޭ" : "Machapuchare"}</text>
          <text x="416" y="490">{dv ? "މިރަރ ލޭކް" : "Mirror Lake"}</text>
          <text x="416" y="541" className={styles.subtitle}>{dv ? "ޓޮލްޔޮންގް" : "Tolyong"}</text>
          <text x="416" y="592" className={styles.height} direction="ltr" lang="en">3,980 m</text>
          <text x="805" y="385">{dv ? "އަންނަޕޫރުނާ" : "Annapurna"}</text>
          <text x="805" y="436">{dv ? "ބޭސް ކޭމްޕް" : "Base Camp"}</text>
          <text x="805" y="492" className={styles.height} direction="ltr" lang="en">4,130 m</text>
        </g>
      </svg>
    </div>
  );
}
