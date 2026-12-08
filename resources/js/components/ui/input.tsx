import { cn } from "@/lib/utils";
import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, ...props }, ref) => {
        return (
            <input
                ref={ref}
                className={cn(
                    "flex h-11 w-full rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm transition-all placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/20 focus:border-terracotta disabled:cursor-not-allowed disabled:opacity-50 dark:bg-gray-800 dark:border-gray-700",
                    className
                )}
                {...props}
            />
        );
    }
);

Input.displayName = "Input";
