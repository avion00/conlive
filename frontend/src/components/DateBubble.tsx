import { motion } from "framer-motion";

interface DateBubbleProps {
  date: string;
  day: string;
  variant: "dark" | "light" | "primary";
  size: "lg" | "md" | "sm";
  className?: string;
}

export const DateBubble = ({ date, day, variant, size, className = "" }: DateBubbleProps) => {
  const sizeClasses = {
    lg: "w-32 h-32",
    md: "w-28 h-28",
    sm: "w-24 h-24"
  };

  const variantClasses = {
    dark: "bg-dark text-dark-foreground",
    light: "bg-background text-foreground border-2 border-border shadow-lg",
    primary: "bg-primary text-dark-foreground"
  };

  const textSizes = {
    lg: { date: "text-xl", day: "text-sm" },
    md: { date: "text-lg", day: "text-xs" },
    sm: { date: "text-base", day: "text-xs" }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`${sizeClasses[size]} ${variantClasses[variant]} rounded-full flex flex-col items-center justify-center ${className}`}
    >
      <span className={`${textSizes[size].date} font-bold`}>{date}</span>
      <span className={`${textSizes[size].day} opacity-80`}>{day}</span>
    </motion.div>
  );
};
