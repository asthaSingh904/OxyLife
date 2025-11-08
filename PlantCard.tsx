import { Plant } from '../types/plant';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Leaf, Wind, Droplets, Sun } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PlantCardProps {
  plant: Plant;
  onClick: () => void;
}

export function PlantCard({ plant, onClick }: PlantCardProps) {
  return (
    <Card 
      className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onClick}
    >
      <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <ImageWithFallback
          src={plant.imageUrl}
          alt={plant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur">
            Score: {plant.airPurificationScore}/10
          </Badge>
        </div>
      </div>
      
      <CardContent className="p-4">
        <h3 className="mb-1">{plant.name}</h3>
        <p className="text-sm text-muted-foreground mb-3 italic">{plant.scientificName}</p>
        
        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="flex items-center gap-2 bg-green-50 dark:bg-green-950 p-2 rounded">
            <Wind className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">CO₂ Absorbed</p>
              <p className="text-sm">{plant.co2AbsorbanceRate}g/day</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-950 p-2 rounded">
            <Leaf className="w-4 h-4 text-blue-600 dark:text-blue-400 flex-shrink-0" />
            <div>
              <p className="text-xs text-muted-foreground">O₂ Produced</p>
              <p className="text-sm">{plant.o2EmissionRate}g/day</p>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline" className="text-xs">
            <Sun className="w-3 h-3 mr-1" />
            {plant.lightRequirement} Light
          </Badge>
          <Badge variant="outline" className="text-xs">
            <Droplets className="w-3 h-3 mr-1" />
            {plant.waterRequirement} Water
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}