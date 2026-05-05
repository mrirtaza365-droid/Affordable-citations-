export default function Pricing() {
  const packages = [
    { name: "Starter (50 Sites)", price: "$5", popular: false },
    { name: "Basic (100 Sites)", price: "$10", popular: false },
    { name: "Standard (200 Sites)", price: "$20", popular: true },
    { name: "Premium (300 Sites)", price: "$30", popular: false }
  ];

  return (
    <section id="pricing" className="bg-soft-navy border border-white/5 rounded-lg p-4 md:p-6 flex flex-col gap-2.5">
      <h3 className="m-0 mb-2 text-base text-gold font-bold">Pricing Packages</h3>
      
      {packages.map((pkg, i) => (
        <div 
          key={i} 
          className={`bg-white text-navy p-2.5 px-3.5 rounded-md flex justify-between items-center relative ${
            pkg.popular ? 'border-2 border-gold scale-[1.02] md:scale-105 z-10 my-1 shadow-lg' : ''
          }`}
        >
          <div>
            <b className="text-lg leading-none block">{pkg.price}</b>
            <span className="text-[11px] text-[#555] font-medium leading-tight">{pkg.name}</span>
            {pkg.popular && (
              <small className="block text-gold font-bold text-[9px] mt-0.5 tracking-wider">MOST POPULAR</small>
            )}
          </div>
          <a 
            href="https://fiverr.com/hannah_jasminee" 
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[10px] font-bold text-white px-2.5 py-1.5 rounded transition-transform hover:scale-105 ${pkg.popular ? 'bg-gold' : 'bg-navy'}`}
          >
            Order
          </a>
        </div>
      ))}
      
      <p className="text-[9px] text-gray text-center mt-2 uppercase tracking-wide">
        All orders placed securely via Fiverr
      </p>
    </section>
  );
}
