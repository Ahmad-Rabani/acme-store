import {
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Store,
  Sun,
  Tickets,
  UserCircle,
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";

import { useEffect, useRef, useState } from "react";
import HeaderDropdownButton from "./HeaderDropdownButton";
import HeaderDropdown from "./HeaderDropdown";
import Logo from "@/componenets/Logo";

import { useDispatch, useSelector } from "react-redux";
import { switchTheme } from "@/state/theme/themeSlice";
import { openModal, setAuthType } from "@/state/modal/modalSlice";
import { openSidebar } from "@/state/sidebar/sidebarSlice";
import { twMerge } from "cn";

const gridBreakpointClass =
  "grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_auto_1fr_auto] lg:grid-cols-[auto_auto_1fr_auto_auto] xl:grid-cols-[auto_auto_1fr_auto_auto_auto]";
const navItemClass =
  "inline-flex items-center gap-[0.25em] text-[0.65em] font-medium tracking-[0.1em] transition-colors duration-300 hover:text-current/65";
const underlineClass =
  "after:absolute after:left-[0.1em] after:right-auto after:bottom-[-0.05em] after:h-[0.08em] after:w-0 after:bg-current after:transition-[width] after:duration-300 hover:after:w-[calc(100%_-_0.2em)] focus-visible:after:w-[calc(100%_-_0.2em)] motion-reduce:after:transition-none";

const navigationItems = [
  {
    id: "category",
    label: "CATEGORIES",
    to: "/categories",
    type: "dropdown",
  },
  { id: "discover", label: "DISCOVER", to: "/discover", type: "dropdown" },
  {
    id: "store",
    label: "STORE",
    to: "/products",
    type: "link",
    icon: Store,
  },
  {
    id: "offers",
    label: "OFFERS",
    to: "/offers",
    type: "link",
    icon: Tickets,
  },
];

const NavigationLink = ({ to, label, Icon }) => (
  <Link to={to} className={navItemClass}>
    <Icon size="1.35em" strokeWidth={1.6} />
    <p className={`relative ${underlineClass}`}>{label}</p>
  </Link>
);

const NavigationDropdown = ({
  id,
  label,
  handleDropdownKeyDown,
  hoveredMenuId,
  setHoveredMenuId,
  pinnedMenuId,
  setPinnedMenuId,
}) => {
  const menuRef = useRef(null);

  useEffect(() => {
    if (pinnedMenuId !== id) return;

    function closeOnOutsidePointerDown(event) {
      if (menuRef.current?.contains(event.target)) return;
      setPinnedMenuId(null);
    }

    document.addEventListener("pointerdown", closeOnOutsidePointerDown);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointerDown);
    };
  }, [id, pinnedMenuId, setPinnedMenuId]);

  const closeTimerRef = useRef(null);

  function clearCloseTimer() {
    if (closeTimerRef.current == null) return;
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  }

  useEffect(() => () => clearCloseTimer(), []);

  return (
    <div
      className="flex self-stretch gap-[0.8em]"
      onKeyDown={handleDropdownKeyDown}
      ref={menuRef}
    >
      <HeaderDropdownButton
        key={id}
        className={twMerge(
          navItemClass,
          pinnedMenuId === id ? "text-current/40 hover:text-current/40" : "",
          "relative cursor-pointer",
        )}
        label={label}
        isArrowRotated={hoveredMenuId === id || pinnedMenuId === id}
        onMouseEnter={() => {
          clearCloseTimer();
          setHoveredMenuId(id);
          if (pinnedMenuId !== id) setPinnedMenuId(null);
        }}
        onMouseLeave={() => {
          clearCloseTimer();
          closeTimerRef.current = window.setTimeout(() => {
            setHoveredMenuId((current) => (current === id ? null : current));
            closeTimerRef.current = null;
          }, 80);
        }}
        onClick={() => {
          clearCloseTimer();
          setPinnedMenuId(id);
        }}
      >
        <HeaderDropdown
          id={id}
          hoveredMenuId={hoveredMenuId}
          pinnedMenuId={pinnedMenuId}
          onPanelEnter={() => {
            clearCloseTimer();
            setHoveredMenuId(id);
          }}
          onPanelLeave={() => {
            clearCloseTimer();
            closeTimerRef.current = window.setTimeout(() => {
              setHoveredMenuId((current) => (current === id ? null : current));
              closeTimerRef.current = null;
            }, 80);
          }}
        />
      </HeaderDropdownButton>
    </div>
  );
};

