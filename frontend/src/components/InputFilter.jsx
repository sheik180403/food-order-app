import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

function InputFilter() {
  return (
    <div>
      <Select>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="All Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="light">Cake</SelectItem>
          <SelectItem value="dark">Sweet</SelectItem>
          <SelectItem value="system">Bread</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

export default InputFilter;
