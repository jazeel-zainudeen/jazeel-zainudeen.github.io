"use client";

import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import {
  usePhoneInput,
  defaultCountries,
  parseCountry,
  FlagImage,
} from "react-international-phone";
import { cn } from "@/lib/utils";

export interface PhoneInputProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (phone: string) => void;
  onBlur?: () => void;
  defaultCountry?: string;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  hasError?: boolean;
}

interface DropdownPosition {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  zIndex: number;
}

const parsedCountries = defaultCountries
  .map((c) => parseCountry(c))
  .sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));

const emptySubscribe = () => () => {};

export function PhoneInput({
  id = "phoneInput",
  name = "phone",
  value,
  onChange,
  onBlur,
  defaultCountry = "in",
  placeholder = "Phone / WhatsApp",
  disabled = false,
  className = "",
  hasError = false,
}: PhoneInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [dropdownPos, setDropdownPos] = useState<DropdownPosition | null>(null);

  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const { inputValue, handlePhoneValueChange, inputRef, country, setCountry } =
    usePhoneInput({
      defaultCountry,
      value,
      countries: defaultCountries,
      onChange: (data) => {
        onChange(data.phone || "");
      },
    });

  // Filtered countries based on search term
  const filteredCountries = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return parsedCountries;
    const cleanTerm = term.replace(/^\+/, "");
    return parsedCountries.filter(
      (c) =>
        c.name.toLowerCase().includes(term) ||
        c.dialCode.includes(cleanTerm) ||
        c.iso2.toLowerCase().includes(term),
    );
  }, [search]);

  // Position portal dropdown directly below the input
  const updatePosition = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const width = Math.min(
      Math.max(rect.width, 280),
      Math.min(340, window.innerWidth - 16),
    );
    let left = rect.left;
    if (left + width > window.innerWidth - 8) {
      left = Math.max(8, window.innerWidth - width - 8);
    }
    left = Math.max(8, left);

    const top = rect.bottom + 6;
    const maxHeight = Math.min(
      280,
      Math.max(120, window.innerHeight - top - 8),
    );

    setDropdownPos({
      top,
      left,
      width,
      maxHeight,
      zIndex: 100000,
    });
  }, []);

  const openDropdown = () => {
    setSearch("");
    updatePosition();
    setIsOpen(true);
  };

  const closeDropdown = () => {
    setIsOpen(false);
    setDropdownPos(null);
  };

  useEffect(() => {
    if (!isOpen) return;

    updatePosition();
    const timer = window.setTimeout(() => {
      updatePosition();
      searchInputRef.current?.focus();
    }, 60);

    return () => window.clearTimeout(timer);
  }, [isOpen, updatePosition]);

  // Click outside and escape key handling
  useEffect(() => {
    if (!isOpen) return;

    const handleMouseDown = (e: MouseEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      const clickedInsideWrapper = wrapperRef.current?.contains(target);
      const clickedInsideDropdown = dropdownRef.current?.contains(target);
      if (!clickedInsideWrapper && !clickedInsideDropdown) {
        closeDropdown();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeDropdown();
      }
    };

    const handleScrollOrResize = () => {
      updatePosition();
    };

    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleScrollOrResize);
    window.addEventListener("scroll", handleScrollOrResize, true);

    return () => {
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleScrollOrResize);
      window.removeEventListener("scroll", handleScrollOrResize, true);
    };
  }, [isOpen, updatePosition]);

  // Block Lenis wheel events on list so user can scroll freely
  useEffect(() => {
    const list = listRef.current;
    if (!isOpen || !list) return;

    list.setAttribute("data-lenis-prevent", "true");
    list.setAttribute("data-lenis-prevent-wheel", "true");

    const onWheel = (e: WheelEvent) => {
      e.stopPropagation();
    };

    list.addEventListener("wheel", onWheel, { capture: true, passive: true });
    return () => {
      list.removeEventListener("wheel", onWheel, { capture: true });
    };
  }, [isOpen]);

  const handleSelectCountry = (iso2: string) => {
    setCountry(iso2, { focusOnInput: true });
    closeDropdown();
  };

  // Portal Dropdown Menu
  const dropdownPortal =
    isOpen && isMounted && dropdownPos
      ? createPortal(
          <div
            ref={dropdownRef}
            className="intl-phone-input__dropdown intl-phone-input__dropdown--portal"
            role="listbox"
            data-lenis-prevent="true"
            data-lenis-prevent-wheel="true"
            style={{
              position: "fixed",
              top: `${dropdownPos.top}px`,
              left: `${dropdownPos.left}px`,
              width: `${dropdownPos.width}px`,
              maxHeight: `${dropdownPos.maxHeight}px`,
              zIndex: dropdownPos.zIndex,
            }}
          >
            {/* Search Input Box */}
            <div className="intl-phone-input__search-wrap">
              <input
                ref={searchInputRef}
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search country or code..."
                className="intl-phone-input__search"
                aria-label="Search country"
                autoComplete="off"
              />
            </div>

            {/* Scrollable Country List with Lenis isolation */}
            <div
              ref={listRef}
              className="intl-phone-input__dropdown-list custom-scrollbar"
              data-lenis-prevent="true"
              data-lenis-prevent-wheel="true"
            >
              {filteredCountries.length === 0 ? (
                <div className="intl-phone-input__empty">
                  No countries found
                </div>
              ) : (
                filteredCountries.map((c) => {
                  const isSelected = c.iso2 === country.iso2;
                  return (
                    <button
                      key={c.iso2}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={cn(
                        "intl-phone-input__dropdown-item",
                        isSelected && "intl-phone-input__dropdown-item--selected"
                      )}
                      onClick={() => handleSelectCountry(c.iso2)}
                    >
                      <FlagImage
                        iso2={c.iso2}
                        className="react-international-phone-country-selector-dropdown__list-item-flag-emoji"
                      />
                      <span className="intl-phone-input__dropdown-name">
                        {c.name}
                      </span>
                      <span className="intl-phone-input__dropdown-dial">
                        +{c.dialCode}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div ref={wrapperRef} className={cn("w-full", className)}>
      <div
        ref={containerRef}
        className={cn(
          "intl-phone-input__root flex w-full items-center rounded-xl border border-ink-foreground/15 bg-ink-foreground/5 backdrop-blur-md transition-colors hover:bg-ink-foreground/10 focus-within:border-brand-glow focus-within:bg-ink-foreground/10 focus-within:ring-2 focus-within:ring-brand-glow/20",
          isOpen && "border-brand-glow",
          hasError && "!border-red-400"
        )}
      >
        {/* Country Flag & Dropdown Trigger Button */}
        <button
          type="button"
          disabled={disabled}
          onClick={() => {
            if (isOpen) {
              closeDropdown();
            } else {
              openDropdown();
            }
          }}
          className="flex h-[48px] items-center gap-1.5 px-3.5 text-white transition-colors hover:bg-white/5 rounded-l-xl focus:outline-none cursor-pointer"
          aria-label="Select country code"
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        >
          <FlagImage
            iso2={country.iso2}
            className="react-international-phone-country-selector-button__flag-emoji"
          />
          <span
            className={cn(
              "react-international-phone-country-selector-button__dropdown-arrow",
              isOpen && "react-international-phone-country-selector-button__dropdown-arrow--active"
            )}
          />
        </button>

        {/* Vertical Divider */}
        <span className="h-6 w-px bg-ink-foreground/15" aria-hidden="true" />

        {/* Phone Input Field */}
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="tel"
          inputMode="tel"
          disabled={disabled}
          placeholder={placeholder}
          value={inputValue}
          onChange={handlePhoneValueChange}
          onBlur={onBlur}
          className="h-[48px] w-full rounded-r-xl bg-transparent px-3.5 text-sm text-white placeholder:text-ink-foreground/40 outline-none"
        />
      </div>

      {dropdownPortal}
    </div>
  );
}
