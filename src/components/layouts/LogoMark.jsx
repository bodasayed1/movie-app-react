const LogoMark = ({ className }) => {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-md border-2 border-gold p-1 transition-all duration-500 ${className}`}
    >
      <span className="size-full rounded-xs bg-gold" />
    </span>
  );
};

export default LogoMark;