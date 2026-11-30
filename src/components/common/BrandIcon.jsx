function BrandIcon({ icon, className }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      focusable="false"
      viewBox="0 0 24 24"
    >
      <path d={icon.path} />
    </svg>
  )
}

export default BrandIcon
