interface SectionProps {
  title: string;
  id: string;
  children: React.ReactNode;
}

function Section({ title, id, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{title}</h2>
      </header>
      {children}
    </section>
  );
}

export default Section;
