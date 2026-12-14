export default function FarmSequence({ id, title, items, dark = false }: {
  id: string;
  title: string;
  items: { title: string; detail: string }[];
  dark?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-24 py-16 lg:py-24 ${dark ? 'bg-soul text-linen' : 'bg-linen text-soul'}`}>
      <div className="container-site">
        <h2 id={`${id}-title`} className="mb-8 max-w-none font-display text-display-md font-light text-inherit">{title}</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {items.map((item, index) => (
            <li key={item.title} className="border-t border-current/20 pt-6">
              <span aria-hidden="true" className="text-sm tabular-nums">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="my-3 max-w-none font-display text-2xl text-inherit">{item.title}</h3>
              <p className="leading-relaxed opacity-85">{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
