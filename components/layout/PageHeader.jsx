export default function PageHeader({ title, text, children }) {
  return (
    <section className="border-b border-base-300 bg-base-100">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="font-display text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {text && <p className="mt-3 max-w-2xl text-lg text-base-content/70">{text}</p>}
        {children}
      </div>
    </section>
  );
}
