import { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Heart, Search, ShoppingBag, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { StorefrontProvider, useStorefront } from "@/features/storefront/storefront-context";
import { StorefrontPanels } from "@/features/storefront/storefront-panels";
import type { ReactNode } from "react";

function Header() {
  const { saved, setPanel } = useStorefront();
  const [mobile, setMobile] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const links = (
    <>
      <Link to="/shop" activeProps={{ className: "nav-active" }}>
        Shop <span className="nav-chevron">⌄</span>
      </Link>
      <Link to="/shop" search={{ category: "All", edit: "new" }}>
        New arrivals
      </Link>
      <Link to="/collections">Collections</Link>
      <Link to="/about" activeProps={{ className: "nav-active" }}>
        Our story
      </Link>
    </>
  );
  return (
    <>
      <div className="announcement">
        Thoughtfully chosen. Effortlessly worn.{" "}
        <span>
          Discover the Orca edit <ArrowRight size={12} />
        </span>
      </div>
      <header className="store-header">
        <div className="header-inner">
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu"
            aria-label="Open menu"
            onClick={() => setMobile(true)}
          >
            <Menu />
          </Button>
          <Link to="/" className="wordmark" aria-label="Orca home">
            orca<span>®</span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {links}
          </nav>
          <div className="header-tools">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Search"
              title="Search"
              onClick={() => setPanel("search")}
            >
              <Search />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="wishlist-tool"
              aria-label={`Wishlist, ${saved.length} items`}
              title="Wishlist"
              onClick={() => setPanel("wishlist")}
            >
              <Heart />
              {saved.length > 0 && <span className="tool-count">{saved.length}</span>}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Shopping bag, 0 items"
              title="Shopping bag"
              onClick={() => setPanel("bag")}
            >
              <ShoppingBag />
              <span className="bag-count">0</span>
            </Button>
          </div>
        </div>
      </header>
      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="left">
          <SheetTitle className="wordmark">orca</SheetTitle>
          <SheetDescription>The everyday edit</SheetDescription>
          <nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            onClick={() => setMobile(false)}
          >
            {links}
            <Button variant="ghost" onClick={() => setPanel("wishlist")}>
              Wishlist <Heart size={16} />
            </Button>
          </nav>
        </SheetContent>
      </Sheet>
      <span className="sr-only">{pathname === "/" ? "Orca home" : "Orca storefront"}</span>
    </>
  );
}
function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  return (
    <>
      <section className="newsletter">
        <div>
          <span className="eyebrow">LET’S KEEP IN TOUCH</span>
          <h2>A little Orca in your inbox.</h2>
          <p>New collections, considered stories, and things we love.</p>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSubscribed(true);
          }}
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <div className="newsletter-input">
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setSubscribed(false);
              }}
              placeholder="Your email address"
            />
            <Button variant="ghost" size="icon" type="submit" aria-label="Join the newsletter">
              <ArrowRight />
            </Button>
          </div>
          <small>
            {subscribed
              ? "Thanks for your interest. This preview does not send or store subscriptions."
              : "By signing up, you agree to receive updates from Orca."}
          </small>
        </form>
      </section>
      <footer className="store-footer">
        <div className="footer-main">
          <div>
            <Link to="/" className="wordmark">
              orca<span>®</span>
            </Link>
            <p>
              Considered clothing.
              <br />
              For a life well lived.
            </p>
          </div>
          <div>
            <span className="eyebrow">EXPLORE</span>
            <Link to="/shop">Shop all</Link>
            <Link to="/shop" search={{ category: "All", edit: "new" }}>
              New arrivals
            </Link>
            <Link to="/collections">The collections</Link>
          </div>
          <div>
            <span className="eyebrow">ORCA</span>
            <Link to="/about">Our story</Link>
            <Link to="/contact">
              Contact us <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="footer-note">
            <span className="eyebrow">LESS, BUT BETTER.</span>
            <p>
              Timeless shapes. Natural tones.
              <br />A wardrobe that feels like you.
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Orca. All rights reserved.</span>
          <span>Independent by nature.</span>
          <span>USD $ · English</span>
        </div>
      </footer>
    </>
  );
}
export function StorefrontLayout({ children }: { children: ReactNode }) {
  return (
    <StorefrontProvider>
      <Header />
      <main>{children}</main>
      <Footer />
      <StorefrontPanels />
    </StorefrontProvider>
  );
}
