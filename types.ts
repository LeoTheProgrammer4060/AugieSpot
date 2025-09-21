
export enum Feature {
  Quiet = "Quiet Zone",
  Group = "Group Study",
  Coffee = "Coffee Nearby",
  Outlets = "Power Outlets",
  Comfy = "Comfy Seating",
  Computers = "Computers Available",
  Views = "Good Views",
  Printing = "Printing Available",
}

export interface StudyLocation {
  id: number;
  name: string;
  building: string;
  description: string;
  image: string;
  coords: { x: number; y: number }; // Percentage-based coordinates for the map overlay
  features: Feature[];
}
