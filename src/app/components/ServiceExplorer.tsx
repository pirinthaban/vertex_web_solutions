import { useState } from 'react';

const categories = ['All', 'Web development', 'UI/UX', 'Cloud'] as const;
const offerings = [
  { title: 'Web development', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80', category: 'Web development', description: 'Explore website and web application development services.' },
  { title: 'UI/UX design', image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80', category: 'UI/UX', description: 'Explore interface design for your next project.' },
  { title: 'Cloud solutions', image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80', category: 'Cloud', description: 'Explore scalable cloud solutions for your business.' },
];

export function ServiceExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const visible = offerings.filter(item => (category === 'All' || item.category === category) && (item.title + ' ' + item.description).toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <section aria-labelledby="explore-title" className="bg-slate-950 px-4 py-16 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-300">Vertex Web Solutions</p>
        <h2 id="explore-title" className="mt-3 text-3xl font-bold sm:text-4xl">Find the right solution for your business</h2>
        <label htmlFor="service-search" className="mt-6 block text-sm text-slate-300">Search services</label>
        <input id="service-search" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search web, design, cloud..." className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-900 p-3 text-white focus-visible:outline-2 focus-visible:outline-cyan-300" />
        <div className="my-5 flex flex-wrap gap-2" aria-label="Filter services">
          {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? 'rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950' : 'rounded-full border border-slate-600 px-4 py-2 text-sm text-white hover:bg-slate-800'}>{item}</button>)}
        </div>
        <p className="mb-4 text-sm text-slate-300" role="status">{visible.length} services found</p>
        <div className="grid gap-4 md:grid-cols-3">
          {visible.map(item => <article key={item.title} className="flex flex-col rounded-2xl border border-slate-700 bg-slate-900 p-6"><img src={item.image} alt="" loading="lazy" decoding="async" width={800} height={450} className="mb-5 aspect-video w-full rounded-xl bg-slate-800 object-cover" onError={e => { e.currentTarget.hidden = true; }} /><h3 className="text-xl font-semibold">{item.title}</h3><p className="mt-3 flex-1 text-slate-300">{item.description}</p><a href="#contact" className="mt-6 inline-flex self-start rounded-lg bg-white px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-100">Request a quote</a></article>)}
        </div>
        {visible.length === 0 && <p className="rounded-xl border border-slate-700 p-5">No matching services. Try a different search.</p>}
      </div>
    </section>
  );
}
