"use client";

import { Input } from "@heroui/react";

interface SearchInputProps {
  label?: string;
  placeholder?: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

export function SearchInput({
  label = "Search servers",
  placeholder = "Search by name, mode, or region...",
  value,
  onValueChange,
}: SearchInputProps) {
  return (
    <Input
      type="search"
      size="lg"
      label={label}
      labelPlacement="outside"
      value={value}
      onValueChange={onValueChange}
      placeholder={placeholder}
      radius="sm"
      classNames={{
        label: "text-foreground/75",
        inputWrapper: "bg-surface-2/80 border border-border hover:border-border",
      }}
      startContent={<span className="text-foreground/50">⌕</span>}
    />
  );
}
