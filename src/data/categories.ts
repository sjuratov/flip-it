import type { Category } from '../types';
import {
  animalPhrases,
  sportPhrases,
  musicPhrases,
  moviesTvPhrases,
  foodDrinkPhrases,
} from './categories-batch1.ts';
import {
  geographyPhrases,
  videoGamePhrases,
  booksStoriesPhrases,
  superheroesCartoonsPhrases,
  scienceNaturePhrases,
} from './categories-batch2.ts';
import {
  jobsPhrases,
  holidaysPhrases,
  everydayLifePhrases,
  travelAdventurePhrases,
  funnySillyPhrases,
} from './categories-batch3.ts';
import { famousPeoplePhrases, historyPhrases, mythsLegendsPhrases } from './categories-batch4.ts';
import { inventionsTechnologyPhrases, artArtistsPhrases, fashionStylePhrases } from './categories-batch5.ts';
import { brandsLogosPhrases, internetSocialMediaPhrases } from './categories-batch6.ts';
import { vehiclesPhrases, sayingsIdiomsPhrases } from './categories-batch7.ts';
import { withDifficulties } from './difficulty.ts';

export const categories: Category[] = [
  {
    id: 'animals',
    name: 'Animals',
    icon: '🐾',
    phrases: withDifficulties(animalPhrases),
  },
  {
    id: 'sport',
    name: 'Sport',
    icon: '⚽',
    phrases: withDifficulties(sportPhrases),
  },
  {
    id: 'music',
    name: 'Music',
    icon: '🎵',
    phrases: withDifficulties(musicPhrases),
  },
  {
    id: 'movies-tv',
    name: 'Movies & TV',
    icon: '🎬',
    phrases: withDifficulties(moviesTvPhrases),
  },
  {
    id: 'food',
    name: 'Food & Drink',
    icon: '🍕',
    phrases: withDifficulties(foodDrinkPhrases),
  },
  {
    id: 'geography',
    name: 'Geography',
    icon: '🌍',
    phrases: withDifficulties(geographyPhrases),
  },
  {
    id: 'video-games',
    name: 'Video Games',
    icon: '🎮',
    phrases: withDifficulties(videoGamePhrases),
  },
  {
    id: 'books-stories',
    name: 'Books & Stories',
    icon: '📚',
    phrases: withDifficulties(booksStoriesPhrases),
  },
  {
    id: 'superheroes-cartoons',
    name: 'Superheroes & Cartoons',
    icon: '🦸',
    phrases: withDifficulties(superheroesCartoonsPhrases),
  },
  {
    id: 'science-nature',
    name: 'Science & Nature',
    icon: '🔬',
    phrases: withDifficulties(scienceNaturePhrases),
  },
  {
    id: 'jobs',
    name: 'Jobs & Professions',
    icon: '💼',
    phrases: withDifficulties(jobsPhrases),
  },
  {
    id: 'holidays',
    name: 'Holidays & Celebrations',
    icon: '🎉',
    phrases: withDifficulties(holidaysPhrases),
  },
  {
    id: 'everyday-life',
    name: 'Everyday Life',
    icon: '🏠',
    phrases: withDifficulties(everydayLifePhrases),
  },
  {
    id: 'travel-adventure',
    name: 'Travel & Adventure',
    icon: '🌊',
    phrases: withDifficulties(travelAdventurePhrases),
  },
  {
    id: 'funny-silly',
    name: 'Funny & Silly',
    icon: '😂',
    phrases: withDifficulties(funnySillyPhrases),
  },
  {
    id: 'famous-people',
    name: 'Famous People',
    icon: '⭐',
    phrases: withDifficulties(famousPeoplePhrases),
  },
  {
    id: 'history',
    name: 'History',
    icon: '📜',
    phrases: withDifficulties(historyPhrases),
  },
  {
    id: 'myths-legends',
    name: 'Myths & Legends',
    icon: '🐉',
    phrases: withDifficulties(mythsLegendsPhrases),
  },
  {
    id: 'inventions-technology',
    name: 'Inventions & Technology',
    icon: '💡',
    phrases: withDifficulties(inventionsTechnologyPhrases),
  },
  {
    id: 'art-artists',
    name: 'Art & Artists',
    icon: '🎨',
    phrases: withDifficulties(artArtistsPhrases),
  },
  {
    id: 'fashion-style',
    name: 'Fashion & Style',
    icon: '👗',
    phrases: withDifficulties(fashionStylePhrases),
  },
  {
    id: 'brands-logos',
    name: 'Brands & Logos',
    icon: '🏷️',
    phrases: withDifficulties(brandsLogosPhrases),
  },
  {
    id: 'vehicles',
    name: 'Vehicles',
    icon: '🚗',
    phrases: withDifficulties(vehiclesPhrases),
  },
  {
    id: 'sayings-idioms',
    name: 'Sayings & Idioms',
    icon: '💬',
    phrases: withDifficulties(sayingsIdiomsPhrases),
  },
  {
    id: 'internet-social-media',
    name: 'Internet & Social Media',
    icon: '📱',
    phrases: withDifficulties(internetSocialMediaPhrases),
  },
];
