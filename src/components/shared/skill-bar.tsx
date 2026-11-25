import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type SkillBarProps = {
  label: string;
  value: number;
  className?: string;
};

export function SkillBar({ label, value, className }: SkillBarProps) {
  return (
    <div className={cn("mb-[45px]", className)}>
      <h5 className="mb-2.5 font-heading text-[18px] leading-7 font-bold">
        {label}
      </h5>
      <div className="relative h-2 after:absolute after:-bottom-[5px] after:left-0 after:h-px after:w-full after:bg-title/40 after:content-['']">
        <Progress
          value={value}
          aria-label={`${label}: ${value}%`}
          className="h-2 rounded-none bg-transparent"
        />
        <div
          className="absolute inset-y-0 left-0"
          style={{ width: `${value}%` }}
          aria-hidden="true"
        >
          <span className="absolute -top-[45px] -right-3 bg-primary px-2 font-heading text-xs leading-[26px] font-extrabold text-white after:absolute after:-bottom-2.5 after:left-1/2 after:h-[15px] after:w-[15px] after:-translate-x-1/2 after:border-x-[10px] after:border-t-[15px] after:border-x-transparent after:border-t-primary after:content-['']">
            {value}%
          </span>
        </div>
      </div>
    </div>
  );
}
