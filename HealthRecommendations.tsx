import { useState } from 'react';
import { 
  Heart, 
  Activity, 
  Wind, 
  AlertCircle, 
  CheckCircle, 
  XCircle,
  Sun,
  Moon,
  Home,
  Footprints,
  Coffee,
  Dumbbell,
  Baby,
  User,
  Users,
  Leaf,
  Droplet,
  Sprout,
  Shield,
  Clock,
  Calendar,
  ChevronRight,
  Info
} from 'lucide-react';
import { plantsData } from '../data/plants';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HealthRecommendationsProps {
  aqiData: {
    value: number;
    pollutants: {
      name: string;
      value: number;
      unit: string;
      limit: number;
    }[];
  };
  onNavigateToPlants?: () => void;
}

interface Recommendation {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  priority: 'high' | 'medium' | 'low';
}

interface PlantSolution {
  pollutant: string;
  plants: typeof plantsData;
  reason: string;
}

export function HealthRecommendations({ aqiData, onNavigateToPlants }: HealthRecommendationsProps) {
  const [selectedGroup, setSelectedGroup] = useState<'general' | 'children' | 'elderly' | 'sensitive'>('general');
  const [expandedSection, setExpandedSection] = useState<string | null>('precautions');

  // Determine AQI category
  const getAQICategory = () => {
    if (aqiData.value <= 50) return { name: 'Good', color: '#10b981', bgColor: '#ecfdf5' };
    if (aqiData.value <= 100) return { name: 'Moderate', color: '#f59e0b', bgColor: '#fffbeb' };
    if (aqiData.value <= 150) return { name: 'Unhealthy for Sensitive Groups', color: '#f97316', bgColor: '#fff7ed' };
    if (aqiData.value <= 200) return { name: 'Unhealthy', color: '#ef4444', bgColor: '#fef2f2' };
    if (aqiData.value <= 300) return { name: 'Very Unhealthy', color: '#dc2626', bgColor: '#fef2f2' };
    return { name: 'Hazardous', color: '#991b1b', bgColor: '#fef2f2' };
  };

  const category = getAQICategory();

  // Dynamic recommendations based on AQI
  const getDailyPrecautions = (): Recommendation[] => {
    const recommendations: Recommendation[] = [];

    if (aqiData.value <= 50) {
      recommendations.push({
        id: 'outdoor-1',
        category: 'Outdoor Activities',
        title: 'Perfect Day for Outdoors',
        description: 'Air quality is excellent. Enjoy outdoor activities without any restrictions.',
        icon: <Sun className="w-5 h-5" />,
        color: '#10b981',
        bgColor: '#ecfdf5',
        priority: 'low'
      });
      recommendations.push({
        id: 'windows-1',
        category: 'Ventilation',
        title: 'Open Windows',
        description: 'Great time to open windows and let fresh air circulate throughout your home.',
        icon: <Wind className="w-5 h-5" />,
        color: '#10b981',
        bgColor: '#ecfdf5',
        priority: 'low'
      });
    } else if (aqiData.value <= 100) {
      recommendations.push({
        id: 'outdoor-2',
        category: 'Outdoor Activities',
        title: 'Moderate Outdoor Time',
        description: 'Generally acceptable for outdoor activities. Sensitive individuals should watch for symptoms.',
        icon: <Activity className="w-5 h-5" />,
        color: '#f59e0b',
        bgColor: '#fffbeb',
        priority: 'medium'
      });
      recommendations.push({
        id: 'windows-2',
        category: 'Ventilation',
        title: 'Selective Window Opening',
        description: 'Open windows during early morning or late evening when air quality is typically better.',
        icon: <Clock className="w-5 h-5" />,
        color: '#f59e0b',
        bgColor: '#fffbeb',
        priority: 'medium'
      });
      recommendations.push({
        id: 'plants-1',
        category: 'Indoor Plants',
        title: 'Add Air Purifying Plants',
        description: 'Consider adding 2-3 high-rated air purifying plants to improve indoor air quality.',
        icon: <Leaf className="w-5 h-5" />,
        color: '#10b981',
        bgColor: '#ecfdf5',
        priority: 'high'
      });
    } else if (aqiData.value <= 150) {
      recommendations.push({
        id: 'outdoor-3',
        category: 'Outdoor Activities',
        title: 'Limit Prolonged Outdoor Activities',
        description: 'Sensitive groups should reduce prolonged or heavy outdoor exertion.',
        icon: <AlertCircle className="w-5 h-5" />,
        color: '#f97316',
        bgColor: '#fff7ed',
        priority: 'high'
      });
      recommendations.push({
        id: 'windows-3',
        category: 'Ventilation',
        title: 'Keep Windows Closed',
        description: 'Keep windows closed, especially during high traffic hours. Use air purifiers indoors.',
        icon: <Home className="w-5 h-5" />,
        color: '#f97316',
        bgColor: '#fff7ed',
        priority: 'high'
      });
      recommendations.push({
        id: 'plants-2',
        category: 'Indoor Plants',
        title: 'Increase Indoor Plants',
        description: 'Add 4-6 air purifying plants. Focus on plants that remove specific pollutants.',
        icon: <Sprout className="w-5 h-5" />,
        color: '#10b981',
        bgColor: '#ecfdf5',
        priority: 'high'
      });
      recommendations.push({
        id: 'mask-1',
        category: 'Protection',
        title: 'Consider Wearing Mask',
        description: 'Sensitive individuals should consider wearing N95 masks when going outdoors.',
        icon: <Shield className="w-5 h-5" />,
        color: '#f97316',
        bgColor: '#fff7ed',
        priority: 'high'
      });
    } else {
      recommendations.push({
        id: 'outdoor-4',
        category: 'Outdoor Activities',
        title: 'Avoid Outdoor Activities',
        description: 'Everyone should avoid outdoor activities. Stay indoors and keep activity levels low.',
        icon: <XCircle className="w-5 h-5" />,
        color: '#ef4444',
        bgColor: '#fef2f2',
        priority: 'high'
      });
      recommendations.push({
        id: 'windows-4',
        category: 'Ventilation',
        title: 'Seal Windows and Doors',
        description: 'Keep all windows and doors closed. Use air purifiers on high settings.',
        icon: <Home className="w-5 h-5" />,
        color: '#ef4444',
        bgColor: '#fef2f2',
        priority: 'high'
      });
      recommendations.push({
        id: 'plants-3',
        category: 'Indoor Plants',
        title: 'Maximize Indoor Plants',
        description: 'Add 6-10 air purifying plants throughout your home for maximum air cleaning.',
        icon: <Sprout className="w-5 h-5" />,
        color: '#10b981',
        bgColor: '#ecfdf5',
        priority: 'high'
      });
      recommendations.push({
        id: 'mask-2',
        category: 'Protection',
        title: 'Wear N95 Mask',
        description: 'Everyone should wear N95 masks if going outside is absolutely necessary.',
        icon: <Shield className="w-5 h-5" />,
        color: '#ef4444',
        bgColor: '#fef2f2',
        priority: 'high'
      });
    }

    return recommendations;
  };

  // Activity recommendations by time of day
  const getActivitySchedule = () => {
    const schedule = [];

    if (aqiData.value <= 50) {
      schedule.push({
        time: 'Morning (6-9 AM)',
        activity: 'Perfect for jogging, yoga, or outdoor exercise',
        icon: <Sun className="w-5 h-5 text-amber-500" />,
        safe: true
      });
      schedule.push({
        time: 'Afternoon (12-4 PM)',
        activity: 'Great for outdoor activities and fresh air',
        icon: <Activity className="w-5 h-5 text-blue-500" />,
        safe: true
      });
      schedule.push({
        time: 'Evening (6-8 PM)',
        activity: 'Ideal for evening walks and outdoor relaxation',
        icon: <Moon className="w-5 h-5 text-purple-500" />,
        safe: true
      });
    } else if (aqiData.value <= 100) {
      schedule.push({
        time: 'Morning (6-9 AM)',
        activity: 'Light outdoor exercise acceptable. Monitor symptoms.',
        icon: <Sun className="w-5 h-5 text-amber-500" />,
        safe: true
      });
      schedule.push({
        time: 'Afternoon (12-4 PM)',
        activity: 'Indoor activities preferred. Use air purifiers.',
        icon: <Home className="w-5 h-5 text-slate-500" />,
        safe: false
      });
      schedule.push({
        time: 'Evening (6-8 PM)',
        activity: 'Short outdoor walks okay. Avoid heavy exertion.',
        icon: <Moon className="w-5 h-5 text-purple-500" />,
        safe: true
      });
    } else {
      schedule.push({
        time: 'Morning (6-9 AM)',
        activity: 'Stay indoors. Light indoor exercises only.',
        icon: <Home className="w-5 h-5 text-slate-500" />,
        safe: false
      });
      schedule.push({
        time: 'Afternoon (12-4 PM)',
        activity: 'Remain indoors. Keep windows closed.',
        icon: <Home className="w-5 h-5 text-slate-500" />,
        safe: false
      });
      schedule.push({
        time: 'Evening (6-8 PM)',
        activity: 'Stay indoors. Use air purifiers continuously.',
        icon: <Home className="w-5 h-5 text-slate-500" />,
        safe: false
      });
    }

    return schedule;
  };

  // Plant-based solutions for specific pollutants
  const getPlantSolutions = (): PlantSolution[] => {
    const solutions: PlantSolution[] = [];

    // Check for high PM2.5
    const pm25 = aqiData.pollutants.find(p => p.name === 'PM2.5');
    if (pm25 && pm25.value > pm25.limit * 0.7) {
      solutions.push({
        pollutant: 'PM2.5 (Fine Particles)',
        plants: plantsData
          .filter(p => p.benefits.some(b => 
            b.toLowerCase().includes('particle') || 
            b.toLowerCase().includes('dust') ||
            p.airPurificationScore >= 8
          ))
          .sort((a, b) => b.airPurificationScore - a.airPurificationScore)
          .slice(0, 4),
        reason: 'These plants excel at trapping fine particles and dust through their large leaf surfaces.'
      });
    }

    // Check for high NO2
    const no2 = aqiData.pollutants.find(p => p.name === 'NO2');
    if (no2 && no2.value > no2.limit * 0.7) {
      solutions.push({
        pollutant: 'NO₂ (Nitrogen Dioxide)',
        plants: plantsData
          .filter(p => 
            p.name.toLowerCase().includes('spider') ||
            p.name.toLowerCase().includes('peace lily') ||
            p.name.toLowerCase().includes('bamboo') ||
            p.airPurificationScore >= 8
          )
          .slice(0, 4),
        reason: 'These plants are effective at absorbing nitrogen dioxide from vehicle emissions.'
      });
    }

    // General air purification
    if (aqiData.value > 50) {
      solutions.push({
        pollutant: 'Overall Air Quality',
        plants: plantsData
          .filter(p => p.airPurificationScore >= 8)
          .sort((a, b) => b.airPurificationScore - a.airPurificationScore)
          .slice(0, 4),
        reason: 'Top-rated plants for comprehensive air purification and oxygen production.'
      });
    }

    return solutions;
  };

  // Group-specific recommendations
  const getGroupRecommendations = () => {
    switch (selectedGroup) {
      case 'children':
        return {
          title: 'Children & Infants',
          icon: <Baby className="w-5 h-5" />,
          color: '#ec4899',
          recommendations: [
            aqiData.value <= 50 
              ? 'Great day for outdoor play and activities' 
              : aqiData.value <= 100
              ? 'Limit outdoor play to 30-60 minutes. Monitor for coughing or breathing difficulty.'
              : 'Keep children indoors. Engage in indoor games and activities.',
            'Ensure adequate hydration throughout the day',
            aqiData.value > 100 ? 'Use air purifiers in children\'s rooms' : 'Open windows in play areas for fresh air',
            'Watch for symptoms: coughing, wheezing, or shortness of breath'
          ]
        };
      case 'elderly':
        return {
          title: 'Elderly (65+)',
          icon: <Users className="w-5 h-5" />,
          color: '#8b5cf6',
          recommendations: [
            aqiData.value <= 50 
              ? 'Safe for light outdoor walks and activities' 
              : aqiData.value <= 100
              ? 'Short outdoor walks okay in morning/evening. Avoid peak pollution hours.'
              : 'Stay indoors. Light indoor exercises recommended.',
            'Keep emergency medications readily accessible',
            'Monitor blood pressure and respiratory symptoms regularly',
            aqiData.value > 100 ? 'Use air purifiers and keep windows closed' : 'Ensure good ventilation',
            'Stay hydrated and maintain regular indoor activities'
          ]
        };
      case 'sensitive':
        return {
          title: 'Sensitive Groups (Asthma, Heart/Lung Disease)',
          icon: <Heart className="w-5 h-5" />,
          color: '#ef4444',
          recommendations: [
            aqiData.value <= 50 
              ? 'Normal activities permitted with usual precautions' 
              : aqiData.value <= 100
              ? 'Reduce prolonged outdoor activities. Keep rescue inhaler handy.'
              : 'Minimize outdoor exposure. Use prescribed medications as directed.',
            'Keep all prescribed medications within reach',
            'Monitor symptoms: chest tightness, difficulty breathing, irregular heartbeat',
            aqiData.value > 100 ? 'Consider wearing N95 mask if going outside' : 'Be aware of your body\'s signals',
            'Have emergency contacts readily available',
            'Use air purifiers and maintain good indoor air quality'
          ]
        };
      default:
        return {
          title: 'General Population',
          icon: <User className="w-5 h-5" />,
          color: '#10b981',
          recommendations: [
            aqiData.value <= 50 
              ? 'Enjoy normal outdoor activities without restrictions' 
              : aqiData.value <= 100
              ? 'Outdoor activities acceptable. Watch for any symptoms.'
              : 'Limit outdoor activities. Choose indoor alternatives.',
            'Stay hydrated throughout the day',
            aqiData.value > 100 ? 'Use air purifiers at home and office' : 'Ensure good ventilation',
            'Incorporate indoor plants for better air quality',
            'Maintain regular exercise routine (adjust indoor/outdoor based on AQI)'
          ]
        };
    }
  };

  const precautions = getDailyPrecautions();
  const activitySchedule = getActivitySchedule();
  const plantSolutions = getPlantSolutions();
  const groupRecs = getGroupRecommendations();

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 pb-24">
      {/* Header */}
      <div 
        className="text-white p-6 pb-8"
        style={{ background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)` }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-white">Health Recommendations</h1>
            <p className="text-sm text-white/90">Personalized for AQI {aqiData.value}</p>
          </div>
        </div>

        {/* AQI Status Card */}
        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-white/80 text-sm">Current Air Quality</span>
            <span className="bg-white/30 px-3 py-1 rounded-full text-sm text-white">
              {category.name}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-3xl">{aqiData.value}</div>
            <div className="text-sm text-white/90">
              {aqiData.value <= 50 
                ? '😊 Great! Enjoy the fresh air' 
                : aqiData.value <= 100
                ? '😐 Acceptable for most people'
                : aqiData.value <= 150
                ? '😷 Sensitive groups take caution'
                : '⚠️ Everyone should take precautions'}
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-4">
        {/* Group Selector */}
        <div className="bg-white rounded-2xl shadow-sm p-4">
          <p className="text-xs text-slate-600 mb-3">Select your group for personalized advice</p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: 'general', label: 'General', icon: <User className="w-4 h-4" /> },
              { id: 'children', label: 'Children', icon: <Baby className="w-4 h-4" /> },
              { id: 'elderly', label: 'Elderly', icon: <Users className="w-4 h-4" /> },
              { id: 'sensitive', label: 'Sensitive', icon: <Heart className="w-4 h-4" /> }
            ].map((group) => (
              <button
                key={group.id}
                onClick={() => setSelectedGroup(group.id as any)}
                className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                  selectedGroup === group.id
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
              >
                {group.icon}
                <span className="text-sm">{group.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Group-Specific Recommendations */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center gap-2 mb-4">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: groupRecs.color + '20', color: groupRecs.color }}
            >
              {groupRecs.icon}
            </div>
            <h2 className="text-slate-900">{groupRecs.title}</h2>
          </div>
          <div className="space-y-3">
            {groupRecs.recommendations.map((rec, index) => (
              <div key={index} className="flex gap-3">
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                  <CheckCircle className="w-3 h-3 text-green-600" />
                </div>
                <p className="text-sm text-slate-700">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Daily Precautions - Collapsible */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('precautions')}
            className="w-full flex items-center justify-between p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-amber-600" />
              </div>
              <div className="text-left">
                <h2 className="text-slate-900">Daily Precautions</h2>
                <p className="text-xs text-slate-600">{precautions.length} recommendations</p>
              </div>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-slate-400 transition-transform ${
                expandedSection === 'precautions' ? 'rotate-90' : ''
              }`}
            />
          </button>
          
          {expandedSection === 'precautions' && (
            <div className="px-5 pb-5 space-y-3">
              {precautions.map((rec) => (
                <div
                  key={rec.id}
                  className="rounded-xl p-4"
                  style={{ backgroundColor: rec.bgColor }}
                >
                  <div className="flex items-start gap-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: rec.color + '30', color: rec.color }}
                    >
                      {rec.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm text-slate-900">{rec.title}</h3>
                        {rec.priority === 'high' && (
                          <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                            Important
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600">{rec.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Activity Schedule - Collapsible */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('schedule')}
            className="w-full flex items-center justify-between p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-left">
                <h2 className="text-slate-900">Activity Schedule</h2>
                <p className="text-xs text-slate-600">Timing recommendations for today</p>
              </div>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-slate-400 transition-transform ${
                expandedSection === 'schedule' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {expandedSection === 'schedule' && (
            <div className="px-5 pb-5 space-y-3">
              {activitySchedule.map((slot, index) => (
                <div
                  key={index}
                  className={`rounded-xl p-4 border-2 ${
                    slot.safe 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-amber-200 bg-amber-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {slot.icon}
                    <div className="flex-1">
                      <h3 className="text-sm text-slate-900 mb-1">{slot.time}</h3>
                      <p className="text-xs text-slate-600">{slot.activity}</p>
                    </div>
                    {slot.safe ? (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-amber-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Plant-Based Solutions - Collapsible */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('plants')}
            className="w-full flex items-center justify-between p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Leaf className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-left">
                <h2 className="text-slate-900">Plant-Based Solutions</h2>
                <p className="text-xs text-slate-600">Natural air purification</p>
              </div>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-slate-400 transition-transform ${
                expandedSection === 'plants' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {expandedSection === 'plants' && (
            <div className="px-5 pb-5 space-y-6">
              {plantSolutions.map((solution, index) => (
                <div key={index}>
                  <div className="flex items-start gap-2 mb-3">
                    <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5" />
                    <div>
                      <h3 className="text-sm text-slate-900">{solution.pollutant}</h3>
                      <p className="text-xs text-slate-600 mt-1">{solution.reason}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {solution.plants.map((plant) => (
                      <div
                        key={plant.id}
                        className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                      >
                        <div className="relative h-24">
                          <ImageWithFallback
                            src={plant.imageUrl}
                            alt={plant.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
                            <Leaf className="w-3 h-3 text-green-600" />
                            <span className="text-xs">{plant.airPurificationScore}</span>
                          </div>
                        </div>
                        <div className="p-2">
                          <h4 className="text-xs text-slate-900 line-clamp-1">{plant.name}</h4>
                          <p className="text-xs text-slate-600">CO₂: {plant.co2AbsorbanceRate}g</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {onNavigateToPlants && (
                    <button
                      onClick={onNavigateToPlants}
                      className="w-full mt-3 flex items-center justify-center gap-2 py-2 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
                    >
                      <span className="text-sm">View All Plants</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Healthy Indoor Habits */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <Home className="w-5 h-5" />
            </div>
            <h2 className="text-white">Healthy Indoor Habits</h2>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Droplet className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm mb-1">Stay Hydrated</h3>
                <p className="text-xs text-white/80">Drink 8-10 glasses of water daily to help your body flush out toxins.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Sprout className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm mb-1">Maintain Indoor Plants</h3>
                <p className="text-xs text-white/80">Water plants regularly and clean leaves weekly for optimal air purification.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Wind className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm mb-1">Use Air Purifiers</h3>
                <p className="text-xs text-white/80">Run HEPA air purifiers in bedrooms and living areas, especially when AQI is high.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <Activity className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm mb-1">Exercise Indoors</h3>
                <p className="text-xs text-white/80">When AQI is poor, opt for indoor exercises like yoga, stretching, or home workouts.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Awareness Tip */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border-2 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <Info className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm text-slate-900 mb-1">Did You Know?</h3>
              <p className="text-xs text-slate-600">
                Indoor air can be 2-5 times more polluted than outdoor air. Adding just 2-3 air-purifying plants 
                per 100 sq ft can significantly improve your indoor air quality and reduce pollutants by up to 87% 
                within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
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