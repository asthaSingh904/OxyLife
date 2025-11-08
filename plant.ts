export interface Plant {
  id: string;
  name: string;
  scientificName: string;
  imageUrl: string;
  co2AbsorbanceRate: number; // grams per day
  o2EmissionRate: number; // grams per day
  airPurificationScore: number; // 1-10
  lightRequirement: 'Low' | 'Medium' | 'High';
  waterRequirement: 'Low' | 'Medium' | 'High';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  benefits: string[];
  description: string;
}

export interface UserPlant {
  plantId: string;
  quantity: number;
}
