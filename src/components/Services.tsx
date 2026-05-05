export default function Services() {
  const services = [
    { icon: "📍", title: "Citation Building", desc: "Manual submissions to top directories" },
    { icon: "⚖️", title: "NAP Audit", desc: "Fix incorrect or duplicate listings" },
    { icon: "⭐", title: "Yelp Opti", desc: "Expert setup and management" },
    { icon: "🗺️", title: "GMB Setup", desc: "Complete GMB optimization" }
  ];

  return (
    <section id="services" className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {services.map((svc, i) => (
        <div key={i} className="bg-white/5 p-3 rounded-md text-center border border-white/5 hover:bg-white/10 transition-colors">
          <div className="text-gold text-xl mb-2">{svc.icon}</div>
          <h4 className="m-0 mb-1 text-[13px] text-white font-bold">{svc.title}</h4>
          <p className="m-0 text-[10px] text-gray leading-snug">{svc.desc}</p>
        </div>
      ))}
    </section>
  );
}
