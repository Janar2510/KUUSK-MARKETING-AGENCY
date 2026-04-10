import 'server-only';
import { type Locale } from './config';

const dictionaries = {
  en: () => import('./dictionaries/en.json').then((module) => module.default),
  et: () => import('./dictionaries/et.json').then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => {
  const dictionaryLoader = dictionaries[locale] || dictionaries.et;
  return dictionaryLoader();
};
