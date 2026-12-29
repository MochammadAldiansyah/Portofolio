import { useId } from 'react';
import type { TechLayer } from '../../types/portfolio';

function BrowserDrawing({ hatch }: { hatch: string }) {
  return (
    <g>
      <path d="M94 87 L343 58 374 78 126 110 Z" fill="var(--ochre)" />
      <path d="M126 110 L374 78 372 220 124 253 Z" fill={`url(#${hatch})`} />
      <path d="M94 87 L343 58 342 199 94 230 Z" fill="var(--cream)" />
      <path d="M94 87 L343 58 343 84 94 114 Z" fill="var(--ochre)" />
      <path d="M94 114 L343 84 M106 222 L331 194" fill="none" />
      {[0, 1, 2].map(i => <circle key={i} cx={108 + i * 12} cy={99 - i * 1.4} r="3" fill="var(--ink)" />)}
      <path d="M112 129 L204 118 204 178 112 190 Z" fill={`url(#${hatch})`} />
      <path d="M218 116 L323 104 M218 129 L309 118 M218 142 L319 130 M218 156 L279 149" fill="none" />
      <path d="M113 200 L179 192 179 205 113 213 Z" fill="var(--ochre)" />
      <path d="M288 172 L305 184 307 171 320 167 288 155 Z" fill="var(--cream)" strokeWidth="3" />
      <path d="M128 254 L372 222 M98 82 L341 53" fill="none" strokeWidth="1" />
    </g>
  );
}

function ServerDrawing({ hatch }: { hatch: string }) {
  return (
    <g>
      {[2, 1, 0].map(i => (
        <g key={i} transform={`translate(0 ${i * 42})`}>
          <path d="M107 86 L289 59 359 86 176 115 Z" fill="var(--ochre)" />
          <path d="M107 86 L176 115 176 151 107 121 Z" fill={`url(#${hatch})`} />
          <path d="M176 115 L359 86 359 122 176 151 Z" fill="var(--cream)" />
          <path d="M190 125 L271 112 M190 133 L271 120 M190 141 L271 128" fill="none" strokeWidth="1.8" />
          <path d="M287 112 L322 106 322 118 287 124 Z" fill="var(--ochre)" />
          <circle cx="340" cy="108" r="4" fill="var(--red)" />
          <path d="M112 91 L172 116 M181 148 L355 120" fill="none" strokeWidth="1" />
        </g>
      ))}
      <path d="M106 126 C77 141 79 193 109 201 L127 208" fill="none" strokeWidth="4" />
      <path d="M104 128 C84 146 87 186 108 195" fill="none" strokeWidth="1" />
    </g>
  );
}

function DatabaseDrawing({ hatch }: { hatch: string }) {
  return (
    <g>
      <path d="M126 91 L126 211 C126 244 313 244 313 211 L313 91 Z" fill="var(--cream)" />
      <path d="M279 104 C293 102 305 98 313 91 L313 211 C313 222 299 231 279 235 Z" fill={`url(#${hatch})`} />
      {[126, 165, 204].map(y => (
        <g key={y}>
          <path d={`M126 ${y} C126 ${y + 32} 313 ${y + 32} 313 ${y}`} fill="none" />
          <path d={`M131 ${y + 5} C148 ${y + 31} 278 ${y + 31} 308 ${y + 6}`} fill="none" strokeWidth="1" />
        </g>
      ))}
      <ellipse cx="219.5" cy="91" rx="93.5" ry="26" fill="var(--ochre)" />
      <ellipse cx="219.5" cy="91" rx="78" ry="17" fill="none" strokeWidth="1.4" />
      <path d="M166 86 C188 74 247 75 273 87 M145 113 L145 214 M151 116 L151 218" fill="none" strokeWidth="1.2" />
      {[135, 174, 213].map(y => <circle key={y} cx="267" cy={y + 9} r="3.5" fill="var(--red)" />)}
      <path d="M313 148 L347 140 359 149 359 176 326 185 313 176 Z" fill="var(--ochre)" />
      <path d="M313 148 L326 157 359 149 M326 157 L326 185" fill="none" />
    </g>
  );
}

export function ComicTechIllustration({ layer }: { layer: TechLayer }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const hatch = `tech-hatch-${id}`, dots = `tech-dots-${id}`;
  return (
    <svg className="tech-illustration" viewBox="0 0 480 300" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={hatch} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="var(--cream)" />
          <path d="M-2 2 L2 -2 M0 6 L6 0 M4 8 L8 4" stroke="var(--ink)" strokeWidth="1.2" />
        </pattern>
        <pattern id={dots} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="var(--ink)" opacity=".3" />
        </pattern>
      </defs>
      <path d="M57 242 L347 218 413 241 120 269 Z" fill={`url(#${dots})`} />
      <g stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <g opacity=".65" strokeWidth="1.2" fill="none">
          <path d="M31 91 L81 104 M23 107 L74 116 M38 126 L82 130 M34 150 L75 148 M45 175 L83 166" />
          <path d="M395 91 L438 73 M397 105 L451 88 M399 122 L457 112 M403 139 L445 137 M401 156 L435 160" />
          <path d="M76 259 L103 270 M366 234 L405 246 M80 65 L106 60 M361 48 L387 44" />
        </g>
        {layer === 'client' && <BrowserDrawing hatch={hatch} />}
        {layer === 'backend' && <ServerDrawing hatch={hatch} />}
        {layer === 'database' && <DatabaseDrawing hatch={hatch} />}
      </g>
      <g fill="var(--ink)" fontFamily="Special Elite, Courier New, monospace" fontSize="13">
        <text x="18" y="282">FIG. {layer === 'client' ? '01' : layer === 'backend' ? '02' : '03'}</text>
        <path d="M86 277 H143" stroke="var(--ink)" strokeWidth="1" />
      </g>
    </svg>
  );
}
