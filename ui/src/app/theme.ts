import { faCircleHalfStroke, faMoon, faSun  } from "@fortawesome/free-solid-svg-icons";
import { Theme } from "./interfaces/theme";


export const Themes: Theme[] = [
  {
    id: 'light',
    displayName: 'Clar',
    icon: faSun,
  },
  {
    id: 'dark',
    displayName: 'Fosc',
    icon: faMoon,
  },
  {
    id: 'auto',
    displayName: 'Automàtic',
    icon: faCircleHalfStroke,
  },
];
