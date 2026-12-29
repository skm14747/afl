"use client";

import React, { useState, useEffect } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/branding/Logo";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Container } from "./Container";
import { Link } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";

interface MainHeaderProps {
  className?: string;
  theme?: "dark" | "light";
}

export function MainHeader({ className, theme = "light" }: MainHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations("nav");
  const tChrome = useTranslations("chrome");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDarkMode = theme === "dark" && !scrolled;

  const navItems = [
    { label: t("compatibility"), href: "/love-compatibility" as const },
    { label: t("venuSign"), href: "/venus-sign-calculator" as const },
    { label: t("soulmate"), href: "/soulmate-calculator" as const },
    { label: t("zodiacGuide"), href: "/zodiac-love" as const },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-40 transition-all duration-500",
        scrolled
          ? "glass border-b border-[var(--color-border-subtle)]/60 shadow-[var(--shadow-sm)]"
          : theme === "dark"
            ? "bg-transparent"
            : "glass border-b border-[var(--color-border-subtle)]/60",
        className
      )}
    >
      <Container size="wide">
        <div className="flex items-center justify-between h-[60px]">
          <Link href="/">
            <Logo
              variant="horizontal"
              theme={isDarkMode ? "gold" : "light"}
              size="sm"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label={tChrome("mainNav")}>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 rounded-[var(--radius-md)] tracking-wide",
                  isDarkMode
                    ? "text-[var(--moonlight-cream)]/80 hover:text-[var(--cosmic-rose)]"
                    : "text-[var(--color-fg)] hover:text-[var(--crimson-love)]"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
          </div>

          <Button
            variant="icon"
            size="sm"
            className={cn(
              "md:hidden",
              isDarkMode && "text-[var(--moonlight-cream)]"
            )}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? tChrome("closeMenu") : tChrome("openMenu")}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </Container>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--color-border-subtle)] glass">
          <Container>
            <nav className="flex flex-col py-4 gap-1" aria-label={tChrome("mobileNav")}>
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2.5 text-sm text-[var(--color-fg)] hover:text-[var(--crimson-love)] hover:bg-[var(--color-muted)] rounded-[var(--radius-md)] transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <LanguageSwitcher className="mt-4 pt-4 border-t border-[var(--color-border-subtle)]" />
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
