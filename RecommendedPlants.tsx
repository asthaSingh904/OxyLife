import { useState } from 'react';
import { Star, Droplet, Sun, Moon, Sparkles, ChevronRight, Wind, Leaf, TrendingUp, Menu, X, LogOut } from 'lucide-react';
import { Plant } from '../types/plant';
import { plantsData } from '../data/plants';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { OxyLifeLogo } from './OxyLifeLogo';

interface RecommendedPlantsProps {
  onPlantClick: (plant: Plant) => void;
  onNavigateToPlants?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  onLogout?: () => void;
}

interface PlantRecommendation {
  category: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  plants: Plant[];
}

export function RecommendedPlants({ onPlantClick, onNavigateToPlants, isDarkMode = false, onToggleDarkMode, onLogout }: RecommendedPlantsProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Get top air purifying plants
  const topAirPurifiers = plantsData
    .filter(p => p.airPurificationScore >= 8)
    .sort((a, b) => b.airPurificationScore - a.airPurificationScore)
    .slice(0, 5);

  // Get bedroom plants (night oxygen producers)
  const bedroomPlants = plantsData
    .filter(p => p.benefits.some(b => 
      b.toLowerCase().includes('night') || 
      b.toLowerCase().includes('oxygen 20 hours') ||
      p.name.toLowerCase().includes('snake') ||
      p.name.toLowerCase().includes('aloe')
    ))
    .slice(0, 5);

  // Get easy care high performers
  const easyCareHighPerformers = plantsData
    .filter(p => p.difficulty === 'Easy' && p.airPurificationScore >= 7)
    .sort((a, b) => b.airPurificationScore - a.airPurificationScore)
    .slice(0, 5);

  // Get low light plants
  const lowLightPlants = plantsData
    .filter(p => p.lightRequirement === 'Low' && p.airPurificationScore >= 7)
    .sort((a, b) => b.airPurificationScore - a.airPurificationScore)
    .slice(0, 5);

  // Get popular Indian plants
  const indianFavorites = plantsData
    .filter(p => 
      p.benefits.some(b => 
        b.toLowerCase().includes('india') || 
        b.toLowerCase().includes('popular in india')
      ) && p.airPurificationScore >= 7
    )
    .slice(0, 5);

  const recommendations: PlantRecommendation[] = [
    {
      category: 'top-purifiers',
      title: 'Top Air Purifiers',
      description: 'Highest rated plants for removing toxins and producing oxygen',
      icon: <Sparkles className="w-5 h-5" />,
      color: '#10b981',
      bgColor: '#ecfdf5',
      plants: topAirPurifiers
    },
    {
      category: 'bedroom',
      title: 'Perfect for Bedrooms',
      description: 'Plants that release oxygen at night for better sleep',
      icon: <Moon className="w-5 h-5" />,
      color: '#8b5cf6',
      bgColor: '#f5f3ff',
      plants: bedroomPlants
    },
    {
      category: 'easy-care',
      title: 'Easy Care Champions',
      description: 'Low maintenance plants with excellent air purification',
      icon: <Star className="w-5 h-5" />,
      color: '#f59e0b',
      bgColor: '#fffbeb',
      plants: easyCareHighPerformers
    },
    {
      category: 'low-light',
      title: 'Low Light Warriors',
      description: 'Thrive in dim conditions while cleaning your air',
      icon: <Sun className="w-5 h-5" />,
      color: '#3b82f6',
      bgColor: '#eff6ff',
      plants: lowLightPlants
    },
    {
      category: 'indian',
      title: 'Indian Favorites',
      description: 'Popular plants perfect for Indian homes and climate',
      icon: <Leaf className="w-5 h-5" />,
      color: '#ec4899',
      bgColor: '#fdf2f8',
      plants: indianFavorites
    }
  ];

  const getDifficultyBadge = (difficulty: string) => {
    const colors = {
      Easy: 'bg-green-100 text-green-700',
      Medium: 'bg-amber-100 text-amber-700',
      Hard: 'bg-red-100 text-red-700'
    };
    return colors[difficulty as keyof typeof colors] || colors.Easy;
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-green-50 to-emerald-50'}`}>
      {/* Header */}
      <div className={`${isDarkMode ? 'bg-gradient-to-br from-slate-800 to-slate-900' : 'bg-gradient-to-br from-green-600 to-emerald-700'} text-white p-6 pb-8 relative`}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <OxyLifeLogo size={40} />
            <div>
              <h1 className="text-white">Recommended Plants</h1>
              <p className="text-sm text-white/90">Curated for your air quality needs</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {onToggleDarkMode && (
              <button
                className={`${isDarkMode ? 'bg-slate-700/60 hover:bg-slate-700/80 border-slate-600' : 'bg-white/10 hover:bg-white/20'} px-3 py-2 rounded-lg transition-all duration-300 hover:scale-110 border`}
                onClick={onToggleDarkMode}
                title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? <Sun className="w-5 h-5 text-teal-400" /> : <Moon className="w-5 h-5 text-white" />}
              </button>
            )}
            {/* Hamburger Menu */}
            {onLogout && (
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`${isDarkMode ? 'bg-slate-700/60 hover:bg-slate-700/80 border-slate-600' : 'bg-white/10 hover:bg-white/20'} px-3 py-2 rounded-lg transition-all duration-300 hover:scale-110 border`}
                title="Menu"
              >
                {isMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className={`w-5 h-5 ${isDarkMode ? 'text-teal-400' : 'text-white'}`} />}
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

        {/* AQI Banner */}
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 mt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-xs mb-1">Current AQI in Kolkata</p>
              <div className="flex items-center gap-2">
                <span className="text-2xl">78</span>
                <span className="text-sm bg-amber-400 text-amber-900 px-2 py-0.5 rounded-full">
                  Moderate
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white/80 text-xs">Recommendation</p>
              <p className="text-sm">Add 3-5 plants</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 pb-24 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm relative z-10">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mb-2">
              <Wind className="w-4 h-4 text-green-600" />
            </div>
            <p className="text-xs text-slate-600 mb-1">Plants</p>
            <p className="text-slate-900">{plantsData.length}</p>
          </div>
          
          <div className="bg-white rounded-2xl p-4 shadow-sm relative z-10">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mb-2">
              <Star className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-xs text-slate-600 mb-1">Top Rated</p>
            <p className="text-slate-900">{topAirPurifiers.length}</p>
          </div>
          
          <div className="bg-white rounded-2xl p-4 shadow-sm relative z-10">
            <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center mb-2">
              <Leaf className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-xs text-slate-600 mb-1">Easy Care</p>
            <p className="text-slate-900">{easyCareHighPerformers.length}+</p>
          </div>
        </div>

        {/* Recommendation Categories */}
        {recommendations.map((recommendation) => (
          <div key={recommendation.category} className="space-y-3">
            {/* Category Header */}
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ 
                  backgroundColor: recommendation.bgColor,
                  color: recommendation.color 
                }}
              >
                {recommendation.icon}
              </div>
              <div className="flex-1">
                <h2 className="text-slate-900">{recommendation.title}</h2>
                <p className="text-xs text-slate-600">{recommendation.description}</p>
              </div>
            </div>

            {/* Horizontal Scroll Cards */}
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
              {recommendation.plants.map((plant) => (
                <div
                  key={plant.id}
                  onClick={() => onPlantClick(plant)}
                  className="flex-shrink-0 w-40 bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                >
                  <div className="relative h-40">
                    <ImageWithFallback
                      src={plant.imageUrl}
                      alt={plant.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span className="text-xs">{plant.airPurificationScore}</span>
                    </div>
                  </div>
                  
                  <div className="p-3">
                    <h3 className="text-sm text-slate-900 mb-1 line-clamp-1">
                      {plant.name}
                    </h3>
                    <p className="text-xs text-slate-500 mb-2 line-clamp-1">
                      {plant.scientificName}
                    </p>
                    
                    <div className="space-y-1.5 mb-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">CO₂</span>
                        <span className="text-slate-900">{plant.co2AbsorbanceRate}g</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-600">O₂</span>
                        <span className="text-slate-900">{plant.o2EmissionRate}g</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${getDifficultyBadge(plant.difficulty)}`}>
                        {plant.difficulty}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {plant.lightRequirement === 'Low' && (
                          <div className="w-4 h-4 rounded bg-slate-100 flex items-center justify-center">
                            <Moon className="w-2.5 h-2.5 text-slate-600" />
                          </div>
                        )}
                        {plant.lightRequirement === 'High' && (
                          <div className="w-4 h-4 rounded bg-amber-100 flex items-center justify-center">
                            <Sun className="w-2.5 h-2.5 text-amber-600" />
                          </div>
                        )}
                        {plant.waterRequirement === 'Low' && (
                          <div className="w-4 h-4 rounded bg-blue-100 flex items-center justify-center">
                            <Droplet className="w-2.5 h-2.5 text-blue-600" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* View All Card */}
              <div
                onClick={onNavigateToPlants}
                className="flex-shrink-0 w-32 bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-shadow flex items-center justify-center"
                style={{ borderColor: recommendation.color, borderWidth: 2 }}
              >
                <div className="text-center p-4">
                  <div 
                    className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center"
                    style={{ backgroundColor: recommendation.bgColor }}
                  >
                    <ChevronRight className="w-5 h-5" style={{ color: recommendation.color }} />
                  </div>
                  <p className="text-xs" style={{ color: recommendation.color }}>
                    View All
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Why These Plants Section */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <h2 className="text-slate-900 mb-4">Why These Plants?</h2>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                <Wind className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="text-sm text-slate-900 mb-1">High CO₂ Absorption</h3>
                <p className="text-xs text-slate-600">
                  These plants absorb 15-30g of CO₂ per day, significantly reducing indoor carbon dioxide levels.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-sm text-slate-900 mb-1">Excellent O₂ Production</h3>
                <p className="text-xs text-slate-600">
                  Generate 10-20g of fresh oxygen daily, improving air quality and breathing comfort.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="text-sm text-slate-900 mb-1">Toxin Removal</h3>
                <p className="text-xs text-slate-600">
                  Proven to remove formaldehyde, benzene, and other harmful chemicals from indoor air.
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                <Star className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <h3 className="text-sm text-slate-900 mb-1">Indian Climate Adapted</h3>
                <p className="text-xs text-slate-600">
                  Selected plants thrive in Indian conditions with varying humidity and temperature.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expert Tip */}
        <div 
          className="rounded-3xl p-6 shadow-sm relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' }}
        >
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-white">Expert Tip</h3>
            </div>
            <p className="text-white/90 text-sm">
              For a 100 sq ft room with AQI 78, we recommend placing 2-3 high-rated air purifying plants. 
              Combine night oxygen producers like Snake Plant with daytime purifiers for 24-hour fresh air.
            </p>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-white/10 rounded-full" />
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full" />
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .line-clamp-1 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
        }
      `}</style>
    </div>
  );
}