export default function StarBadge({ children, className = '', size = 140 }) {
  return (
    <div
      className={`relative shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden={typeof children === 'string' ? undefined : true}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 175 175"
        fill="none"
        className="absolute inset-0"
      >
        <path
          d="M87.5 0 L102 40 L140 20 L128 62 L175 65 L138 90 L166 122 L124 116 L127 160 L96 130 L87.5 175 L79 130 L48 160 L51 116 L9 122 L37 90 L0 65 L47 62 L35 20 L73 40 Z"
          fill="#F6C445"
        />
      </svg>
      <span className="font-display absolute inset-0 grid place-items-center px-3 text-center text-[clamp(14px,2.2vw,22px)] font-semibold leading-tight text-[#1C1826]">
        {children}
      </span>
    </div>
  )
}
