import { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Item } from "@/data/mockData";

interface CategorySelectProps {
  items: Item[];
  selectedIds: string[];
  onSelectionChange: (ids: string[]) => void;
  maxSelections?: number;
  placeholder?: string;
}

export function CategorySelect({
  items,
  selectedIds,
  onSelectionChange,
  maxSelections = 5,
  placeholder = "Select items...",
}: CategorySelectProps) {
  const [open, setOpen] = useState(false);

  const handleSelect = (itemId: string) => {
    const newSelection = selectedIds.includes(itemId)
      ? selectedIds.filter((id) => id !== itemId)
      : selectedIds.length < maxSelections
      ? [...selectedIds, itemId]
      : selectedIds;

    onSelectionChange(newSelection);
  };

  const selectedTitles = items
    .filter((item) => selectedIds.includes(item.id))
    .map((item) => item.title);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {selectedTitles.length > 0
            ? `${selectedTitles.length} selected`
            : placeholder}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-full p-0 bg-card" align="start">
        <Command>
          <CommandInput placeholder="Search..." />
          <CommandEmpty>No items found.</CommandEmpty>
          <CommandGroup className="max-h-64 overflow-auto">
            {items.map((item) => (
              <CommandItem
                key={item.id}
                value={item.title}
                onSelect={() => handleSelect(item.id)}
              >
                <Check
                  className={cn(
                    "mr-2 h-4 w-4",
                    selectedIds.includes(item.id) ? "opacity-100" : "opacity-0"
                  )}
                />
                {item.title}
              </CommandItem>
            ))}
          </CommandGroup>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
