import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SkillCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  icon: React.ReactNode;
}

const SkillCard = React.forwardRef<HTMLDivElement, SkillCardProps>(
  ({ className, name, icon, ...props }, ref) => (
    <Card
      ref={ref}
      className={cn(
        "group relative flex cursor-pointer flex-col items-center justify-center gap-4 rounded-lg bg-card p-6 text-card-foreground shadow-sm transition-all hover:scale-105 hover:bg-accent hover:text-accent-foreground",
        className
      )}
      {...props}
    >
      <div className="text-4xl text-primary transition-colors group-hover:text-accent-foreground">
        {icon}
      </div>
      <p className="text-lg font-semibold">{name}</p>
    </Card>
  )
);
SkillCard.displayName = "SkillCard";

export { SkillCard };
