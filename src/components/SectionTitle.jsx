const SectionTitle = ({ children }) => {
  return (
    <h2 className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-3xl">
      <span className="h-7 w-1 rounded-full bg-gold" />
      {children}
    </h2>
  );
};

export default SectionTitle;
