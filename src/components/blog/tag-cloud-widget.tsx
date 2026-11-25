import { SidebarWidget } from "@/components/shared/sidebar-widget";
import { TagCloud, type TagItem } from "@/components/blog/tag-cloud";

type TagCloudWidgetProps = {
  title: string;
  items: readonly TagItem[];
};

export function TagCloudWidget({ title, items }: TagCloudWidgetProps) {
  return (
    <SidebarWidget compact title={title}>
      <TagCloud items={items} />
    </SidebarWidget>
  );
}
