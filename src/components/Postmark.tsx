export function Postmark({ mountain }: { mountain: boolean }) {
  const id = mountain ? "summit" : "ocean";
  return <svg className="postmark" viewBox="0 0 146 146" aria-hidden="true" lang="en" fill="none" stroke="currentColor">
    <defs>
      <path id={id + "-top"} d="M21 73a52 52 0 0 1 104 0" />
      <path id={id + "-bottom"} d="M13 73a60 60 0 0 0 120 0" />
    </defs>
    <circle cx="73" cy="73" r="69" strokeWidth="1.5"/><circle cx="73" cy="73" r="65" strokeWidth=".65"/>
    <circle cx="73" cy="73" r="46"/>
    <g fill="currentColor" stroke="none" textAnchor="middle">
      <text><textPath href={"#" + id + "-top"} startOffset="50%">{mountain ? "ANNAPURNA" : "INDIAN OCEAN"}</textPath></text>
      <text><textPath href={"#" + id + "-bottom"} startOffset="50%">{mountain ? "NEPAL · 4,130 M" : "MALÉ · COLOMBO"}</textPath></text>
      <circle cx="17" cy="73" r="2"/><circle cx="129" cy="73" r="2"/>
    </g>
    {mountain ? <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <circle cx="53" cy="57" r="8"/>
      <path d="M40 88 56 66 62 72 78 43 94 72 99 68 108 86M52 88 62 72M69 60 75 63 78 57 84 64 86 58M83 87 94 72M44 93H102M55 99H90"/>
      <path d="M78 43 76 68 70 70 73 74 65 87H53Z" fill="currentColor"/>
      <path d="M94 73 93 79 90 81 91 87H83Z" fill="currentColor"/>
    </g> : <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7">
      <circle cx="88" cy="68" r="10"/>
      <path d="M43 88q19-11 38-2l18 .6m-53 6q9-2 16 0t16 0 18 0m-39 6q5-1 10 0t14 0 9-1M61 81q9-12 6-26 6 13-2 25M51 78l-5-13m3 3-3-3-1 4M100 83l6-12m-4 2 4-2 1 4"/>
      <path d="M67 55q-13-14-25 4 12-7 25-4-16-2-14 16 5-12 14-16-1-18-16-17 10 5 16 17 0-16 18-15-13 4-18 15 14-11 26 1-16-4-26-1 12-1 10 12-2-8-10-12Z" fill="currentColor" strokeWidth="1"/>
      <path d="M90 47q4-2 7 1 1-4 6-5m-3 15q3-2 5 0 0-3 4-4"/>
    </g>}
  </svg>;
}
