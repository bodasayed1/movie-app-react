const options = [
  { value: "movie", label: "Movies" },
  { value: "tv", label: "TV Shows" },
];

const TypeSwitch = ({ type, onChange }) => {
  return (
    <div className="inline-flex rounded-full border border-line bg-page p-1">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={type === option.value}
          onClick={() => onChange(option.value)}
          className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-all ${
            type === option.value
              ? "bg-gold text-page"
              : "text-muted hover:text-gold"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

export default TypeSwitch;
