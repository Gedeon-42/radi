
const SectionHeading = ({ eyebrow, title, sub }) => (
  <div className="mx-auto max-w-2xl text-center">
    <span className="inline-flex items-center rounded-full border border-indigo-400/20 bg-gray-700 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-white">
      {eyebrow}
    </span>
    <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
      {title}
    </h2>
    {sub && <p className="mt-4 text-lg text-slate-900">{sub}</p>}
  </div>
);


export default SectionHeading