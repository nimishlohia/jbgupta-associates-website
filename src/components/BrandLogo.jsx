import { Link } from 'react-router-dom';
import { FIRM } from '../data/brand';

export function BrandLogo({ className = '', inDrawer = false }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 sm:gap-3 group focus:outline-none shrink-0 ${className}`}
      aria-label={`${FIRM.fullName} Home`}
    >
      {/* Stylish Executive CA Monogram Shield */}
      <svg
        viewBox="0 0 56 44"
        className={`${
          inDrawer ? 'w-10 h-8' : 'w-9 h-7 sm:w-11 sm:h-9 md:w-12 md:h-10'
        } shrink-0 transition-transform duration-300 group-hover:scale-105`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="goldSwoosh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#C9963B" />
            <stop offset="100%" stopColor="#A67824" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="54"
          height="42"
          rx="10"
          fill="#071529"
          stroke="url(#goldSwoosh)"
          strokeWidth="1.6"
        />
        <path
          d="M21.5 14.5C16.8 14.5 13 17.9 13 22.3C13 26.7 16.8 30.1 21.5 30.1C24.2 30.1 26.4 29.1 27.9 27.3L25.2 25.1C24.2 26.2 23 26.8 21.5 26.8C18.8 26.8 16.8 24.9 16.8 22.3C16.8 19.7 18.8 17.8 21.5 17.8C23 17.8 24.2 18.4 25.2 19.5L27.9 17.3C26.4 15.5 24.2 14.5 21.5 14.5Z"
          fill="#FFFFFF"
        />
        <path
          d="M35.5 14.7L28.5 30H32.6L34.1 26.5H40.3L41.8 30H45.9L38.9 14.7H35.5ZM35.5 23.4L37.2 19.3L38.9 23.4H35.5Z"
          fill="url(#goldSwoosh)"
        />
        <path
          d="M27.5 25.5C32.5 21.8 39.2 19.2 46.5 18.2C40.5 20.6 34.4 23.5 29.6 27.2L27.5 25.5Z"
          fill="#14B8A6"
        />
      </svg>

      {!inDrawer && (
        <div
          className="h-7 sm:h-8 w-[1.5px] bg-brand-gold/60 hidden sm:block shrink-0"
          aria-hidden="true"
        />
      )}

      <div className="leading-tight text-left whitespace-nowrap">
        <span
          className={`block font-display font-bold tracking-wide text-white ${
            inDrawer
              ? 'text-[13px] sm:text-sm'
              : 'text-[12px] sm:text-sm md:text-base'
          }`}
        >
          JB GUPTA <span className="text-brand-gold">&amp; ASSOCIATES</span>
        </span>
        <span
          className={`block font-semibold uppercase text-slate-300 ${
            inDrawer
              ? 'text-[9px] tracking-[0.14em]'
              : 'text-[8.5px] sm:text-[10px] md:text-[11px] tracking-[0.14em] sm:tracking-[0.2em]'
          }`}
        >
          {FIRM.descriptor}
        </span>
      </div>
    </Link>
  );
}
