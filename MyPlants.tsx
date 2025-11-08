import { useState } from 'react';
import { Plus, Minus, X, Leaf, TrendingUp, Moon, Sun, Menu, LogOut } from 'lucide-react';
import { UserPlant } from '../types/plant';
import { plantsData } from '../data/plants';
import { OxyLifeLogo } from './OxyLifeLogo';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from './ui/dialog';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Button } from './ui/button';
import { Label } from './ui/label';

interface MyPlantsProps {
  myPlants: UserPlant[];
  onAddPlant: (plantId: string, quantity: number) => void;
  onRemovePlant: (plantId: string) => void;
  onUpdateQuantity: (plantId: string, quantity: number) => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  onLogout?: () => void;
}

export function MyPlants({ myPlants, onAddPlant, onRemovePlant, onUpdateQuantity, isDarkMode = false, onToggleDarkMode, onLogout }: MyPlantsProps) {
  const [addPlantDialogOpen, setAddPlantDialogOpen] = useState(false);
  const [quantityDialogOpen, setQuantityDialogOpen] = useState(false);
  const [selectedPlantId, setSelectedPlantId] = useState<string | null>(null);
  const [quantity, setQuantity] = useState('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Calculate total impact of user's plants
  const myPlantsImpact = myPlants.reduce((acc, userPlant) => {
    const plant = plantsData.find(p => p.id === userPlant.plantId);
    if (plant) {
      return {
        totalCO2: acc.totalCO2 + (plant.co2AbsorbanceRate * userPlant.quantity),
        totalO2: acc.totalO2 + (plant.o2EmissionRate * userPlant.quantity),
        avgScore: acc.avgScore + plant.airPurificationScore,
        totalPlants: acc.totalPlants + userPlant.quantity
      };
    }
    return acc;
  }, { totalCO2: 0, totalO2: 0, avgScore: 0, totalPlants: 0 });

  const avgAirScore = myPlants.length > 0 ? (myPlantsImpact.avgScore / myPlants.length).toFixed(1) : '0';

  // Filter plants for add dialog
  const filteredPlants = plantsData.filter(plant =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plant.scientificName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPlant = (plantId: string) => {
    setSelectedPlantId(plantId);
    setQuantity('1');
    setAddPlantDialogOpen(false);
    setQuantityDialogOpen(true);
  };

  const handleConfirmQuantity = () => {
    if (selectedPlantId && quantity && parseInt(quantity) > 0) {
      onAddPlant(selectedPlantId, parseInt(quantity));
      setQuantityDialogOpen(false);
      setSelectedPlantId(null);
      setQuantity('1');
      setSearchQuery('');
    }
  };

  const selectedPlant = selectedPlantId ? plantsData.find(p => p.id === selectedPlantId) : null;

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-green-50 to-emerald-50'}`}>
      {/* Header */}
      <div className={`${isDarkMode ? 'bg-gradient-to-br from-slate-800 to-slate-900' : 'bg-gradient-to-br from-green-600 to-emerald-700'} text-white p-6 pb-16 relative`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <OxyLifeLogo size={40} />
            <div>
              <h1 className="text-white">My Plants</h1>
              <p className="text-sm text-white/90">Track your plant collection</p>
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
      </div>

      {/* Impact Stats */}
      {myPlants.length > 0 && (
        <div className="px-6 -mt-6 mb-6">
          <div className={`${isDarkMode ? 'bg-slate-800/90 border border-slate-700/60' : 'bg-white'} rounded-3xl p-6 shadow-sm relative z-10`}>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-green-600" />
              <h2 className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Total Impact</h2>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className={`${isDarkMode ? 'bg-slate-700/50' : 'bg-gradient-to-br from-green-50 to-emerald-50'} rounded-xl p-4 text-center`}>
                <div className="text-xs text-green-600 mb-1">CO₂ Absorbed</div>
                <div className={isDarkMode ? 'text-green-400' : 'text-green-700'}>{myPlantsImpact.totalCO2.toFixed(1)}g/day</div>
              </div>
              <div className={`${isDarkMode ? 'bg-slate-700/50' : 'bg-gradient-to-br from-blue-50 to-cyan-50'} rounded-xl p-4 text-center`}>
                <div className="text-xs text-blue-600 mb-1">O₂ Produced</div>
                <div className={isDarkMode ? 'text-blue-400' : 'text-blue-700'}>{myPlantsImpact.totalO2.toFixed(1)}g/day</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className={`${isDarkMode ? 'bg-slate-700/50' : 'bg-gradient-to-br from-purple-50 to-pink-50'} rounded-xl p-4 text-center`}>
                <div className="text-xs text-purple-600 mb-1">Avg Score</div>
                <div className={isDarkMode ? 'text-purple-400' : 'text-purple-700'}>{avgAirScore}/10</div>
              </div>
              <div className={`${isDarkMode ? 'bg-slate-700/50' : 'bg-gradient-to-br from-orange-50 to-amber-50'} rounded-xl p-4 text-center`}>
                <div className="text-xs text-orange-600 mb-1">Total Plants</div>
                <div className={isDarkMode ? 'text-orange-400' : 'text-orange-700'}>{myPlantsImpact.totalPlants}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Plants List */}
      <div className="px-6 pb-24">
        <div className="flex items-center justify-between mb-4 mt-8">
          <h2 className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>Your Collection ({myPlants.length} {myPlants.length === 1 ? 'species' : 'species'})</h2>
          <Dialog open={addPlantDialogOpen} onOpenChange={setAddPlantDialogOpen}>
            <DialogTrigger asChild>
              <button className="bg-green-600 text-white px-4 py-2 rounded-full hover:bg-green-700 transition-colors flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Add Plant
              </button>
            </DialogTrigger>
            <DialogContent className="max-w-md max-h-[80vh] overflow-hidden flex flex-col">
              <DialogHeader>
                <DialogTitle>Add a Plant</DialogTitle>
                <DialogDescription>
                  Search and select a plant to add to your collection
                </DialogDescription>
              </DialogHeader>
              <div className="mb-4">
                <Input
                  placeholder="Search plants..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="overflow-y-auto flex-1 -mx-6 px-6">
                <div className="space-y-3">
                  {filteredPlants.map(plant => {
                    const userPlant = myPlants.find(p => p.plantId === plant.id);
                    return (
                      <div
                        key={plant.id}
                        className="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
                        onClick={() => handleSelectPlant(plant.id)}
                      >
                        <ImageWithFallback
                          src={plant.imageUrl}
                          alt={plant.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-slate-900 truncate">{plant.name}</p>
                          <p className="text-xs text-slate-500 truncate">{plant.scientificName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs text-green-600">CO₂: {plant.co2AbsorbanceRate}g</span>
                            <span className="text-xs text-slate-400">•</span>
                            <span className="text-xs text-blue-600">O₂: {plant.o2EmissionRate}g</span>
                          </div>
                          {userPlant && (
                            <p className="text-xs text-purple-600 mt-1">Currently: {userPlant.quantity}</p>
                          )}
                        </div>
                        <Plus className="w-5 h-5 text-green-600 flex-shrink-0" />
                      </div>
                    );
                  })}
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {myPlants.length === 0 ? (
          <div className={`${isDarkMode ? 'bg-slate-800/90 border border-slate-700/60' : 'bg-white'} rounded-3xl p-12 text-center shadow-sm`}>
            <div className={`w-20 h-20 rounded-full ${isDarkMode ? 'bg-slate-700/50' : 'bg-gradient-to-br from-green-100 to-emerald-100'} flex items-center justify-center mx-auto mb-4`}>
              <Leaf className="w-10 h-10 text-green-600" />
            </div>
            <h3 className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>No plants yet</h3>
            <p className={`${isDarkMode ? 'text-slate-300' : 'text-slate-600'} mb-6 max-w-sm mx-auto`}>
              Start building your indoor garden by adding plants to track their air purification impact
            </p>
            <button 
              onClick={() => setAddPlantDialogOpen(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Your First Plant
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {myPlants.map(userPlant => {
              const plant = plantsData.find(p => p.id === userPlant.plantId);
              if (!plant) return null;
              
              return (
                <div
                  key={userPlant.plantId}
                  className={`${isDarkMode ? 'bg-slate-800/90 border border-slate-700/60' : 'bg-white'} rounded-2xl p-4 shadow-sm`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <ImageWithFallback
                      src={plant.imageUrl}
                      alt={plant.name}
                      className="w-20 h-20 rounded-xl object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className={`${isDarkMode ? 'text-slate-100' : 'text-slate-900'} truncate`}>{plant.name}</h3>
                      <p className={`text-xs ${isDarkMode ? 'text-slate-400' : 'text-slate-500'} truncate`}>{plant.scientificName}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className={`px-2 py-1 ${isDarkMode ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-700'} rounded-full text-xs`}>
                          Score: {plant.airPurificationScore}/10
                        </span>
                        <span className={`px-2 py-1 ${isDarkMode ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-700'} rounded-full text-xs`}>
                          {plant.difficulty}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemovePlant(userPlant.plantId)}
                      className={`w-8 h-8 rounded-full ${isDarkMode ? 'bg-red-900/30 hover:bg-red-900/50' : 'bg-red-100 hover:bg-red-200'} transition-colors flex items-center justify-center flex-shrink-0`}
                    >
                      <X className={`w-4 h-4 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`} />
                    </button>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className={`${isDarkMode ? 'bg-slate-700/50' : 'bg-green-50'} rounded-lg p-2`}>
                      <div className="text-xs text-green-600">CO₂ Absorption</div>
                      <div className={isDarkMode ? 'text-green-400' : 'text-green-700'}>
                        {(plant.co2AbsorbanceRate * userPlant.quantity).toFixed(1)}g/day
                      </div>
                    </div>
                    <div className={`${isDarkMode ? 'bg-slate-700/50' : 'bg-blue-50'} rounded-lg p-2`}>
                      <div className="text-xs text-blue-600">O₂ Production</div>
                      <div className={isDarkMode ? 'text-blue-400' : 'text-blue-700'}>
                        {(plant.o2EmissionRate * userPlant.quantity).toFixed(1)}g/day
                      </div>
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className={`flex items-center justify-between pt-3 border-t ${isDarkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                    <span className={`text-sm ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>Quantity</span>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onUpdateQuantity(userPlant.plantId, userPlant.quantity - 1)}
                        className={`w-9 h-9 rounded-full ${isDarkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-100 hover:bg-slate-200'} transition-colors flex items-center justify-center`}
                      >
                        <Minus className={`w-4 h-4 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`} />
                      </button>
                      <span className={`${isDarkMode ? 'text-slate-100' : 'text-slate-900'} w-8 text-center`}>{userPlant.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(userPlant.plantId, userPlant.quantity + 1)}
                        className={`w-9 h-9 rounded-full ${isDarkMode ? 'bg-green-900/30 hover:bg-green-900/50' : 'bg-green-100 hover:bg-green-200'} transition-colors flex items-center justify-center`}
                      >
                        <Plus className={`w-4 h-4 ${isDarkMode ? 'text-green-400' : 'text-green-600'}`} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quantity Dialog */}
      <Dialog open={quantityDialogOpen} onOpenChange={setQuantityDialogOpen}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>How many plants?</DialogTitle>
            <DialogDescription>
              {selectedPlant ? `How many ${selectedPlant.name} do you have?` : 'Enter the number of plants'}
            </DialogDescription>
          </DialogHeader>
          {selectedPlant && (
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg mb-4">
              <ImageWithFallback
                src={selectedPlant.imageUrl}
                alt={selectedPlant.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-slate-900 truncate">{selectedPlant.name}</p>
                <p className="text-xs text-slate-500 truncate">{selectedPlant.scientificName}</p>
              </div>
            </div>
          )}
          <div className="space-y-3">
            <Label htmlFor="quantity">Quantity</Label>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  const currentQty = parseInt(quantity) || 1;
                  if (currentQty > 1) {
                    setQuantity(String(currentQty - 1));
                  }
                }}
                className="w-12 h-12 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={parseInt(quantity) <= 1}
              >
                <Minus className="w-5 h-5 text-slate-700" />
              </button>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="1"
                className="text-center text-lg h-12"
                autoFocus
              />
              <button
                type="button"
                onClick={() => {
                  const currentQty = parseInt(quantity) || 1;
                  setQuantity(String(currentQty + 1));
                }}
                className="w-12 h-12 rounded-full bg-green-100 hover:bg-green-200 transition-colors flex items-center justify-center"
              >
                <Plus className="w-5 h-5 text-green-700" />
              </button>
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => {
                setQuantityDialogOpen(false);
                setSelectedPlantId(null);
                setQuantity('1');
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmQuantity}
              disabled={!quantity || parseInt(quantity) <= 0}
            >
              Add {quantity && parseInt(quantity) > 0 ? `(${quantity})` : ''}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}