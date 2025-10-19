// src/components/Dropdown.tsx
import { useState, useEffect, useRef } from "react";

export interface DropdownOption<T> {
  value: T;
  label: string;
  extraLabel?: string;
  className?: string;
}

interface DropdownProps<T> {
  selectedValue: T;
  setSelectedValue: (val: T) => void;
  options: DropdownOption<T>[];
  width?: string;
}

const Dropdown = <T extends string | number>({
  selectedValue,
  setSelectedValue,
  options,
  width = "w-48",
}: DropdownProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === selectedValue);

  return (
    <div className={`relative ${width}`} ref={dropdownRef}>
      {/* Selected value button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left px-4 py-2 border border-slate-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 flex justify-between items-center"
      >
        <span>{selectedOption?.label || "Select..."}</span>
        <span className="text-slate-500">&#9662;</span>
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <ul className="absolute z-10 mt-1 w-full bg-white border border-slate-300 rounded-lg shadow-lg overflow-hidden">
          {options.map((opt) => (
            <li
              key={String(opt.value)}
              onClick={() => {
                setSelectedValue(opt.value);
                setIsOpen(false);
              }}
              className={`px-4 py-2 cursor-pointer hover:bg-blue-100 ${
                opt.className || ""
              }`}
            >
              {opt.label} {opt.extraLabel && <span>{opt.extraLabel}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
