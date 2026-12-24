const VARIANT_CLASSES = {
  gold: 'glossy-btn-gold',
  blue: 'glossy-btn-blue',
  green: 'glossy-btn-green',
  navy: 'glossy-btn-navy',
}

export function GlossyButton({
  children,
  variant = 'blue',
  className = '',
  onClick,
  type = 'button',
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.blue
  return (
    <button
      type={type}
      onClick={onClick}
      className={`glossy-btn ${variantClass} ${className}`}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2.5">
        {children}
      </span>
    </button>
  )
}
