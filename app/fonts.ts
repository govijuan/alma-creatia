import localFont from "next/font/local";

// Configuration for The Seasons
export const theSeasons = localFont({
  src: "./fonts/TheSeasons-Regular.woff2", // Adjust filename if different
  variable: "--font-the-seasons",
  display: "swap",
});

// Configuration for Hello Paris Serif
export const helloParisSerif = localFont({
  src: "./fonts/HelloParisSerif-Regular.woff2", // Adjust filename if different
  variable: "--font-hello-paris",
  display: "swap",
});

// Configuration for Alma Creatia Icons (symbol font)
export const almaCreatiaIcons = localFont({
  src: "./fonts/AlmaCreatia-icons-font.woff2",
  variable: "--font-alma-creatia-icons",
  display: "swap",
});
