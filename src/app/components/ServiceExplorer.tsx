import { useState } from 'react';
import { Cloud, Code2, Palette, ShoppingCart, Smartphone, Zap } from 'lucide-react';

const categories = ['All', 'Web development', 'Mobile apps', 'E-commerce', 'UI/UX', 'Cloud', 'Performance'] as const;
const offerings = [
  { title: 'Web development', icon: Code2, gradient: 'from-cyan-400 to-blue-500', category: 'Web development', description: 'Custom websites and web applications built around your business goals.' },
  { title: 'Mobile apps', icon: Smartphone, gradient: 'from-purple-400 to-pink-500', category: 'Mobile apps', description: 'Mobile experiences designed for iOS, Android, and the people who use them.' },
  { title: 'E-commerce', icon: ShoppingCart, gradient: 'from-orange-400 to-rose-500', category: 'E-commerce', description: 'Online shopping experiences with payment and inventory integrations.' },
  { title: 'UI/UX design', icon: Palette, gradient: 'from-pink-400 to-violet-500', category: 'UI/UX', description: 'Clear, intuitive interfaces shaped around real customer needs.' },
  { title: 'Cloud solutions', icon: Cloud, gradient: 'from-emerald-400 to-cyan-500', category: 'Cloud', description: 'Scalable cloud infrastructure and database solutions.' },
  { title: 'Performance optimization', icon: Zap, gradient: 'from-yellow-300 to-orange-500', category: 'Performance', description: 'Speed, accessibility, and search improvements for your website.' },
];

export function ServiceExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof categories)[number]>('All');
  const normalizedQuery = query.trim().toLowerCase();
  const visible = offerings.filter(
    (item) =>
      (category === 'All' || item.category === category) &&
      `${item.title} ${item.description}`.toLowerCase().includes(normalizedQuery)
  );
  return (
    <section aria-labelledby="explore-title" className="bg-slate-950 px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">Vertex Web Solutions</p>
        <h2 id="explore-title" className="mt-3 text-3xl font-bold sm:text-4xl">Find the right solution for your business</h2>
        <label htmlFor="service-search" className="mt-6 block text-sm text-slate-300">Search services</label>
        <input id="service-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search web, design, cloud..." className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-900 p-3 text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-cyan-300" />
        <fieldset className="my-5">
          <legend className="sr-only">Filter services by category</legend>
          <div className="flex flex-wrap gap-2">
            {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? 'rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950' : 'rounded-full border border-slate-600 px-4 py-2 text-sm text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-cyan-300'}>{item}</button>)}
          </div>
        </fieldset>
        <p className="mb-4 text-sm text-slate-300" role="status" aria-live="polite">
          {visible.length} {visible.length === 1 ? 'service' : 'services'} found
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          {visible.map(({ icon: Icon, ...item }) => (
            <article key={item.title} className="group flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-5 transition-all hover:-translate-y-1 hover:border-slate-500 hover:shadow-xl hover:shadow-cyan-950/30">
              <div aria-hidden="true" className={`mb-5 flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br ${item.gradient}`}>
                <div className="rounded-2xl bg-slate-950/20 p-5 text-white ring-1 ring-white/30 backdrop-blur">
                  <Icon size={38} strokeWidth={1.6} />
                </div>
              </div>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 flex-1 text-slate-300">{item.description}</p>
              <a href="#contact" className="mt-6 inline-flex self-start rounded-lg bg-white px-4 py-2 font-semibold text-slate-950 transition-colors hover:bg-cyan-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">Request a quote</a>
            </article>
          ))}
        </div>
        {visible.length === 0 && <p className="rounded-xl border border-slate-700 p-5">No matching services. Try a different search.</p>}
      </div>
    </section>
  );
}
