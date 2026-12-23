import * as React from "react";
import { cn } from "@/utils/helpers";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export function Dialog({ open, onOpenChange, title, description, children }: DialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
      <div className="fixed inset-0 z-10 flex items-center justify-center p-4 md:p-12">
        <div className="relative w-full max-w-md bg-white rounded-lg shadow-2xl border border-gray-200">
          <div className="flex flex-col gap-1 p-6">
            {title && <h2 className="text-lg font-semibold text-gray-900">{title}</h2>}
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          <div className="flex items-center justify-between p-6 border-t border-gray-200">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export interface DialogTriggerProps {
  children: React.ReactElement;
  onOpenChange: (open: boolean) => void;
}

export function DialogTrigger({ children, onOpenChange }: DialogTriggerProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <React.Fragment>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"
      >
        {children}
      </button>
      <Dialog open={open} onOpenChange={(v) => { setOpen(v); onOpenChange(v); }}>
        {children}
      </Dialog>
    </React.Fragment>
  );
}

export interface DialogContentProps extends React.HTMLAttributes<HTMLDivElement> {}
export function DialogContent({ className, ...props }: DialogContentProps) {
  return <div className={cn("p-6", className)} {...props} />;
}

export interface DialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return <div className={cn("flex flex-col space-y-1.5 text-center sm:text-left", className)} {...props} />;
}

export interface DialogTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}
export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return <h3 className={cn("text-lg font-semibold text-gray-900", className)} {...props} />;
}

export interface DialogDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}
export function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  return <p className={cn("text-sm text-muted-foreground", className)} {...props} />;
}

export interface DialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}
export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return <div className={cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)} {...props} />;
}

export function useDialog() {
  const [open, setOpen] = React.useState(false);
  return { open, onOpenChange: setOpen };
}
