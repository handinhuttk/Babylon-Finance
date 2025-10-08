import React from 'react';

const Sidebar: React.FC = () => {
    const navItems = ['Painel', 'Carteira', 'Histórico', 'Configurações'];

    return (
        <aside className="w-[250px] bg-[#1a1f2e] p-6 flex-shrink-0 flex-col hidden md:flex">
            <div className="mb-12">
                <h1 className="text-white text-2xl font-bold">
                    Babylon<sup className="text-xs top-[-0.6em]">&reg;</sup>
                </h1>
                <p className="text-[#8898aa] text-sm tracking-widest -mt-1">
                    Finance
                </p>
            </div>
            <nav>
                <ul>
                    {navItems.map((item) => (
                        <li key={item} className="mb-4">
                            <a href="#" className={`block p-3 rounded-md text-sm transition-colors ${
                                item === 'Painel' 
                                ? 'bg-gray-900/50 text-white font-semibold shadow-inner' 
                                : 'text-[#8898aa] hover:bg-gray-700/50 hover:text-white'
                            }`}>
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

interface MetricCardProps {
  title: string;
  value: string;
  valueColor?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, valueColor = 'text-white' }) => {
  return (
    <div className="bg-[#1a1f2e] p-5 rounded-lg shadow-lg">
      <p className="text-sm text-[#8898aa] mb-2">{title}</p>
      <h3 className={`text-2xl lg:text-3xl font-bold ${valueColor}`}>{value}</h3>
    </div>
  );
};

const EvolutionChart: React.FC = () => {
    return (
        <div className="bg-[#1a1f2e] p-6 rounded-lg shadow-lg">
            <div className="flex flex-wrap justify-between items-center mb-4 gap-4">
                <h2 className="text-white font-semibold text-lg">Evolução de Ganhos e Perdas</h2>
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-[#10b981] rounded-sm"></div>
                        <span className="text-sm text-gray-400">Gain</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-[#ef4444] rounded-sm"></div>
                        <span className="text-sm text-gray-400">Loss</span>
                    </div>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 cursor-pointer hover:text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>
            <div className="h-[300px] relative">
                <svg className="w-full h-full" viewBox="0 0 500 300" preserveAspectRatio="none">
                    {/* Grid lines */}
                    {[0, 20, 40, 60, 80, 100, 120, 140].map((y, i) => (
                        <line
                            key={y}
                            x1="0"
                            y1={280 - (i * 35)}
                            x2="500"
                            y2={280 - (i * 35)}
                            stroke="#2d3748"
                            strokeWidth="1"
                        />
                    ))}
                    {/* Gain Line */}
                    <polyline fill="none" stroke="#10b981" strokeWidth="3" points="50,200 150,150 250,180 450,100" />
                    <circle cx="50" cy="200" r="4" fill="#10b981" stroke="#1a1f2e" strokeWidth="2" />
                    <circle cx="150" cy="150" r="4" fill="#10b981" stroke="#1a1f2e" strokeWidth="2" />
                    <circle cx="250" cy="180" r="4" fill="#10b981" stroke="#1a1f2e" strokeWidth="2" />
                    <circle cx="450" cy="100" r="4" fill="#10b981" stroke="#1a1f2e" strokeWidth="2" />
                    {/* Loss Line */}
                    <polyline fill="none" stroke="#ef4444" strokeWidth="3" points="50,80 150,120 250,50 450,150" />
                    <circle cx="50" cy="80" r="4" fill="#ef4444" stroke="#1a1f2e" strokeWidth="2" />
                    <circle cx="150" cy="120" r="4" fill="#ef4444" stroke="#1a1f2e" strokeWidth="2" />
                    <circle cx="250" cy="50" r="4" fill="#ef4444" stroke="#1a1f2e" strokeWidth="2" />
                    <circle cx="450" cy="150" r="4" fill="#ef4444" stroke="#1a1f2e" strokeWidth="2" />
                </svg>
                 <div className="absolute -bottom-4 w-full flex justify-between px-10 text-xs text-gray-500">
                    <span>2025-SEPTEMBER</span>
                    <span>2025-OCTOBER</span>
                </div>
            </div>
        </div>
    );
};

const Dashboard: React.FC = () => {
  const metrics = [
    { title: 'Capital Total', value: '$10,000.00', color: 'text-white' },
    { title: 'Capital Investido', value: '$7,500.00', color: 'text-white' },
    { title: 'Margem de Lucro (%)', value: '+4.5%', color: 'text-[#10b981]' },
    { title: 'Margem de Lucro ($)', value: '+$337.50', color: 'text-[#10b981]' },
    { title: 'Total Ganho ($)', value: '+$450.00', color: 'text-[#10b981]' },
    { title: 'Saldo Disponível', value: '$2,500.00', color: 'text-white' },
  ];

  return (
    <div className="flex min-h-screen bg-[#0d1117] text-gray-300 font-sans">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white">Painel (Geral)</h1>
              <p className="text-sm text-gray-400 mt-1">Filtrar lançamentos</p>
            </div>
             <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                MG
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {metrics.map((metric) => (
              <MetricCard key={metric.title} title={metric.title} value={metric.value} valueColor={metric.color} />
            ))}
          </div>

          <EvolutionChart />
        </main>
        <footer className="text-center p-4 text-xs text-[#6b7280]">
            <p>© 2000 - 2025 Babylon Finance</p>
        </footer>
      </div>
    </div>
  );
};

export default Dashboard;