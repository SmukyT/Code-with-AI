import { IdeaCategory } from '../types';

export const IDEA_CATEGORIES: IdeaCategory[] = [
  {
    id: 'zdrowie',
    name: 'Zdrowie i samopoczucie',
    description: 'Sen, ruch, nawodnienie, zdrowy posiłek, regeneracja lub wizyta u lekarza.',
    iconName: 'Heart',
  },
  {
    id: 'praca',
    name: 'Praca i projekty',
    description: 'Najtrudniejsze zadanie (Eat That Frog), kluczowy e-mail, domknięcie etapu.',
    iconName: 'Briefcase',
  },
  {
    id: 'finanse',
    name: 'Finanse osobiste',
    description: 'Opłacenie rachunku, przegląd budżetu, anulowanie zbędnej subskrypcji.',
    iconName: 'Wallet',
  },
  {
    id: 'nauka',
    name: 'Nauka i rozwój',
    description: 'Jeden rozdział książki, 20 minut z językiem obcym, nowa umiejętność.',
    iconName: 'BookOpen',
  },
  {
    id: 'dom',
    name: 'Dom i organizacja',
    description: 'Uporządkowanie biurka, naprawa drobnej usterki, zakupy na tydzień.',
    iconName: 'Home',
  },
  {
    id: 'hobby',
    name: 'Hobby i relaks',
    description: 'Twórcza praca, spacer na świeżym powietrzu, czas na pasję bez pośpiechu.',
    iconName: 'Smile',
  },
];
