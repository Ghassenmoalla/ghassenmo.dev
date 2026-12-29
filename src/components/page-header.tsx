export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="pb-12 pt-6 md:pt-14">
      <h1 className="max-w-[22ch] [text-wrap:balance] text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
        {title}
      </h1>
      {children && (
        <div className="mt-5 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">
          {children}
        </div>
      )}
    </header>
  );
}
