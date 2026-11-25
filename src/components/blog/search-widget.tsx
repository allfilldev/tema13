import Form from "next/form";
import { Search } from "lucide-react";
import { SidebarWidget } from "@/components/shared/sidebar-widget";
import { Input } from "@/components/ui/input";

type SearchWidgetProps = {
  action?: string;
  name?: string;
  placeholder?: string;
};

export function SearchWidget({
  action = "/berita",
  name = "cari",
  placeholder = "Cari artikel...",
}: SearchWidgetProps) {
  return (
    <SidebarWidget compact>
      <Form action={action} role="search" className="relative flex">
        <Input
          type="search"
          name={name}
          required
          autoComplete="off"
          placeholder={placeholder}
          aria-label="Kata kunci pencarian"
          variant="bordered"
          size="th"
          className="flex-1 pr-[70px]"
        />
        <button
          type="submit"
          aria-label="Cari"
          className="absolute top-[18px] right-5 inline-flex items-center border-0 border-l border-border bg-transparent py-0 pr-0 pl-[15px] text-primary hover:text-title"
        >
          <Search aria-hidden="true" className="size-4" />
        </button>
      </Form>
    </SidebarWidget>
  );
}
