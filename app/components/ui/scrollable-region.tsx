import { useEffect, useImperativeHandle, useRef, useState, type ReactNode, type Ref } from "react";

export function ScrollableRegion({
  className,
  label,
  children,
  keyboard = true,
  ref,
}: {
  className?: string;
  label: string;
  children: ReactNode;
  keyboard?: boolean;
  ref?: Ref<HTMLElement>;
}) {
  const region = useRef<HTMLElement>(null);
  const [scrollable, setScrollable] = useState(false);
  useImperativeHandle(ref, () => region.current!, []);

  useEffect(() => {
    const node = region.current;
    if (!keyboard || !node || children == null) return;
    const measure = () => {
      setScrollable(node.scrollHeight > node.clientHeight || node.scrollWidth > node.clientWidth);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    for (const child of node.children) observer.observe(child);
    return () => observer.disconnect();
  }, [keyboard, children]);

  return (
    <section
      ref={region}
      className={className}
      aria-label={label}
      tabIndex={keyboard && scrollable ? 0 : undefined}
    >
      {children}
    </section>
  );
}
