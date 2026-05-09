import type { PropsWithChildren } from "react";

export function Container({ children }: PropsWithChildren) {
  return <div className="mx-auto w-full max-w-[1180px] px-5 md:px-6">{children}</div>;
}
