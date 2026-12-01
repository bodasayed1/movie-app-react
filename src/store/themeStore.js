import { create } from "zustand";
import { persist } from "zustand/middleware";
import { applyTheme } from "../utils/applyTheme";

export const useThemeStore = create(
  persist(
    (set) => ({
      theme: "dark",
      toggleTheme: () =>
        set((state) => {
          const newTheme = state.theme === "dark" ? "light" : "dark";
          applyTheme(newTheme);
          return { theme: newTheme };
        }),
      setTheme: (theme) => {
        set({ theme });
        applyTheme(theme);
      },
    }),
    {
      name: "boda-movies-theme",
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme);
        }
      },
    },
  ),
);



// import { create } from "zustand";
// import { persist } from "zustand/middleware";
// import { applyTheme } from "../utils/applyTheme";

// export const useThemeStore = create(
//   persist(
//     (set, get) => ({
//       theme: "dark",
//       toggleTheme: () => {
//         const newTheme = get().theme === "dark" ? "light" : "dark";
//         set({ theme: newTheme });
//         applyTheme(newTheme);
//       },
//       setTheme: (theme) => {
//         set({ theme });
//         applyTheme(theme);
//       },
//     }),
//     {
//       name: "boda-movies-theme",
//       onRehydrateStorage: () => (state) => {
//         if (state) {
//           applyTheme(state.theme);
//         }
//       },
//     },
//   ),
// );

// // import { create } from "zustand";
// // import { persist } from "zustand/middleware";
// // import { applyTheme } from "../utils/applyTheme";

// // export const useThemeStore = create(
// //   persist(
// //     (set) => ({
// //       theme: "dark",
// //       toggleTheme: () =>
// //         set((state) => {
// //           const newTheme = state.theme === "light" ? "dark" : "light";
// //           applyTheme(newTheme);
// //         }),

// //       setTheme: (theme) => {
// //         applyTheme(theme);
// //         set({ theme });
// //       },
// //     }),
// //     {
// //       name: "theme",

// //       onRehydrateStorage: () => (state) => {
// //         if (state) {
// //           applyTheme(state.theme);
// //         }
// //       },
// //     },
// //   ),
// // );




