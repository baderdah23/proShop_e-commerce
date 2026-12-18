"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Cancel01Icon, Search01Icon } from "hugeicons-react";
import useSWR from "swr";
import { useDebounce } from "use-debounce";
import SearchDialog, { type SearchDialogRef, type SearchProduct } from "./SearchDialog";

async function fetchSuggestions(url: string): Promise<SearchProduct[]> {
  const response = await fetch(url);
  if (!response.ok) throw new Error("تعذّر تحميل نتائج البحث");
  const { products } = await response.json() as { products: SearchProduct[] };
  return products;
}

export default function SearchBar({ onNavigate }: { onNavigate?: () => void }) {
  const [query, setQuery] = useState("");
  const [isDismissed, setIsDismissed] = useState(false);
  const search = query.trim();
  const [debouncedSearch] = useDebounce(search, 300);
  const isOpen = Boolean(search) && !isDismissed;
  const isWaiting = search !== debouncedSearch;
  const key = isOpen && !isWaiting ? `/api/catalog/search?${new URLSearchParams({ search })}` : null;
  const { data, error, isLoading } = useSWR(key, fetchSuggestions, {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });
  const listId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchDialogRef = useRef<SearchDialogRef>(null);

  useEffect(() => {
    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !formRef.current?.contains(event.target)) {
        setIsDismissed(true);
      }
    }
    document.addEventListener("pointerdown", dismissOutside);
    return () => document.removeEventListener("pointerdown", dismissOutside);
  }, []);

  return (
    <form ref={formRef} action="/products" role="search" className="relative w-full"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setIsDismissed(true);
      }}
    >
      <button type="submit" aria-label="عرض نتائج البحث" className="absolute inset-y-0 start-0 grid w-12 place-items-center">
        <Search01Icon size={19} />
      </button>
      <input
        ref={inputRef}
        type="search"
        name="search"
        role="combobox"
        required
        aria-label="ابحث في المتجر"
        aria-expanded={isOpen}
        aria-autocomplete="list"
        aria-controls={isOpen ? listId : undefined}
        autoComplete="off"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsDismissed(false);
        }}
        onFocus={() => setIsDismissed(false)}
        onKeyDown={(event) => {
          if (event.key === "Escape" && isOpen) {
            event.stopPropagation();
            setIsDismissed(true);
          }
          if (!isOpen || !data?.length) return;
          if (event.key === "ArrowDown") {
            event.preventDefault();
            searchDialogRef.current?.focusFirstItem();
          }
          if (event.key === "ArrowUp") {
            event.preventDefault();
            searchDialogRef.current?.focusLastItem();
          }
        }}
        placeholder="ابحث عن منتج أو علامة تجارية"
        className="h-11 w-full rounded-full bg-paper ps-12 pe-11 text-sm text-ink placeholder:text-muted sm:h-12 [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button type="button" aria-label="مسح البحث" className="absolute inset-y-0 end-0 grid w-12 place-items-center"
          onClick={() => {
            setQuery("");
            inputRef.current?.focus();
          }}
        >
          <Cancel01Icon size={16} />
        </button>
      )}
      <SearchDialog
        ref={searchDialogRef}
        listId={listId}
        onNavigate={onNavigate}
        isOpen={isOpen}
        isLoading={isWaiting || isLoading}
        error={error?.message ?? null}
        items={data ?? []}
        onClose={() => setIsDismissed(true)}
        onReturnFocusToInput={() => inputRef.current?.focus()}
      />
    </form>
  );
}
