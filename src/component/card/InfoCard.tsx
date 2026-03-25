type InfoCardProps = {
  title: string;
  category: string;
  description: string;
  image: string;
  badges: string[];
  onClick?: () => void;
};

export default function InfoCard(tool : InfoCardProps) {
  return (
    <div className="group bg-surface-container-lowest rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2">
      
      <div className="h-56 w-full overflow-hidden bg-surface-container-low">
        <img
          alt={tool.title}
          src={tool.image}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-on-surface tracking-tight">
            {tool.title}
          </h3>

          <span className="bg-primary-container/20 text-primary text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
            {tool.category}
          </span>
        </div>

        <p className="text-on-surface-variant font-body mb-8 leading-relaxed">
          {tool.description}
        </p>

        <div className="flex items-center justify-between">
          
          <div className="flex gap-2">
            {tool.badges.map((icon, index) => (
              <span
                key={index}
                className="material-symbols-outlined text-primary text-lg"
                data-weight="fill"
              >
                {icon}
              </span>
            ))}
          </div>

          {/* Button */}
          <button
            onClick={tool.onClick}
            className="bg-surface-container-high text-primary px-6 py-2 rounded-full text-sm font-bold hover:bg-primary hover:text-on-primary transition-all"
          >
            Try Now
          </button>
        </div>
      </div>
    </div>
  );
}