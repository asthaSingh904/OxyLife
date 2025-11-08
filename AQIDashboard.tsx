import { Heart, Wind, Activity, TrendingUp, TrendingDown, Moon, Sun, Menu, X, LogOut } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { OxyLifeLogo } from './OxyLifeLogo';
import { useState } from 'react';

interface AQIData {
  value: number;
  category: string;
  color: string;
  description: string;
  recommendations: string[];
}

interface AQIDashboardProps {
  onNavigateToPlants?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  onLogout?: () => void;
}

const getAQIData = (aqi: number): AQIData => {
  if (aqi <= 50) {
    return {
      value: aqi,
      category: 'Good',
      color: '#10b981',
      description: 'Air quality is satisfactory, and air pollution poses little or no risk.',
      recommendations: [
        'Enjoy outdoor activities',
        'Perfect time for morning walks',
        'Windows can be kept open for fresh air'
      ]
    };
  } else if (aqi <= 100) {
    return {
      value: aqi,
      category: 'Moderate',
      color: '#f59e0b',
      description: 'Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.',
      recommendations: [
        'Unusually sensitive people should consider limiting prolonged outdoor activities',
        'Indoor plants can help improve air quality',
        'Keep windows closed during high traffic hours'
      ]
    };
  } else if (aqi <= 150) {
    return {
      value: aqi,
      category: 'Unhealthy for Sensitive Groups',
      color: '#f97316',
      description: 'Members of sensitive groups may experience health effects. The general public is less likely to be affected.',
      recommendations: [
        'Sensitive groups should limit outdoor activities',
        'Use air purifiers indoors',
        'Consider adding more indoor plants'
      ]
    };
  } else if (aqi <= 200) {
    return {
      value: aqi,
      category: 'Unhealthy',
      color: '#ef4444',
      description: 'Some members of the general public may experience health effects; members of sensitive groups may experience more serious health effects.',
      recommendations: [
        'Everyone should limit prolonged outdoor activities',
        'Wear masks when going outside',
        'Keep indoor air purified with plants'
      ]
    };
  } else if (aqi <= 300) {
    return {
      value: aqi,
      category: 'Very Unhealthy',
      color: '#9333ea',
      description: 'Health alert: The risk of health effects is increased for everyone.',
      recommendations: [
        'Avoid outdoor activities',
        'Keep windows and doors closed',
        'Use air purifiers and indoor plants'
      ]
    };
  } else {
    return {
      value: aqi,
      category: 'Hazardous',
      color: '#7f1d1d',
      description: 'Health warning of emergency conditions: everyone is more likely to be affected.',
      recommendations: [
        'Stay indoors at all times',
        'Use N95 masks if you must go out',
        'Maximize indoor air purification'
      ]
    };
  }
};

const getAQIGradient = (aqi: number) => {
  if (aqi <= 50) {
    return 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
  } else if (aqi <= 100) {
    return 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
  } else if (aqi <= 150) {
    return 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)';
  } else if (aqi <= 200) {
    return 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
  } else if (aqi <= 300) {
    return 'linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)';
  } else {
    return 'linear-gradient(135deg, #991b1b 0%, #7f1d1d 100%)';
  }
};

const getAQIBackgroundGradient = (aqi: number) => {
  if (aqi <= 50) {
    return 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)';
  } else if (aqi <= 100) {
    return 'linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%)';
  } else if (aqi <= 150) {
    return 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)';
  } else if (aqi <= 200) {
    return 'linear-gradient(135deg, #fef2f2 0%, #fecaca 100%)';
  } else if (aqi <= 300) {
    return 'linear-gradient(135deg, #faf5ff 0%, #e9d5ff 100%)';
  } else {
    return 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)';
  }
};

