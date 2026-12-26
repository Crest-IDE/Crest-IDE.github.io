import crestLogoTransparent from '../assets/Crest-Editor-logo-transparent.png';

export default function CrestLogo({ className = "w-8 h-8" }) {
  return (
    <div className={`relative flex items-center justify-center shrink-0 ${className}`}>
      <img
        src={crestLogoTransparent}
        alt="Crest Editor Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}

// Crisp inline SVG vector version for sharp tiny icons/favicons
export function CrestLogoSVG({ className = "w-5 h-5", fill = "currentColor" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      fill={fill}
    >
      <path d="M7.673 1.5 L7.705 1.516 L7.705 6.291 L7.385 6.451 L7.13 6.69 L6.938 7.074 L6.89 7.441 L6.97 7.776 L7.114 8.032 L7.401 8.303 L7.705 8.463 L7.784 14.5 L7.705 14.436 L7.193 12.935 L6.619 11.529 L5.932 10.108 L5.085 8.687 L4.255 7.633 L4.271 7.393 L5.069 6.323 L6.219 4.391 L7.673 1.5 Z M8.264 1.5 L8.359 1.612 L8.807 2.618 L9.988 4.886 L10.819 6.259 L11.745 7.537 L10.851 8.671 L10.292 9.581 L9.829 10.443 L9.238 11.705 L8.854 12.631 L8.216 14.42 L8.184 14.484 L8.136 14.484 L8.216 8.447 L8.487 8.319 L8.727 8.128 L8.95 7.76 L9.014 7.505 L8.982 7.074 L8.87 6.818 L8.631 6.531 L8.232 6.323 L8.232 1.596 L8.264 1.5 Z" />
    </svg>
  );
}