export default function Header({ ref: scrollContainerRef }) {
  const [darkHeader, setDarkHeader] = useState(false);
  const [hoveredMenuId, setHoveredMenuId] = useState(null);
  const [pinnedMenuId, setPinnedMenuId] = useState(null);
  const [searchFocused, setSearchFocused] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const appDarkMode = useSelector((state) => state.theme.isDark);
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );
  const dispatch = useDispatch();

  function handleDropdownKeyDown(event) {
    if (event.key !== "Escape" || pinnedMenuId === null) return;

    event.preventDefault();
    setPinnedMenuId(null);
  }

  useEffect(() => {
    setHoveredMenuId(null);
    setPinnedMenuId(null);
  }, [location.key]);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;
    function updateDarkHeader() {
      setDarkHeader(scrollContainer.scrollTop > 0);
    }
    updateDarkHeader();
    scrollContainer.addEventListener("scroll", updateDarkHeader, {
      passive: true,
    });
    return () => {
      scrollContainer.removeEventListener("scroll", updateDarkHeader);
    };
  }, [scrollContainerRef]);

  function scrollToContact() {
    if (location.pathname === "/") {
      document
        .getElementById("contact")
        ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    } else {
      navigate("/#contact");
    }
  }

  const headerBackground = darkHeader
    ? "bg-header-foreground"
    : "bg-header-background";

  const headerForeground = darkHeader
    ? "text-header-background"
    : "text-header-foreground";

  const inverseControlBackground = darkHeader
    ? "bg-header-background"
    : "bg-header-foreground";

  const inverseControlForeground = darkHeader
    ? "text-header-foreground"
    : "text-header-background";

  const ghostHover = darkHeader
    ? "hover:bg-header-background/15"
    : "hover:bg-header-foreground/10";

  const iconButtonClass = twMerge(
    "inline-flex size-[2.1em] items-center justify-center rounded-full transition-all duration-300 cursor-pointer",
    ghostHover,
  );

  return (
    <header
      className={twMerge(
        "relative z-30 @container-size h-[4.6em] w-full items-center px-[1em] max-sm:px-[0.5em]",
        gridBreakpointClass,
        "font-Poppins text-[1em] transition-[background-color,color,box-shadow] duration-400 ease-out",
        headerBackground,
        headerForeground,
        darkHeader ? "shadow-[0_8px_28px_-18px_rgba(0,0,0,0.55)]" : "shadow-none",
      )}
    >
      <button
        type="button"
        aria-label="Open menu"
        className={twMerge(iconButtonClass, "md:hidden")}
        onClick={() => dispatch(openSidebar("nav"))}
      >
        <Menu className="size-[1.05em]" strokeWidth={1.75} />
      </button>

      <div className="hidden sm:flex items-center justify-center">
        <Logo className="h-auto pl-0 text-[clamp(15px,1.35vw,26px)] font-light tracking-[-0.02em] hover:scale-[1.04] hover:text-current/80" />
      </div>

      <nav className="hidden md:flex flex-row items-center gap-[1.1em] px-[0.6em]">
        {navigationItems.map((item) => {
          if (item.type === "link")
            return (
              <NavigationLink
                key={item.id}
                id={item.id}
                to={item.to}
                label={item.label}
                Icon={item.icon}
              />
            );
          if (item.type === "dropdown")
            return (
              <NavigationDropdown
                key={item.id}
                label={item.label}
                id={item.id}
                handleDropdownKeyDown={handleDropdownKeyDown}
                hoveredMenuId={hoveredMenuId}
                setHoveredMenuId={setHoveredMenuId}
                pinnedMenuId={pinnedMenuId}
                setPinnedMenuId={setPinnedMenuId}
              />
            );
        })}
      </nav>

      <div className="flex items-center px-[0.35em] py-[0.55em]">
        <label
          className={twMerge(
            "group flex h-[2.35em] w-full items-center gap-[0.35em] rounded-full border px-[0.85em] transition-all duration-300",
            darkHeader
              ? "border-header-background/25 bg-header-background/12"
              : "border-header-foreground/12 bg-[color-mix(in_srgb,var(--cream-white)_72%,transparent)]",
            searchFocused &&
              (darkHeader
                ? "border-header-background/55 bg-header-background/18 shadow-[0_0_0_3px_color-mix(in_srgb,var(--header-background)_18%,transparent)]"
                : "border-header-foreground/30 bg-cream-white shadow-[0_0_0_3px_color-mix(in_srgb,var(--secondary)_10%,transparent)]"),
          )}
        >
          <Search
            className="size-[0.95em] shrink-0 opacity-55 transition-opacity duration-300 group-focus-within:opacity-90"
            strokeWidth={1.75}
          />
          <input
            type="search"
            placeholder="Search the store…"
            className="h-full w-full bg-transparent text-[0.7em] tracking-[0.02em] outline-none placeholder:text-current/40"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </label>
      </div>

      <div className="hidden lg:flex h-full items-center gap-[0.35em] px-[0.25em]">
        <button
          type="button"
          className={twMerge(
            "h-[2.2em] rounded-full px-[1.1em] text-[0.68em] font-medium tracking-[0.08em] transition-all duration-300 cursor-pointer",
            ghostHover,
          )}
          onClick={() => {
            dispatch(openModal("auth"));
            dispatch(setAuthType("signin"));
          }}
        >
          SIGN IN
        </button>
        <button
          type="button"
          className={twMerge(
            "h-[2.2em] rounded-full border px-[1.15em] text-[0.68em] font-medium tracking-[0.08em] transition-all duration-300 cursor-pointer",
            darkHeader
              ? "border-header-background/45 hover:bg-header-background hover:text-header-foreground"
              : "border-header-foreground/35 hover:bg-header-foreground hover:text-header-background",
          )}
          onClick={() => {
            dispatch(openModal("auth"));
            dispatch(setAuthType("signup"));
          }}
        >
          SIGN UP
        </button>
      </div>

      <div className="flex items-center gap-[0.25em] px-[0.2em]">
        <button
          type="button"
          aria-label="Open cart"
          className={`${iconButtonClass} relative`}
          onClick={() => dispatch(openSidebar("cart"))}
        >
          <ShoppingBag className="size-[1.05em]" strokeWidth={1.7} />
          {cartCount > 0 ? (
            <span className="absolute -top-[0.15em] -right-[0.1em] inline-flex min-w-[1.15em] items-center justify-center rounded-full bg-secondary px-[0.25em] py-[0.1em] text-[0.55em] font-semibold leading-none text-primary">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          ) : null}
        </button>
        <button
          type="button"
          aria-label={appDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          className={twMerge(iconButtonClass, "max-sm:hidden")}
          onClick={() => dispatch(switchTheme())}
        >
          {appDarkMode ? (
            <Moon className="size-[1.05em]" strokeWidth={1.7} />
          ) : (
            <Sun className="size-[1.05em]" strokeWidth={1.7} />
          )}
        </button>
        <button
          type="button"
          aria-label="Sign in"
          className={twMerge(iconButtonClass, "lg:hidden")}
          onClick={() => {
            dispatch(openModal("auth"));
            dispatch(setAuthType("signin"));
          }}
        >
          <UserCircle className="size-[1.1em]" strokeWidth={1.7} />
        </button>
      </div>

      <div className="hidden xl:flex items-center px-[0.35em]">
        <button
          type="button"
          className={twMerge(
            "h-[2.25em] rounded-full px-[1.6em] text-[0.65em] font-medium tracking-[0.12em] transition-all duration-300 cursor-pointer",
            inverseControlBackground,
            inverseControlForeground,
            darkHeader
              ? "hover:bg-header-foreground hover:text-header-background"
              : "hover:bg-header-background hover:text-header-foreground hover:shadow-[inset_0_0_0_1.5px_var(--header-foreground)]",
          )}
          onClick={() => scrollToContact()}
        >
          CONTACT US
        </button>
      </div>
    </header>
  );
}
