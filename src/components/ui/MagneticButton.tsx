import type { AnchorHTMLAttributes, ButtonHTMLAttributes, PropsWithChildren } from "react";
import { useMemo, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

type MagneticCommon = {
  strength?: number;
  className?: string;
};

type MagneticButtonProps = PropsWithChildren<
  MagneticCommon & ButtonHTMLAttributes<HTMLButtonElement> & { as?: "button" }
>;

type MagneticLinkProps = PropsWithChildren<
  MagneticCommon & AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" }
>;

export function MagneticButton(props: MagneticButtonProps | MagneticLinkProps) {
  const strength = props.strength ?? 0.18;
  const ref = useRef<HTMLElement | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const sx = useSpring(x, { stiffness: 320, damping: 22, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 320, damping: 22, mass: 0.4 });

  const transform = useMotionTemplate`translate3d(${sx}px, ${sy}px, 0)`;

  const onMove = useMemo(() => {
    return (e: React.MouseEvent<HTMLElement>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * rect.width * strength * 0.01);
      y.set((e.clientY - cy) * rect.height * strength * 0.01);
    };
  }, [strength, x, y]);

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const common = {
    ref: (node: HTMLElement | null) => {
      ref.current = node;
    },
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    style: { transform },
    className: props.className,
    children: props.children,
  };

  if (props.as === "a") {
    const { as, strength: _s, className: _c, children: _ch, ...rest } = props;
    return <motion.a {...(rest as Parameters<typeof motion.a>[0])} {...common} />;
  }

  const { strength: _s2, className: _c2, children: _ch2, ...rest } = props;
  return <motion.button {...(rest as Parameters<typeof motion.button>[0])} {...common} />;
}

