import { useState } from 'react';
import { 
  Leaf, 
  Droplets, 
  Sun, 
  Wind, 
  AlertCircle, 
  CheckCircle,
  Sprout,
  ThermometerSun,
  Scissors,
  Bug,
  Calendar,
  Clock,
  ChevronRight,
  Info,
  Sparkles,
  Heart,
  Shield,
  Moon,
  Menu,
  X,
  LogOut
} from 'lucide-react';
import { UserPlant } from '../types/plant';
import { plantsData } from '../data/plants';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { OxyLifeLogo } from './OxyLifeLogo';

interface PlantCareProps {
  myPlants: UserPlant[];
  onNavigateToMyPlants?: () => void;
  isDarkMode?: boolean;
  onToggleDarkMode?: () => void;
  onLogout?: () => void;
}

interface CareTip {
  id: string;
  category: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
  priority: 'high' | 'medium' | 'low';
}

interface SeasonalTip {
  season: string;
  tips: string[];
  icon: React.ReactNode;
  color: string;
}

export function PlantCare({ myPlants, onNavigateToMyPlants, isDarkMode, onToggleDarkMode, onLogout }: PlantCareProps) {
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'Easy' | 'Moderate' | 'Challenging'>('all');
  const [expandedSection, setExpandedSection] = useState<string | null>('basics');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Get current season
  const getCurrentSeason = () => {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'Spring';
    if (month >= 5 && month <= 8) return 'Monsoon';
    if (month >= 9 && month <= 10) return 'Autumn';
    return 'Winter';
  };

  const currentSeason = getCurrentSeason();

  // Basic care tips
  const getBasicCareTips = (): CareTip[] => {
    return [
      {
        id: 'water-1',
        category: 'Watering',
        title: 'Check Soil Moisture',
        description: 'Always check soil moisture before watering. Insert finger 2 inches deep - water only if soil feels dry.',
        icon: <Droplets className="w-5 h-5" />,
        color: '#3b82f6',
        bgColor: '#eff6ff',
        priority: 'high'
      },
      {
        id: 'light-1',
        category: 'Light',
        title: 'Rotate Your Plants',
        description: 'Rotate plants 90° every week to ensure even growth and prevent plants from leaning toward light.',
        icon: <Sun className="w-5 h-5" />,
        color: '#f59e0b',
        bgColor: '#fffbeb',
        priority: 'medium'
      },
      {
        id: 'clean-1',
        category: 'Cleaning',
        title: 'Dust the Leaves',
        description: 'Wipe leaves gently with a damp cloth weekly to remove dust and improve photosynthesis efficiency.',
        icon: <Sparkles className="w-5 h-5" />,
        color: '#10b981',
        bgColor: '#ecfdf5',
        priority: 'medium'
      },
      {
        id: 'drainage-1',
        category: 'Drainage',
        title: 'Ensure Proper Drainage',
        description: 'Make sure pots have drainage holes. Remove water from saucers 30 minutes after watering.',
        icon: <Wind className="w-5 h-5" />,
        color: '#06b6d4',
        bgColor: '#ecfeff',
        priority: 'high'
      },
      {
        id: 'prune-1',
        category: 'Pruning',
        title: 'Remove Dead Growth',
        description: 'Regularly prune dead or yellowing leaves to maintain plant health and encourage new growth.',
        icon: <Scissors className="w-5 h-5" />,
        color: '#8b5cf6',
        bgColor: '#f5f3ff',
        priority: 'medium'
      },
      {
        id: 'inspect-1',
        category: 'Inspection',
        title: 'Check for Pests',
        description: 'Inspect leaves weekly for pests, sticky residue, or webbing. Treat immediately if found.',
        icon: <Bug className="w-5 h-5" />,
        color: '#ef4444',
        bgColor: '#fef2f2',
        priority: 'high'
      }
    ];
  };

  // Seasonal care recommendations
  const getSeasonalCare = (): SeasonalTip => {
    switch (currentSeason) {
      case 'Spring':
        return {
          season: 'Spring',
          tips: [
            'Increase watering frequency as plants enter active growth phase',
            'Start fertilizing every 2-3 weeks with diluted liquid fertilizer',
            'This is the best time for repotting and propagation',
            'Increase light exposure gradually as days get longer',
            'Monitor for pests as they become more active in warm weather'
          ],
          icon: <Sprout className="w-6 h-6" />,
          color: '#10b981'
        };
      case 'Monsoon':
        return {
          season: 'Monsoon',
          tips: [
            'Reduce watering frequency due to high humidity',
            'Ensure excellent drainage to prevent root rot',
            'Increase air circulation to prevent fungal diseases',
            'Move plants away from windows during heavy rain',
            'Watch for fungal spots on leaves - remove affected parts immediately',
            'Clean leaves more frequently as moisture attracts dust'
          ],
          icon: <Droplets className="w-6 h-6" />,
          color: '#3b82f6'
        };
      case 'Autumn':
        return {
          season: 'Autumn',
          tips: [
            'Gradually reduce watering as growth slows down',
            'Reduce fertilizing to once every 3-4 weeks',
            'Bring outdoor plants indoors before temperature drops',
            'Clean and inspect plants thoroughly before moving indoors',
            'Adjust to shorter daylight hours with supplemental lighting if needed'
          ],
          icon: <Calendar className="w-6 h-6" />,
          color: '#f97316'
        };
      default: // Winter
        return {
          season: 'Winter',
          tips: [
            'Water sparingly - allow soil to dry more between waterings',
            'Stop or minimize fertilizing during dormant period',
            'Keep plants away from cold drafts and heating vents',
            'Maintain humidity with pebble trays or humidifiers',
            'Provide maximum available light - plants need it most now',
            'Reduce misting to prevent fungal issues in cool temperatures'
          ],
          icon: <ThermometerSun className="w-6 h-6" />,
          color: '#6366f1'
        };
    }
  };

  // Watering schedule guide
  const getWateringGuide = () => {
    return [
      {
        time: 'Morning (6-9 AM)',
        recommendation: 'Best time for watering',
        reason: 'Plants absorb water efficiently. Leaves dry quickly, reducing fungal risk.',
        icon: <Sun className="w-5 h-5 text-amber-500" />,
        best: true
      },
      {
        time: 'Late Afternoon (4-6 PM)',
        recommendation: 'Acceptable alternative',
        reason: 'Good option if morning isn\'t possible. Avoid wetting leaves.',
        icon: <Clock className="w-5 h-5 text-orange-500" />,
        best: false
      },
      {
        time: 'Evening/Night',
        recommendation: 'Avoid if possible',
        reason: 'Leaves stay wet overnight, increasing fungal disease risk.',
        icon: <AlertCircle className="w-5 h-5 text-red-500" />,
        best: false
      }
    ];
  };

  // Common problems and solutions
  const getCommonProblems = () => {
    return [
      {
        problem: 'Yellow Leaves',
        causes: ['Overwatering', 'Poor drainage', 'Nutrient deficiency'],
        solution: 'Check soil moisture, ensure drainage, and fertilize if needed',
        icon: '🟡'
      },
      {
        problem: 'Brown Leaf Tips',
        causes: ['Low humidity', 'Fluoride in water', 'Underwatering'],
        solution: 'Increase humidity, use filtered water, maintain consistent watering',
        icon: '🟤'
      },
      {
        problem: 'Drooping Leaves',
        causes: ['Underwatering', 'Overwatering', 'Shock from moving'],
        solution: 'Check soil moisture and adjust watering. Give plant time to acclimate',
        icon: '⬇️'
      },
      {
        problem: 'Slow Growth',
        causes: ['Insufficient light', 'Lack of nutrients', 'Root bound'],
        solution: 'Move to brighter location, fertilize regularly, check if repotting needed',
        icon: '🐌'
      },
      {
        problem: 'White Spots/Powdery Coating',
        causes: ['Powdery mildew', 'Hard water deposits', 'Pest residue'],
        solution: 'Improve air circulation, use distilled water, treat for pests if needed',
        icon: '⚪'
      }
    ];
  };

  // Get specific care for user's plants
  const getMyPlantsCare = () => {
    if (myPlants.length === 0) return null;

    const plantDetails = myPlants.map(up => {
      const plant = plantsData.find(p => p.id === up.plantId);
      return plant;
    }).filter(Boolean);

    // Group by difficulty
    const byDifficulty = {
      Easy: plantDetails.filter(p => p?.difficulty === 'Easy'),
      Moderate: plantDetails.filter(p => p?.difficulty === 'Moderate'),
      Challenging: plantDetails.filter(p => p?.difficulty === 'Challenging')
    };

    return byDifficulty;
  };

  // Plant-specific care advice database
  interface PlantSpecificCare {
    watering: string;
    light: string;
    soil: string;
    fertilizer: string;
    commonIssues: string;
    specialTips: string[];
  }

  const getPlantSpecificCare = (plantName: string, plant: any): PlantSpecificCare => {
    const careDatabase: { [key: string]: PlantSpecificCare } = {
      'Snake Plant': {
        watering: 'Water every 2-4 weeks. Allow soil to completely dry between waterings. Reduce to once a month in winter.',
        light: 'Tolerates low to bright indirect light. Can survive in corners away from windows. Avoid direct afternoon sun.',
        soil: 'Use well-draining cactus/succulent mix. Add perlite for extra drainage. Avoid water-retaining soils.',
        fertilizer: 'Feed monthly during spring/summer with diluted liquid fertilizer. Skip fertilizing in fall/winter.',
        commonIssues: 'Root rot from overwatering. Wrinkled leaves indicate underwatering. Brown tips from fluoride in tap water.',
        specialTips: [
          'One of the most forgiving plants - perfect for beginners',
          'Produces oxygen at night, making it ideal for bedrooms',
          'Can go 3-4 weeks without water if needed',
          'Propagates easily from leaf cuttings in water or soil'
        ]
      },
      'Spider Plant': {
        watering: 'Water weekly when top 2 inches of soil are dry. Likes consistent moisture but not soggy soil.',
        light: 'Bright, indirect light is best. Tolerates some shade but may lose variegation. Avoid harsh direct sun.',
        soil: 'Standard potting mix with good drainage. Add perlite or orchid bark for aeration.',
        fertilizer: 'Feed every 2 weeks in growing season with balanced fertilizer. Reduce to monthly in winter.',
        commonIssues: 'Brown tips from fluoride/chlorine in water or low humidity. Pale leaves indicate too much sun.',
        specialTips: [
          'Use filtered or distilled water to prevent brown tips',
          'Produces baby plantlets that can be propagated easily',
          'Safe for pets - non-toxic to cats and dogs',
          'Thrives when slightly root-bound'
        ]
      },
      'Peace Lily': {
        watering: 'Water weekly or when leaves start to droop slightly. Prefers consistently moist soil but not waterlogged.',
        light: 'Low to medium indirect light. One of the best low-light bloomers. Keep away from direct sunlight.',
        soil: 'Rich, peat-based potting mix that retains some moisture. Mix in perlite for drainage.',
        fertilizer: 'Feed monthly with balanced liquid fertilizer during growing season. Use bloom booster for more flowers.',
        commonIssues: 'Drooping from underwatering (recovers quickly). Yellow leaves from overwatering. Brown tips from chemicals in water.',
        specialTips: [
          'The plant "tells" you when it needs water by drooping',
          'Blooms more frequently with monthly feeding',
          'Wipe leaves monthly to keep them glossy and improve air purification',
          'Increase humidity for larger, healthier blooms'
        ]
      },
      'Golden Pothos': {
        watering: 'Water every 1-2 weeks when top inch of soil is dry. Very forgiving of occasional missed waterings.',
        light: 'Low to bright indirect light. Variegation is better in brighter light. Tolerates fluorescent lighting.',
        soil: 'Well-draining all-purpose potting mix. Add perlite or orchid bark for better drainage.',
        fertilizer: 'Feed monthly during spring/summer with balanced fertilizer. Can thrive without regular feeding.',
        commonIssues: 'Yellow leaves from overwatering. Leggy growth indicates insufficient light. Brown edges from underwatering.',
        specialTips: [
          'Grows faster and fuller when allowed to climb or trail',
          'Propagates incredibly easily from stem cuttings in water',
          'Prune regularly to encourage bushier growth',
          'Can be grown in water permanently with occasional fertilizer'
        ]
      },
      'Aloe Vera': {
        watering: 'Water deeply every 2-3 weeks in summer, monthly in winter. Let soil dry completely between waterings.',
        light: 'Bright, indirect light is ideal. Can tolerate some direct sun. Leaves turn brown in excessive direct sun.',
        soil: 'Cactus/succulent mix with excellent drainage. Add extra perlite or coarse sand.',
        fertilizer: 'Feed 2-3 times during spring/summer with diluted succulent fertilizer. No feeding in winter.',
        commonIssues: 'Soft, mushy leaves from overwatering. Brown leaves from too much sun. Slow growth from insufficient light.',
        specialTips: [
          'Gel inside leaves has healing properties for minor burns',
          'Produces "pups" around base that can be separated',
          'Better to underwater than overwater',
          'Leaves should feel firm and plump when healthy'
        ]
      },
      'Rubber Plant': {
        watering: 'Water weekly during growing season when top 2 inches are dry. Reduce to every 2 weeks in winter.',
        light: 'Bright, indirect light for best growth and color. Can adapt to medium light but grows slower.',
        soil: 'Rich, well-draining potting mix. Mix in perlite and orchid bark for optimal drainage.',
        fertilizer: 'Feed monthly spring through summer with balanced fertilizer. Reduce frequency in fall/winter.',
        commonIssues: 'Leaf drop from overwatering or sudden temperature changes. Yellow leaves indicate overwatering.',
        specialTips: [
          'Wipe leaves weekly with damp cloth to keep them glossy',
          'Variegated varieties need more light than solid green',
          'Pruning encourages branching and bushier growth',
          'Can grow very large - prune to control size'
        ]
      },
      'Areca Palm': {
        watering: 'Keep soil consistently moist but not soggy. Water 2-3 times weekly in summer, weekly in winter.',
        light: 'Bright, indirect light is essential. Can tolerate some morning sun. Avoid harsh afternoon rays.',
        soil: 'Rich, slightly acidic potting mix with good drainage. Add peat moss for moisture retention.',
        fertilizer: 'Feed monthly during growing season with palm-specific fertilizer. Contains micronutrients palms need.',
        commonIssues: 'Brown tips from underwatering or low humidity. Yellow fronds indicate overwatering or poor drainage.',
        specialTips: [
          'Natural humidifier - releases significant moisture into air',
          'Mist leaves 2-3 times weekly for best appearance',
          'Remove yellow fronds at base to keep plant tidy',
          'Thrives with high humidity - great for bathrooms'
        ]
      },
      'Boston Fern': {
        watering: 'Keep soil consistently moist. Water daily in hot weather. Never let soil dry out completely.',
        light: 'Medium, indirect light. Avoid direct sun which scorches fronds. Tolerates lower light in humid conditions.',
        soil: 'Rich, peat-based mix with excellent moisture retention. Add compost for nutrients.',
        fertilizer: 'Feed every 2 weeks during growing season with diluted liquid fertilizer. Monthly in winter.',
        commonIssues: 'Brown, crispy fronds from dry soil or low humidity. Pale fronds indicate insufficient feeding.',
        specialTips: [
          'Requires high humidity - mist daily or use humidifier',
          'Ideal for hanging baskets in humid rooms',
          'Trim brown fronds at base to promote new growth',
          'Bathrooms provide ideal humidity levels'
        ]
      },
      'Monstera Deliciosa': {
        watering: 'Water weekly when top 2-3 inches of soil are dry. Reduce frequency in winter months.',
        light: 'Bright, indirect light for best fenestration. Can tolerate medium light but grows slower.',
        soil: 'Well-draining, chunky mix with orchid bark, perlite, and peat. Needs good aeration.',
        fertilizer: 'Feed monthly spring through summer with balanced liquid fertilizer. Bi-monthly in fall/winter.',
        commonIssues: 'Yellow leaves from overwatering. No leaf holes/fenestrations indicate insufficient light. Brown edges from low humidity.',
        specialTips: [
          'Aerial roots are normal - don\'t cut them off',
          'Provide moss pole or trellis for climbing support',
          'Wipe large leaves regularly to remove dust',
          'Mature plants develop dramatic split leaves'
        ]
      },
      'Bamboo Palm': {
        watering: 'Keep soil evenly moist. Water 2-3 times per week in summer, weekly in winter. Don\'t let dry out.',
        light: 'Medium to bright indirect light. Tolerates lower light but grows slower. Avoid direct sun.',
        soil: 'Rich, well-draining potting mix. Add peat moss and perlite for ideal texture.',
        fertilizer: 'Feed monthly during growing season with diluted palm fertilizer. Every 6-8 weeks in winter.',
        commonIssues: 'Brown tips from fluoride in water or underwatering. Yellow leaves indicate overwatering.',
        specialTips: [
          'Use filtered or rainwater to prevent brown tips',
          'Excellent air purifier - removes benzene and formaldehyde',
          'Mist regularly to increase humidity around plant',
          'Rarely gets pests when kept healthy'
        ]
      },
      'Dracaena': {
        watering: 'Water every 7-10 days when top 2 inches of soil dry. Sensitive to overwatering.',
        light: 'Medium, indirect light is ideal. Tolerates low light. Avoid direct sun which burns leaves.',
        soil: 'Well-draining potting mix. Add perlite for improved drainage and aeration.',
        fertilizer: 'Feed monthly during spring/summer with balanced fertilizer. Skip fall/winter feeding.',
        commonIssues: 'Brown tips from fluoride/chlorine in water or low humidity. Yellow leaves from overwatering.',
        specialTips: [
          'Use distilled or filtered water to prevent brown tips',
          'Very sensitive to fluoride - avoid tap water if possible',
          'Slow grower - don\'t expect rapid growth',
          'Lower leaves yellow naturally as plant matures'
        ]
      },
      'Philodendron': {
        watering: 'Water weekly when top inch of soil is dry. Prefers slightly moist soil.',
        light: 'Low to bright indirect light. Very adaptable to various light conditions.',
        soil: 'Well-draining, airy potting mix. Add perlite and orchid bark for best results.',
        fertilizer: 'Feed monthly during growing season with balanced fertilizer. Reduce in winter.',
        commonIssues: 'Yellow leaves from overwatering. Leggy growth indicates insufficient light. Brown tips from low humidity.',
        specialTips: [
          'Easy to propagate from stem cuttings',
          'Climbs naturally - provide support for upward growth',
          'Prune regularly to maintain bushy shape',
          'Fast grower with proper care'
        ]
      },
      'English Ivy': {
        watering: 'Water when top inch of soil is dry. Keep evenly moist but not waterlogged.',
        light: 'Bright, indirect light for best growth. Tolerates some shade. Variegated types need more light.',
        soil: 'Rich, well-draining potting mix. Add compost for nutrients.',
        fertilizer: 'Feed every 2 weeks during growing season with balanced liquid fertilizer.',
        commonIssues: 'Spider mites in dry conditions. Leaf drop from temperature fluctuations. Yellow leaves from overwatering.',
        specialTips: [
          'Increase humidity to prevent spider mites',
          'Excellent for hanging baskets or as climber',
          'Rinse leaves monthly to remove dust and pests',
          'Can be invasive outdoors - keep as houseplant only'
        ]
      },
      'Gerbera Daisy': {
        watering: 'Water regularly to keep soil moist. Water at base to keep flowers and leaves dry.',
        light: 'Bright, indirect light for best blooms. Needs at least 6 hours of light daily.',
        soil: 'Well-draining potting mix rich in organic matter. Ensure good drainage.',
        fertilizer: 'Feed weekly with bloom-boosting fertilizer during flowering season.',
        commonIssues: 'Powdery mildew from poor air circulation. Root rot from overwatering. No blooms from insufficient light.',
        specialTips: [
          'Deadhead spent flowers to encourage more blooms',
          'Releases oxygen at night - great for bedrooms',
          'Needs good air circulation to prevent fungal issues',
          'May go dormant in winter - reduce watering'
        ]
      },
      'Weeping Fig': {
        watering: 'Water weekly when top 2 inches of soil are dry. Consistent schedule important.',
        light: 'Bright, indirect light is essential. Can tolerate some direct morning sun.',
        soil: 'Well-draining potting mix. Add perlite and orchid bark for drainage.',
        fertilizer: 'Feed monthly during growing season with balanced fertilizer.',
        commonIssues: 'Leaf drop from inconsistent watering, drafts, or relocation. Yellow leaves from overwatering.',
        specialTips: [
          'Dislikes being moved - choose location carefully',
          'Maintain consistent watering schedule',
          'Can be braided or shaped when young',
          'Needs time to adjust to new environments'
        ]
      },
      'Chinese Evergreen': {
        watering: 'Water weekly when top 2 inches dry. Tolerates some neglect.',
        light: 'Low to medium light. One of the best low-light plants. Avoid direct sun.',
        soil: 'Well-draining potting mix. Add perlite for improved drainage.',
        fertilizer: 'Feed monthly during spring/summer with diluted fertilizer.',
        commonIssues: 'Brown tips from fluoride in water or low humidity. Yellow leaves from overwatering.',
        specialTips: [
          'Perfect for offices with fluorescent lighting',
          'Use filtered water for best appearance',
          'Very low maintenance and forgiving',
          'Colorful varieties add visual interest'
        ]
      },
      'Jade Plant': {
        watering: 'Water every 2-3 weeks, allowing soil to dry completely. Water monthly in winter.',
        light: 'Bright light with some direct sun. Needs at least 4 hours of light daily.',
        soil: 'Cactus/succulent mix with excellent drainage. Add extra perlite.',
        fertilizer: 'Feed monthly during spring/summer with diluted succulent fertilizer.',
        commonIssues: 'Soft stems from overwatering. Leaf drop from underwatering. Leggy growth from insufficient light.',
        specialTips: [
          'Can live for decades with proper care',
          'Mature plants may bloom with white/pink flowers',
          'Easily propagated from leaf or stem cuttings',
          'Better to underwater than overwater'
        ]
      },
      'Calathea': {
        watering: 'Keep soil consistently moist but not soggy. Water when top inch is dry.',
        light: 'Low to medium indirect light. Avoid direct sun which fades patterns.',
        soil: 'Rich, well-draining mix with peat moss. Needs moisture retention.',
        fertilizer: 'Feed monthly during growing season with diluted fertilizer.',
        commonIssues: 'Brown edges from tap water chemicals or low humidity. Curling leaves indicate underwatering.',
        specialTips: [
          'Requires high humidity - use humidifier or pebble tray',
          'Use filtered or distilled water only',
          'Leaves fold up at night - "prayer plant" behavior',
          'Mist daily for best leaf appearance'
        ]
      }
    };

    // Return specific care if available, otherwise generate based on characteristics
    if (careDatabase[plantName]) {
      return careDatabase[plantName];
    }

    // Generate generic care advice based on plant characteristics
    const waterSchedule = {
      'Low': 'Water every 2-3 weeks, allowing soil to dry completely between waterings.',
      'Medium': 'Water weekly when top 2 inches of soil are dry. Maintain consistent moisture.',
      'High': 'Water 2-3 times per week to keep soil consistently moist but not waterlogged.'
    }[plant.waterRequirement] || 'Water as needed based on soil moisture.';

    const lightAdvice = {
      'Low': 'Thrives in low to medium indirect light. Can tolerate corners and north-facing windows.',
      'Medium': 'Prefers bright, indirect light. East or west-facing windows are ideal.',
      'High': 'Needs bright, indirect light with some direct sun. South or west-facing windows work best.'
    }[plant.lightRequirement] || 'Provide appropriate lighting.';

    const difficultyTips = {
      'Easy': ['Very forgiving of occasional care mistakes', 'Great for beginners', 'Tolerates some neglect'],
      'Medium': ['Requires consistent care routine', 'Monitor regularly for issues', 'Responds well to proper care'],
      'Hard': ['Needs precise care conditions', 'Monitor daily for changes', 'Requires experience']
    }[plant.difficulty] || ['Follow care instructions carefully'];

    return {
      watering: waterSchedule,
      light: lightAdvice,
      soil: 'Well-draining potting mix appropriate for the plant type. Add perlite for improved drainage.',
      fertilizer: 'Feed monthly during spring and summer with balanced liquid fertilizer. Reduce or stop in fall/winter.',
      commonIssues: 'Monitor for yellow leaves (overwatering), brown tips (water quality/humidity), or pest infestations.',
      specialTips: difficultyTips
    };
  };

  const basicTips = getBasicCareTips();
  const seasonalTips = getSeasonalCare();
  const wateringGuide = getWateringGuide();
  const commonProblems = getCommonProblems();
  const myPlantsCare = getMyPlantsCare();

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-green-50 to-emerald-50'} pb-24`}>
      {/* Header */}
      <div className={`${isDarkMode ? 'bg-gradient-to-br from-slate-800 to-slate-900' : 'bg-gradient-to-br from-green-600 to-emerald-700'} text-white p-6 pb-8 relative z-0`}>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <OxyLifeLogo size={40} />
            <div>
              <h1 className="text-white">Plant Care Guide</h1>
              <p className="text-sm text-white/90">Keep your plants healthy & thriving</p>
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

        {/* Current Season Badge */}
        <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: seasonalTips.color + '30' }}
            >
              {seasonalTips.icon}
            </div>
            <div>
              <div className="text-sm text-white/80">Current Season</div>
              <div className="text-white">{seasonalTips.season}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-4 space-y-4">
        {/* Plant-Specific Care Advice (if user has plants) */}
        {myPlants.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <button
              onClick={() => toggleSection('myplants')}
              className="w-full flex items-center justify-between p-5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-purple-600" />
                </div>
                <div className="text-left">
                  <h2 className="text-slate-900">Your Plant Care Guide</h2>
                  <p className="text-xs text-slate-600">Specific advice for {myPlants.length} plant{myPlants.length > 1 ? 's' : ''}</p>
                </div>
              </div>
              <ChevronRight 
                className={`w-5 h-5 text-slate-400 transition-transform ${
                  expandedSection === 'myplants' ? 'rotate-90' : ''
                }`}
              />
            </button>

            {expandedSection === 'myplants' && (
              <div className="px-5 pb-5 space-y-4">
                {myPlants.map((userPlant) => {
                  const plant = plantsData.find(p => p.id === userPlant.plantId);
                  if (!plant) return null;

                  const specificCare = getPlantSpecificCare(plant.name, plant);

                  return (
                    <div 
                      key={plant.id}
                      className="border-2 border-slate-200 rounded-xl overflow-hidden"
                    >
                      {/* Plant Header */}
                      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                            <ImageWithFallback
                              src={plant.imageUrl}
                              alt={plant.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-slate-900">{plant.name}</h3>
                            <p className="text-xs text-slate-600 italic">{plant.scientificName}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-xs px-2 py-0.5 rounded-full ${
                                plant.difficulty === 'Easy' ? 'bg-green-100 text-green-700' :
                                plant.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                'bg-red-100 text-red-700'
                              }`}>
                                {plant.difficulty}
                              </span>
                              {userPlant.quantity > 1 && (
                                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full">
                                  ×{userPlant.quantity}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Care Details */}
                      <div className="p-4 space-y-3">
                        {/* Watering */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                            <Droplets className="w-4 h-4 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xs text-slate-900 mb-1">Watering Schedule</h4>
                            <p className="text-xs text-slate-600">{specificCare.watering}</p>
                          </div>
                        </div>

                        {/* Light */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                            <Sun className="w-4 h-4 text-amber-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xs text-slate-900 mb-1">Light Requirements</h4>
                            <p className="text-xs text-slate-600">{specificCare.light}</p>
                          </div>
                        </div>

                        {/* Soil */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center">
                            <Sprout className="w-4 h-4 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xs text-slate-900 mb-1">Soil & Potting</h4>
                            <p className="text-xs text-slate-600">{specificCare.soil}</p>
                          </div>
                        </div>

                        {/* Fertilizer */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                            <Sparkles className="w-4 h-4 text-emerald-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xs text-slate-900 mb-1">Fertilizing</h4>
                            <p className="text-xs text-slate-600">{specificCare.fertilizer}</p>
                          </div>
                        </div>

                        {/* Common Issues */}
                        <div className="flex gap-3">
                          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center">
                            <AlertCircle className="w-4 h-4 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xs text-slate-900 mb-1">Watch Out For</h4>
                            <p className="text-xs text-slate-600">{specificCare.commonIssues}</p>
                          </div>
                        </div>

                        {/* Special Tips */}
                        {specificCare.specialTips.length > 0 && (
                          <div className="bg-purple-50 rounded-lg p-3 border border-purple-100">
                            <h4 className="text-xs text-purple-900 mb-2 flex items-center gap-2">
                              <Sparkles className="w-3 h-3" />
                              Special Tips
                            </h4>
                            <ul className="space-y-1">
                              {specificCare.specialTips.map((tip, idx) => (
                                <li key={idx} className="text-xs text-purple-700 flex items-start gap-2">
                                  <span className="text-purple-400 mt-0.5">•</span>
                                  <span>{tip}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {onNavigateToMyPlants && (
                  <button
                    onClick={onNavigateToMyPlants}
                    className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Leaf className="w-4 h-4" />
                    View My Plants Collection
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {/* Basic Care Essentials - Collapsible */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden relative z-10">
          <button
            onClick={() => toggleSection('basics')}
            className="w-full flex items-center justify-between p-5 text-[16px]"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-left">
                <h2 className="text-slate-900">Essential Care Tips</h2>
                <p className="text-xs text-slate-600">Basic practices for healthy plants</p>
              </div>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-slate-400 transition-transform ${
                expandedSection === 'basics' ? 'rotate-90' : ''
              }`}
            />
          </button>
          
          {expandedSection === 'basics' && (
            <div className="px-5 pb-5 space-y-3">
              {basicTips.map((tip) => (
                <div
                  key={tip.id}
                  className="rounded-xl p-4"
                  style={{ backgroundColor: tip.bgColor }}
                >
                  <div className="flex items-start gap-3">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: tip.color + '30', color: tip.color }}
                    >
                      {tip.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm text-slate-900">{tip.title}</h3>
                        {tip.priority === 'high' && (
                          <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">
                            Important
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600">{tip.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Seasonal Care - Collapsible */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('seasonal')}
            className="w-full flex items-center justify-between p-5"
          >
            <div className="flex items-center gap-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: seasonalTips.color + '20', color: seasonalTips.color }}
              >
                <Calendar className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h2 className="text-slate-900">{seasonalTips.season} Care Tips</h2>
                <p className="text-xs text-slate-600">Season-specific recommendations</p>
              </div>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-slate-400 transition-transform ${
                expandedSection === 'seasonal' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {expandedSection === 'seasonal' && (
            <div className="px-5 pb-5 space-y-2">
              {seasonalTips.tips.map((tip, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mt-0.5">
                    <CheckCircle className="w-3 h-3 text-green-600" />
                  </div>
                  <p className="text-sm text-slate-700">{tip}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Watering Schedule - Collapsible */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('watering')}
            className="w-full flex items-center justify-between p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-left">
                <h2 className="text-slate-900">Watering Guide</h2>
                <p className="text-xs text-slate-600">Best times to water your plants</p>
              </div>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-slate-400 transition-transform ${
                expandedSection === 'watering' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {expandedSection === 'watering' && (
            <div className="px-5 pb-5 space-y-3">
              {wateringGuide.map((slot, index) => (
                <div
                  key={index}
                  className={`rounded-xl p-4 border-2 ${
                    slot.best 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      {slot.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm text-slate-900">{slot.time}</h3>
                        {slot.best && (
                          <span className="text-xs bg-green-200 text-green-800 px-2 py-0.5 rounded-full">
                            Best
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-900 mb-1">{slot.recommendation}</p>
                      <p className="text-xs text-slate-600">{slot.reason}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Common Problems - Collapsible */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button
            onClick={() => toggleSection('problems')}
            className="w-full flex items-center justify-between p-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-amber-600" />
              </div>
              <div className="text-left">
                <h2 className="text-slate-900">Troubleshooting</h2>
                <p className="text-xs text-slate-600">Common problems & solutions</p>
              </div>
            </div>
            <ChevronRight 
              className={`w-5 h-5 text-slate-400 transition-transform ${
                expandedSection === 'problems' ? 'rotate-90' : ''
              }`}
            />
          </button>

          {expandedSection === 'problems' && (
            <div className="px-5 pb-5 space-y-3">
              {commonProblems.map((item, index) => (
                <div
                  key={index}
                  className="rounded-xl p-4 bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">{item.icon}</span>
                    <div className="flex-1">
                      <h3 className="text-sm text-slate-900 mb-1">{item.problem}</h3>
                      <p className="text-xs text-slate-600 mb-2">
                        <span className="font-medium">Causes:</span> {item.causes.join(', ')}
                      </p>
                      <div className="flex items-start gap-2 bg-white rounded-lg p-2">
                        <Info className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-slate-700">{item.solution}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pro Tips Card */}
        <div className="bg-gradient-to-br from-emerald-600 to-green-700 rounded-2xl p-6 text-white shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <h2 className="text-white">Pro Tips</h2>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-white mb-1">Group plants with similar needs</p>
                <p className="text-xs text-white/80">Makes care easier and creates better microclimate</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-white mb-1">Use room temperature water</p>
                <p className="text-xs text-white/80">Cold water can shock roots, warm water encourages fungus</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-white mb-1">Observe your plants daily</p>
                <p className="text-xs text-white/80">Early detection of issues makes treatment much easier</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm text-white mb-1">Less is more with fertilizer</p>
                <p className="text-xs text-white/80">Over-fertilizing causes more harm than under-fertilizing</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}