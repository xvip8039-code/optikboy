import { useStorage } from './useStorage';
import { seed } from '../data/adminData';

export const useCollection = (name) => useStorage(`pg-${name}`, seed[name]);
