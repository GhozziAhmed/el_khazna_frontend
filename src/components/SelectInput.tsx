import React, { type SelectHTMLAttributes } from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  selectType?: string;
  options?: { value: string; label: string }[];
  id?: string;
  error?: string;
}

{
  /* <select
        id={id}
        className={`border focus:outline-1 py-1 px-2 ${
          error
            ? "border-red-400 bg-red-100 focus:outline-red-400"
            : "border-zinc-300 bg-white focus:outline-blue-400 focus:border-blue-400"
        }`} */
}

const SelectInput: React.FC<SelectInputProps> = ({
  label,
  selectType,
  options,
  id,
  error,
  // ...props
}) => {
  return (
    <div className="flex flex-col mb-4">
      <label htmlFor={id} className="mb-1 font-semibold text-zinc-700">
        {label}
      </label>
      <Select>
        <SelectTrigger className="w-full">
          <SelectValue placeholder={selectType} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{label}</SelectLabel>
            {options?.map((o) => (
              <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
};

export default SelectInput;
