/** Eddy's face, as Flowt draws it. */
const ANTENNA =
  "M230 169 Q216 118 179 95 C163 91 139 107 134 95 C129 84 148 77 158 76 C143 65 114 82 110 68 C107 57 126 51 141 54 C126 40 103 54 99 40 C96 28 115 23 136 31 C125 12 135 6 145 12 Q157 18 166 45 C162 20 173 15 182 26 Q191 37 191 65 C188 39 201 37 207 51 Q213 63 212 86 C215 64 226 62 231 77 Q234 86 233 109 C241 94 250 98 249 115 L246 134 L253 163 Z";
const RUFF =
  "M256 134 C270 121 292 124 299 139 C321 129 344 142 344 161 C367 157 383 176 377 195 C398 201 406 222 394 237 C418 255 400 284 379 280 C382 304 354 319 337 306 C329 328 304 333 289 319 C277 344 235 344 223 319 C208 333 183 328 175 306 C158 319 130 304 133 280 C112 284 94 255 118 237 C106 222 114 201 135 195 C129 176 145 157 168 161 C168 142 191 129 213 139 C220 124 242 121 256 134 Z";

export function EddyFace({ thinking, className = "" }: { thinking?: boolean; className?: string }) {
  const antenna = <path className="eddy-antenna" d={ANTENNA} />;
  const eye = (
    <g className="eddy-blink">
      <ellipse cx="201" cy="211" rx="24" ry="32" transform="rotate(10 201 211)" />
      <ellipse cx="209" cy="198" rx="8" ry="10" fill="#fff" />
    </g>
  );
  const mirror = "translate(512 0) scale(-1 1)";
  return (
    <svg aria-hidden viewBox="88 0 336 346" className={`eddy shrink-0 ${thinking ? "eddy--thinking" : ""} ${className}`}>
      {antenna}
      <g transform={mirror}>{antenna}</g>
      <path fill="#d9a8fd" d={RUFF} />
      <g className="eddy-look" fill="#201525">
        {eye}
        <g transform={mirror}>{eye}</g>
        <path d="M237 235 C234 224 245 230 256 230 C267 230 278 224 275 235 C270 253 242 253 237 235Z" />
      </g>
    </svg>
  );
}
