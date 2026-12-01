import LogoMark from "./layouts/LogoMark";

const SearchInput = ({ value, onChange, onFocus, placeholder,inputRef  }) => {
  return (
    <label className="group flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-3 shadow-lg transition-all focus-within:border-gold focus-within:ring-4 focus-within:ring-gold/20">
      <LogoMark className="size-5 group-focus-within:rotate-45" />
      <span className="sr-only">{placeholder}</span>
      <input
      ref={inputRef }
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        placeholder={placeholder}
        className="w-full min-w-0 bg-transparent text-base text-ink outline-none placeholder:text-muted"
      />
    </label>
  );
};

export default SearchInput;