export function AQIDashboard({ onNavigateToPlants, isDarkMode = false, onToggleDarkMode, onLogout }: AQIDashboardProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Mock AQI data - in real app, this would come from an API
  const currentAQI = 78;
  const aqiData = getAQIData(currentAQI);
  
  // Pollutant data
  const pollutants = [
    { name: 'PM2.5', value: 45, unit: 'µg/m³', status: 'moderate', percentage: 65 },
    { name: 'PM10', value: 82, unit: 'µg/m³', status: 'moderate', percentage: 55 },
    { name: 'O₃', value: 38, unit: 'ppb', status: 'good', percentage: 45 },
    { name: 'NO₂', value: 28, unit: 'ppb', status: 'good', percentage: 35 },
    { name: 'SO₂', value: 12, unit: 'ppb', status: 'good', percentage: 25 },
    { name: 'CO', value: 0.8, unit: 'ppm', status: 'good', percentage: 20 }
  ];

  const pollutantChartData = pollutants.map(p => ({
    name: p.name,
    value: p.value,
    percentage: p.percentage
  }));

  // Historical trend data
  const trendData = [
    { time: '6 AM', aqi: 65 },
    { time: '9 AM', aqi: 72 },
    { time: '12 PM', aqi: 85 },
    { time: '3 PM', aqi: 78 },
    { time: '6 PM', aqi: 92 },
    { time: 'Now', aqi: currentAQI }
  ];

  const getPollutantColor = (status: string) => {
    switch (status) {
      case 'good': return '#10b981';
      case 'moderate': return '#f59e0b';
      case 'unhealthy': return '#ef4444';
      default: return '#6b7280';
    }
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gradient-to-br from-slate-900 to-slate-800' : ''}`} style={!isDarkMode ? { background: getAQIBackgroundGradient(currentAQI) } : undefined}>
      {/* Header */}
      <div className={`${isDarkMode ? 'bg-slate-800/80' : 'bg-white/80'} backdrop-blur-lg border-b ${isDarkMode ? 'border-slate-700/60' : 'border-white/20'} p-6 relative`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <OxyLifeLogo size={36} />
            <div>
              <h1 className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Air Quality Index</h1>
              <p className={`text-sm ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>Kolkata, West Bengal</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onToggleDarkMode && (
              <button
                onClick={onToggleDarkMode}
                className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-700/60 hover:bg-slate-700/80 border-slate-600' : 'bg-white/60 hover:bg-white/80 border-slate-200'} transition-all duration-300 hover:scale-110 border`}
                title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-teal-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
              </button>
            )}
            {/* Hamburger Menu */}
            {onLogout && (
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`p-2 rounded-lg ${isDarkMode ? 'bg-slate-700/60 hover:bg-slate-700/80 border-slate-600' : 'bg-white/60 hover:bg-white/80 border-slate-200'} transition-all duration-300 hover:scale-110 border`}
                title="Menu"
              >
                {isMenuOpen ? <X className="w-5 h-5 text-teal-400" /> : <Menu className="w-5 h-5 ${isDarkMode ? 'text-teal-400' : 'text-slate-700'}" />}
              </button>
            )}
          </div>
        </div>
        
        {/* Dropdown Menu */}
        {isMenuOpen && onLogout && (
          <div className={`absolute right-6 top-20 ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-lg shadow-lg overflow-hidden z-50 min-w-[160px] border`}>
            <button
              onClick={() => {
                onLogout();
                setIsMenuOpen(false);
              }}
              className={`flex items-center gap-2 w-full px-4 py-3 ${isDarkMode ? 'text-slate-200 hover:bg-slate-700' : 'text-slate-700 hover:bg-slate-50'} transition-colors`}
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        )}
      </div>

      <div className="p-6 space-y-6 pb-24">{/* Added pb-24 for bottom nav spacing */}
        {/* Large Circular AQI Indicator */}
        <div className={`${isDarkMode ? 'bg-slate-800/90 border-slate-700/60' : 'bg-white/90 border-white/40'} backdrop-blur-xl rounded-3xl p-8 shadow-xl border`}>
          <div className="flex flex-col items-center">
            <div className="relative w-72 h-72 mb-6">
              {/* Outer glow ring */}
              <div 
                className="absolute inset-0 rounded-full opacity-20 blur-2xl"
                style={{ background: getAQIGradient(currentAQI) }}
              />
              
              {/* Background decorative circles */}
              <div className={`absolute inset-8 rounded-full ${isDarkMode ? 'bg-gradient-to-br from-slate-700 to-slate-800' : 'bg-gradient-to-br from-slate-50 to-slate-100'}`} />
              
              {/* Circular progress */}
              <svg className="w-full h-full transform -rotate-90 relative z-10">
                <defs>
                  <linearGradient id="aqiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={aqiData.color} stopOpacity="1" />
                    <stop offset="100%" stopColor={aqiData.color} stopOpacity="0.6" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                
                {/* Background track */}
                <circle
                  cx="144"
                  cy="144"
                  r="120"
                  stroke={isDarkMode ? '#334155' : '#e2e8f0'}
                  strokeWidth="24"
                  fill="none"
                />
                
                {/* Inner track for depth */}
                <circle
                  cx="144"
                  cy="144"
                  r="120"
                  stroke={isDarkMode ? '#475569' : '#f1f5f9'}
                  strokeWidth="16"
                  fill="none"
                />
                
                {/* Progress arc with gradient */}
                <circle
                  cx="144"
                  cy="144"
                  r="120"
                  stroke="url(#aqiGradient)"
                  strokeWidth="24"
                  fill="none"
                  strokeDasharray={`${(aqiData.value / 500) * 754} 754`}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                  filter="url(#glow)"
                  style={{ 
                    boxShadow: `0 0 30px ${aqiData.color}40`
                  }}
                />
              </svg>
              
              {/* Center content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div 
                  className="text-7xl mb-1 transition-all duration-500"
                  style={{ 
                    background: getAQIGradient(currentAQI),
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {aqiData.value}
                </div>
                <div className={`${isDarkMode ? 'text-slate-500' : 'text-slate-400'} text-sm tracking-wider uppercase`}>AQI</div>
                <div className="mt-2 w-16 h-1 rounded-full" style={{ background: getAQIGradient(currentAQI) }} />
              </div>
            </div>

            <div 
              className="px-8 py-3 rounded-full text-white mb-4 shadow-lg"
              style={{ background: getAQIGradient(currentAQI) }}
            >
              {aqiData.category}
            </div>

            <p className={`text-center ${isDarkMode ? 'text-slate-300' : 'text-slate-600'} max-w-md leading-relaxed`}>
              {aqiData.description}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className={`${isDarkMode ? 'bg-slate-800/90 border-slate-700/60' : 'bg-white/90 border-white/40'} backdrop-blur-xl rounded-2xl p-4 shadow-lg border`}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} uppercase tracking-wide`}>vs Yesterday</div>
                <div className="text-green-600">-12% Better</div>
              </div>
            </div>
          </div>

          <div className={`${isDarkMode ? 'bg-slate-800/90 border-slate-700/60' : 'bg-white/90 border-white/40'} backdrop-blur-xl rounded-2xl p-4 shadow-lg border`}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center shadow-lg">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} uppercase tracking-wide`}>Dominant</div>
                <div className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>PM2.5</div>
              </div>
            </div>
          </div>
        </div>

        {/* Pollutant Breakdown */}
        <div className={`${isDarkMode ? 'bg-slate-800/90 border-slate-700/60' : 'bg-white/90 border-white/40'} backdrop-blur-xl rounded-3xl p-6 shadow-lg border`}>
          <h2 className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Pollutant Breakdown</h2>
          
          <div className="space-y-4 mb-6 mt-4">
            {pollutants.map((pollutant) => (
              <div key={pollutant.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: getPollutantColor(pollutant.status) }}
                    />
                    <span className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>{pollutant.name}</span>
                  </div>
                  <div className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>
                    {pollutant.value} {pollutant.unit}
                  </div>
                </div>
                <div className={`w-full ${isDarkMode ? 'bg-slate-700' : 'bg-slate-100'} rounded-full h-2.5 overflow-hidden`}>
                  <div 
                    className="h-2.5 rounded-full transition-all duration-500 shadow-sm"
                    style={{ 
                      width: `${pollutant.percentage}%`,
                      background: `linear-gradient(90deg, ${getPollutantColor(pollutant.status)}dd 0%, ${getPollutantColor(pollutant.status)} 100%)`
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bar Chart */}
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pollutantChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#475569' : '#e5e7eb'} />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: isDarkMode ? '#475569' : '#e5e7eb' }}
                />
                <YAxis 
                  tick={{ fill: isDarkMode ? '#94a3b8' : '#64748b', fontSize: 12 }}
                  axisLine={{ stroke: isDarkMode ? '#475569' : '#e5e7eb' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: isDarkMode ? '#1e293b' : 'white',
                    border: isDarkMode ? '1px solid #475569' : '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px',
                    color: isDarkMode ? '#e2e8f0' : '#0f172a'
                  }}
                />
                <Bar 
                  dataKey="percentage" 
                  fill="#3b82f6"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Health Recommendations */}
        <div className={`${isDarkMode ? 'bg-slate-800/90 border-slate-700/60' : 'bg-white/90 border-white/40'} backdrop-blur-xl rounded-3xl p-6 shadow-lg border`}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center shadow-lg">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <h2 className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Health Recommendations</h2>
          </div>
          
          <div className="space-y-3">
            {aqiData.recommendations.map((recommendation, index) => (
              <div key={index} className={`flex items-start gap-3 p-3 rounded-xl ${isDarkMode ? 'bg-slate-700/50 hover:bg-slate-700/70' : 'bg-slate-50/50 hover:bg-slate-100/50'} transition-colors`}>
                <div 
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 text-white shadow-sm"
                  style={{ background: getAQIGradient(currentAQI) }}
                >
                  <span className="text-xs">{index + 1}</span>
                </div>
                <p className={isDarkMode ? 'text-slate-200' : 'text-slate-700'}>{recommendation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Plant Suggestion CTA */}
        <div 
          className="rounded-3xl p-6 shadow-xl relative overflow-hidden border border-white/40"
          style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' }}
        >
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-white/30 backdrop-blur flex items-center justify-center shadow-lg">
                <Wind className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white">Improve Your Indoor Air</h3>
            </div>
            <p className="text-white/95 mb-5 leading-relaxed">
              Based on current AQI levels, we recommend adding more air-purifying plants to your home.
            </p>
            <button 
              className="bg-white text-green-600 px-8 py-3 rounded-full hover:bg-white/90 hover:shadow-lg transition-all duration-200 shadow-md"
              onClick={onNavigateToPlants}
            >
              Browse Plants
            </button>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-xl" />
          <div className="absolute right-8 top-8 w-20 h-20 bg-white/5 rounded-full" />
        </div>
      </div>
    </div>
  );
}