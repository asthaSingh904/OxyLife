import { useState, useMemo, useEffect } from 'react';
import { plantsData } from './data/plants';
import { Plant, UserPlant } from './types/plant';
import { PlantCard } from './components/PlantCard';
import { PlantDetail } from './components/PlantDetail';
import { AQIDashboard } from './components/AQIDashboard';
import { RecommendedPlants } from './components/RecommendedPlants';
import { PlantCare } from './components/PlantCare';
import { MyPlants } from './components/MyPlants';
import { OxyLifeLogo } from './components/OxyLifeLogo';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { UserProfile } from './components/UserProfile';
import { WelcomeScreen } from './components/WelcomeScreen';
import { Input } from './components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent } from './components/ui/card';
import { Search, Leaf, Wind, TrendingUp, Sprout, Home, Sparkles, Heart, Package, LogOut, Moon, Sun, Menu, X } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const [authScreen, setAuthScreen] = useState<'login' | 'signup'>('login');
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [currentScreen, setCurrentScreen] = useState<'plants' | 'aqi' | 'myplants' | 'recommended' | 'care'>('aqi');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'co2' | 'o2' | 'score'>('score');
  const [myPlants, setMyPlants] = useState<UserPlant[]>([]);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('oxylife-theme');
    return saved !== 'light';
  });
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem('oxylife-theme', newMode ? 'dark' : 'light');
    toast.success(newMode ? 'Dark mode enabled' : 'Light mode enabled');
  };

  // Check if user is already logged in on mount
  useEffect(() => {
    const authStatus = localStorage.getItem('oxylife-auth');
    const username = localStorage.getItem('oxylife-current-user');
    if (authStatus === 'true' && username) {
      setIsAuthenticated(true);
      setCurrentUser(username);
    }
  }, []);

  // Load user's plants from localStorage on mount
  useEffect(() => {
    if (isAuthenticated) {
      const saved = localStorage.getItem('oxylife-my-plants');
      if (saved) {
        try {
          setMyPlants(JSON.parse(saved));
        } catch (e) {
          console.error('Failed to load plants from localStorage', e);
        }
      }
    }
  }, [isAuthenticated]);

  // Save user's plants to localStorage whenever they change
  useEffect(() => {
    if (isAuthenticated) {
      localStorage.setItem('oxylife-my-plants', JSON.stringify(myPlants));
    }
  }, [myPlants, isAuthenticated]);

  const handleLoginSuccess = (username: string) => {
    setIsAuthenticated(true);
    setCurrentUser(username);
    localStorage.setItem('oxylife-auth', 'true');
    localStorage.setItem('oxylife-current-user', username);
    // Set theme to light mode on login
    setIsDarkMode(false);
    localStorage.setItem('oxylife-theme', 'light');
    // Set default screen to Plants
    setCurrentScreen('plants');
  };

  const handleSignupSuccess = (username: string) => {
    setIsAuthenticated(true);
    setCurrentUser(username);
    localStorage.setItem('oxylife-auth', 'true');
    localStorage.setItem('oxylife-current-user', username);
    // Set theme to light mode on signup
    setIsDarkMode(false);
    localStorage.setItem('oxylife-theme', 'light');
    // Set default screen to Plants
    setCurrentScreen('plants');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('oxylife-auth');
    localStorage.removeItem('oxylife-current-user');
    toast.success('Logged out successfully');
  };

  const addPlant = (plantId: string, quantity: number = 1) => {
    setMyPlants(prev => {
      const existing = prev.find(p => p.plantId === plantId);
      if (existing) {
        return prev.map(p => 
          p.plantId === plantId ? { ...p, quantity: p.quantity + quantity } : p
        );
      }
      return [...prev, { plantId, quantity }];
    });
  };

  const removePlant = (plantId: string) => {
    setMyPlants(prev => prev.filter(p => p.plantId !== plantId));
  };

  const updateQuantity = (plantId: string, quantity: number) => {
    if (quantity <= 0) {
      removePlant(plantId);
    } else {
      setMyPlants(prev => 
        prev.map(p => p.plantId === plantId ? { ...p, quantity } : p)
      );
    }
  };

  const filteredAndSortedPlants = useMemo(() => {
    let filtered = plantsData.filter(plant =>
      plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'co2':
          return b.co2AbsorbanceRate - a.co2AbsorbanceRate;
        case 'o2':
          return b.o2EmissionRate - a.o2EmissionRate;
        case 'score':
          return b.airPurificationScore - a.airPurificationScore;
        default:
          return 0;
      }
    });
  }, [searchQuery, sortBy]);

  const totalCO2Absorption = useMemo(() => 
    plantsData.reduce((sum, plant) => sum + plant.co2AbsorbanceRate, 0),
    []
  );

  const totalO2Emission = useMemo(() => 
    plantsData.reduce((sum, plant) => sum + plant.o2EmissionRate, 0),
    []
  );

  const averageScore = useMemo(() => 
    plantsData.reduce((sum, plant) => sum + plant.airPurificationScore, 0) / plantsData.length,
    []
  );

  // AQI data for health recommendations
  const aqiData = {
    value: 78,
    pollutants: [
      { name: 'PM2.5', value: 42, unit: 'µg/m³', limit: 60 },
      { name: 'PM10', value: 68, unit: 'µg/m³', limit: 100 },
      { name: 'O₃', value: 38, unit: 'ppb', limit: 80 },
      { name: 'NO₂', value: 28, unit: 'ppb', limit: 80 },
      { name: 'SO₂', value: 12, unit: 'ppb', limit: 80 },
      { name: 'CO', value: 0.8, unit: 'ppm', limit: 4 }
    ]
  };

  // Show authentication screens if not authenticated
  if (!isAuthenticated) {
    return (
      <>
        {authScreen === 'login' ? (
          <Login 
            onLoginSuccess={handleLoginSuccess} 
            onNavigateToSignup={() => setAuthScreen('signup')}
          />
        ) : (
          <Signup 
            onSignupSuccess={handleSignupSuccess}
            onNavigateToLogin={() => setAuthScreen('login')} 
          />
        )}
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      
      {selectedPlant && (
        <PlantDetail
          plant={selectedPlant}
          onClose={() => setSelectedPlant(null)}
        />
      )}

      {currentScreen === 'aqi' ? (
        <AQIDashboard 
          onNavigateToPlants={() => setCurrentScreen('plants')}
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleDarkMode}
          onLogout={handleLogout}
        />
      ) : currentScreen === 'care' ? (
        <PlantCare 
          myPlants={myPlants}
          onNavigateToMyPlants={() => setCurrentScreen('myplants')}
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleDarkMode}
          onLogout={handleLogout}
        />
      ) : currentScreen === 'myplants' ? (
        <MyPlants
          myPlants={myPlants}
          onAddPlant={addPlant}
          onRemovePlant={removePlant}
          onUpdateQuantity={updateQuantity}
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleDarkMode}
          onLogout={handleLogout}
        />
      ) : currentScreen === 'recommended' ? (
        <RecommendedPlants 
          onPlantClick={(plant) => setSelectedPlant(plant)}
          onNavigateToPlants={() => setCurrentScreen('plants')}
          isDarkMode={isDarkMode}
          onToggleDarkMode={toggleDarkMode}
          onLogout={handleLogout}
        />
      ) : (
        <div className={`min-h-screen ${isDarkMode ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-green-50 to-emerald-50'}`}>
          {/* Header */}
          <div className={`${isDarkMode ? 'bg-gradient-to-br from-slate-800 to-slate-900' : 'bg-gradient-to-br from-green-600 to-emerald-700'} text-white p-6 pb-8 mb-6 relative`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <OxyLifeLogo size={40} />
                <div>
                  <h1 className="text-white">OxyLife</h1>
                  <p className="text-sm text-white/90">Indoor Plant Air Monitor</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {/* Dark Mode Toggle */}
                <button
                  onClick={toggleDarkMode}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all duration-300 hover:scale-110"
                  title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>
                {/* Hamburger Menu */}
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="p-2 rounded-lg bg-white/20 hover:bg-white/30 transition-all duration-300 hover:scale-110"
                  title="Menu"
                >
                  {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>
            {currentUser && !currentUser.startsWith('google_') && (
              <p className="text-xs text-white/70 mt-2">Welcome, {currentUser}</p>
            )}
            
            {/* Dropdown Menu */}
            {isMenuOpen && (
              <div className="absolute right-6 top-20 bg-white rounded-lg shadow-lg overflow-hidden z-50 min-w-[160px]">
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-2 w-full px-4 py-3 text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Logout</span>
                </button>
              </div>
            )}
          </div>

          {/* Filters */}
          <div className="px-4 mb-6">
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">All Plants</TabsTrigger>
                <TabsTrigger value="easy">Easy Care</TabsTrigger>
                <TabsTrigger value="top">Top Rated</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="mt-4 space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search plants..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                
                <Select value={sortBy} onValueChange={(value: any) => setSortBy(value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="score">Air Purification Score</SelectItem>
                    <SelectItem value="co2">CO₂ Absorption</SelectItem>
                    <SelectItem value="o2">O₂ Production</SelectItem>
                    <SelectItem value="name">Name</SelectItem>
                  </SelectContent>
                </Select>

                <div className="grid gap-4 pb-20">
                  {filteredAndSortedPlants.map(plant => (
                    <PlantCard
                      key={plant.id}
                      plant={plant}
                      onClick={() => setSelectedPlant(plant)}
                    />
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="easy" className="mt-4 space-y-4">
                <div className="grid gap-4 pb-20">
                  {plantsData
                    .filter(plant => plant.difficulty === 'Easy')
                    .map(plant => (
                      <PlantCard
                        key={plant.id}
                        plant={plant}
                        onClick={() => setSelectedPlant(plant)}
                      />
                    ))}
                </div>
              </TabsContent>
              
              <TabsContent value="top" className="mt-4 space-y-4">
                <div className="grid gap-4 pb-20">
                  {plantsData
                    .filter(plant => plant.airPurificationScore >= 8)
                    .sort((a, b) => b.airPurificationScore - a.airPurificationScore)
                    .map(plant => (
                      <PlantCard
                        key={plant.id}
                        plant={plant}
                        onClick={() => setSelectedPlant(plant)}
                      />
                    ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      )}

      {/* Bottom Navigation - Hidden when viewing plant details */}
      {!selectedPlant && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 max-w-md mx-auto z-50">
          <div className="grid grid-cols-5 gap-0">
            <button
              onClick={() => setCurrentScreen('plants')}
              className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                currentScreen === 'plants' 
                  ? 'text-green-600' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Leaf className="w-5 h-5" />
              <span className="text-xs">Plants</span>
            </button>
            <button
              onClick={() => setCurrentScreen('recommended')}
              className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                currentScreen === 'recommended' 
                  ? 'text-green-600' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              <span className="text-xs">Picks</span>
            </button>
            <button
              onClick={() => setCurrentScreen('myplants')}
              className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                currentScreen === 'myplants' 
                  ? 'text-green-600' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Package className="w-5 h-5" />
              <span className="text-xs">My Plants</span>
            </button>
            <button
              onClick={() => setCurrentScreen('care')}
              className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                currentScreen === 'care' 
                  ? 'text-green-600' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Heart className="w-5 h-5" />
              <span className="text-xs">Care</span>
            </button>
            <button
              onClick={() => setCurrentScreen('aqi')}
              className={`flex flex-col items-center gap-1 py-3 transition-colors ${
                currentScreen === 'aqi' 
                  ? 'text-green-600' 
                  : 'text-slate-400 hover:text-slate-600'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="text-xs">AQI</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}