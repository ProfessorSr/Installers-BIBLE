import React from "react";

export const Card: React.FC<React.PropsWithChildren<{ title?: string }>> = ({
  title,
  children
}) => {
  return (
    <section className="border border-zinc-800 rounded-xl p-4 bg-zinc-950/70">
      {title && <h3 className="font-semibold mb-2">{title}</h3>}
      {children}
    </section>
  );
};
