
import type { StudyLocation } from './types';
import { Feature } from './types';

export const CAMPUS_MAP_URL = 'https://map.concept3d.com/?id=415#!ct/17279?s/?mc/41.507222453005795,-90.55168204091996?z/17?lvl/0?share'; // A stylized, generic map

export const STUDY_LOCATIONS: StudyLocation[] = [
  {
    id: 1,
    name: "Tredway Library - Main Floor",
    building: "Tredway Library",
    description: "The heart of campus research. The main floor offers collaborative spaces, computer access, and reference desks. Can be buzzy.",
    image: "https://picsum.photos/seed/tredway1/600/400",
    coords: { x: 45, y: 55 },
    features: [Feature.Group, Feature.Computers, Feature.Outlets, Feature.Printing],
  },
  {
    id: 2,
    name: "Tredway Library - 3rd Floor (Quiet)",
    building: "Tredway Library",
    description: "The designated quiet floor. Perfect for intense, focused study sessions with individual carrels and great views of the slough.",
    image: "https://picsum.photos/seed/tredway3/600/400",
    coords: { x: 46, y: 54 },
    features: [Feature.Quiet, Feature.Outlets, Feature.Views],
  },
  {
    id: 3,
    name: "Gerber Center Brew",
    building: "Gerber Center",
    description: "A lively spot fueled by caffeine. Great for casual group meetings or catching up on reading with a coffee in hand.",
    image: "https://picsum.photos/seed/gerber/600/400",
    coords: { x: 55, y: 48 },
    features: [Feature.Coffee, Feature.Group, Feature.Outlets],
  },
  {
    id: 4,
    name: "Olin Hall - Atrium",
    building: "Olin Hall of Science",
    description: "A bright, open atrium with plenty of natural light. The whiteboards and large tables make it ideal for science and math study groups.",
    image: "https://picsum.photos/seed/olin/600/400",
    coords: { x: 38, y: 35 },
    features: [Feature.Group, Feature.Views, Feature.Outlets],
  },
  {
    id: 5,
    name: "Hanson Hall of Science - Lobby",
    building: "Hanson Hall of Science",
    description: "Features comfy chairs and a quieter atmosphere than other main building lobbies. Good for a quick study session between classes.",
    image: "https://picsum.photos/seed/hanson/600/400",
    coords: { x: 28, y: 65 },
    features: [Feature.Comfy, Feature.Quiet, Feature.Outlets],
  },
  {
    id: 6,
    name: "Old Main - 4th Floor Nooks",
    building: "Old Main",
    description: "Historic and peaceful. Find a hidden nook on the top floor for a truly quiet and focused study environment away from the crowds.",
    image: "https://picsum.photos/seed/oldmain/600/400",
    coords: { x: 52, y: 30 },
    features: [Feature.Quiet, Feature.Views, Feature.Comfy],
  },
  {
    id: 7,
    name: "Swenson Hall - Computer Lab",
    building: "Swenson Hall of Geosciences",
    description: "The go-to spot for specialized software and powerful computers. Excellent for GIS, data analysis, or any computer-intensive work.",
    image: "https://picsum.photos/seed/swenson/600/400",
    coords: { x: 32, y: 42 },
    features: [Feature.Computers, Feature.Quiet, Feature.Printing, Feature.Outlets],
  },
];
