interface LayoutContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function LayoutContainer({ children, className = "" }: LayoutContainerProps) {
  return (
    <div className={`w-full max-w-screen-lg mx-auto px-4 ${className}`}>
      {children}
    </div>
  );
}