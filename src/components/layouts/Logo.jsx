import { Link } from "react-router";
import LogoMark from "./LogoMark";

const Logo = () => {
  return (
    <Link to="/" className="group inline-flex items-center gap-3">
      <LogoMark className="size-9 group-hover:rotate-45" />
      <span className="font-display text-xl font-bold">
        Golden <span className="text-gold">Frame</span>
      </span>
    </Link>
  );
};

export default Logo;