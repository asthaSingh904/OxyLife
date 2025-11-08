import { Plant } from '../types/plant';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { X, Leaf, Wind, Droplets, Sun, TrendingUp, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Progress } from './ui/progress';

interface PlantDetailProps {
  plant: Plant;
  onClose: () => void;
}

export function PlantDetail({ plant, onClose }: PlantDetailProps) {
  return (
    <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
      <div className="min-h-full">
        <div className="relative h-64 w-full overflow-hidden">
          <ImageWithFallback
            src={plant.imageUrl}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
          
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 bg-background/80 backdrop-blur"
            onClick={onClose}
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="px-6 pb-6 -mt-12 relative">
          <div className="bg-background rounded-lg p-6 shadow-lg border">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h1 className="mb-1">{plant.name}</h1>
                <p className="text-muted-foreground italic">{plant.scientificName}</p>
              </div>
              <Badge variant="default" className="bg-green-600">
                <Award className="w-3 h-3 mr-1" />
                {plant.airPurificationScore}/10
              </Badge>
            </div>
            
            <p className="text-muted-foreground mt-4">{plant.description}</p>
            
            <div className="mt-6 space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Wind className="w-5 h-5 text-green-600 dark:text-green-400" />
                    <span>CO₂ Absorption Rate</span>
                  </div>
                  <span className="text-green-600 dark:text-green-400">{plant.co2AbsorbanceRate}g/day</span>
                </div>
                <Progress value={plant.co2AbsorbanceRate * 3} className="h-2" />
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Leaf className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    <span>O₂ Emission Rate</span>
                  </div>
                  <span className="text-blue-600 dark:text-blue-400">{plant.o2EmissionRate}g/day</span>
                </div>
                <Progress value={plant.o2EmissionRate * 4.2} className="h-2" />
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    <span>Air Purification Score</span>
                  </div>
                  <span className="text-purple-600 dark:text-purple-400">{plant.airPurificationScore}/10</span>
                </div>
                <Progress value={plant.airPurificationScore * 10} className="h-2" />
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="mb-3">Care Requirements</h3>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-muted p-3 rounded-lg text-center">
                  <Sun className="w-6 h-6 mx-auto mb-2 text-yellow-600 dark:text-yellow-400" />
                  <p className="text-sm text-muted-foreground">Light</p>
                  <p className="text-sm">{plant.lightRequirement}</p>
                </div>
                
                <div className="bg-muted p-3 rounded-lg text-center">
                  <Droplets className="w-6 h-6 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                  <p className="text-sm text-muted-foreground">Water</p>
                  <p className="text-sm">{plant.waterRequirement}</p>
                </div>
                
                <div className="bg-muted p-3 rounded-lg text-center">
                  <Award className="w-6 h-6 mx-auto mb-2 text-green-600 dark:text-green-400" />
                  <p className="text-sm text-muted-foreground">Difficulty</p>
                  <p className="text-sm">{plant.difficulty}</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6">
              <h3 className="mb-3">Key Benefits</h3>
              <div className="flex flex-wrap gap-2">
                {plant.benefits.map((benefit, index) => (
                  <Badge key={index} variant="secondary">
                    {benefit}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
