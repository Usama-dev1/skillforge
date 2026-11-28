import { create } from "zustand";

export type Theme = "dark" | "light";
export type EditorPane = "code" | "preview";

type UiState = {
  theme: Theme;
  menuOpen: boolean;
  mobileMenuOpen: boolean;
  editorPane: EditorPane;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setMenuOpen: (open: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;
  setEditorPane: (pane: EditorPane) => void;
};

// WHY: Zustand holds UI-only state (never server data). TanStack Query owns API
// data, which keeps re-renders local to the components that need them.
export const useUiStore = create<UiState>((set) => ({
  theme: "light",
  menuOpen: false,
  mobileMenuOpen: false,
  editorPane: "preview",
  setTheme: (theme) => set({ theme }),
  toggleTheme: () => set((state) => ({ theme: state.theme === "dark" ? "light" : "dark" })),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setEditorPane: (editorPane) => set({ editorPane }),
}));
