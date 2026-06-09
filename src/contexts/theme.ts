import IconSun from "/images/icon-sun.svg";
import MoonIcon from "/images/icon-moon.svg";

export const themeConfig = {
  light: {
    name: "light",
    layout: {
      heroClass: 'theme-light',
      backgroundColor: "bg-gray-300",
      textColor: "text-navy-900",
    },
    todo: {
      backgroundColor: "bg-gray-50",
      borderColor: "border-navy-850",
      textColor: "text-navy-900",
    },
    icon: MoonIcon,
  },
  dark: {
    name: "dark",
    layout: {
      heroClass: 'theme-dark',
      backgroundColor: "bg-slate-900",
      textColor: "text-purple-100",
    },
    todo: {
      backgroundColor: "bg-navy-900",
      borderColor: "border-purple-700",
      textColor: "text-purple-100",
    },
    icon: IconSun,
  },
};
