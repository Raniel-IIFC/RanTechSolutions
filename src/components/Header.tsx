import { Link, NavLink } from "react-router-dom";
import CartBadge from "@/components/CartBadge";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-4 border-brand-baby-blue bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex flex-col leading-none">
          <span className="font-heading text-xl text-primary sm:text-3xl">
            RanTech <span className="text-brand-baby-blue">Solutions</span>
          </span>
          <span className="text-[0.65rem] font-medium tracking-[0.2em] text-muted-foreground uppercase sm:text-xs">
            Gadgets &amp; Accessories
          </span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-4">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-md px-2 py-1 text-sm font-semibold transition-colors hover:text-primary ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`
            }
          >
            Shop
          </NavLink>
          <CartBadge />
        </nav>
      </div>
    </header>
  );
}
