import { cn } from '@/lib/utils';
import { Button, ButtonProps } from '@/components/ui/button';

interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
    props?: ButtonProps;
  };
}

export function EmptyState({ icon, title, description, action, className, ...props }: EmptyStateProps) {
  return (
    <div
      className={cn("flex flex-col items-center justify-center text-center p-8 space-y-4", className)}
      {...props}
    >
      <div className="flex items-center justify-center w-16 h-16 bg-muted rounded-full">
        {icon}
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold text-text-strong">{title}</h3>
        <p className="text-text-muted">{description}</p>
      </div>
      {action && (
        <Button onClick={action.onClick} {...action.props}>
          {action.label}
        </Button>
      )}
    </div>
  );
}
