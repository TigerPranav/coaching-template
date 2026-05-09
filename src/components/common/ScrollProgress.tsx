import { useScrollProgress } from "../../hooks/useScrollProgress";

export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div className="fixed left-0 top-0 z-[999] h-1 w-full bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-blue-600 via-violet-600 to-amber-500 transition-[width] duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
