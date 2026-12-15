import { ArrowRight, Code2, Layers, Cloud } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-slate-950 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-950 via-slate-950 to-slate-900" />
      <div className="relative mx-auto grid min-h-[80vh] max-w-7xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-2 lg:px-12">
        <div>
          <p className="mb-6 text-sm font-semibold uppercase tracking-widest text-cyan-300">Vertex Web Solutions</p>
          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">Build better.<br/><span className="text-cyan-300">Grow digitally.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">Transform your vision into reality with elegant websites, web applications and scalable digital solutions for modern businesses.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="inline-flex items-center gap-3 rounded-xl bg-cyan-300 px-6 py-4 font-semibold text-slate-950 hover:bg-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Start your project <ArrowRight size={20}/></a>
            <a href="#portfolio" className="rounded-xl border border-slate-500 px-6 py-4 font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-white">View our work</a>
          </div>
        </div>
        <div className="rounded-3xl border border-slate-700 bg-slate-900 p-5 sm:p-8">
          <p className="mb-5 text-sm font-medium text-slate-300">Digital solutions</p>
          {[{icon:Code2,title:'Web development',description:'Websites and web applications'},{icon:Layers,title:'UI/UX design',description:'Thoughtful digital experiences'},{icon:Cloud,title:'Cloud solutions',description:'Scalable infrastructure'}].map(({icon:Icon,title,description})=>(
            <div key={title} className="mb-3 flex items-center gap-4 rounded-2xl border border-slate-700 bg-slate-950 p-5 last:mb-0">
              <div className="rounded-xl bg-slate-800 p-3 text-cyan-300"><Icon size={24} aria-hidden="true"/></div>
              <div><h2 className="font-semibold text-white">{title}</h2><p className="mt-1 text-sm text-slate-300">{description}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
