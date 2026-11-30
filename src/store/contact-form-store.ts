import { create } from "zustand";

type PopupState = {
  open: boolean;
  status: "success" | "error" | "info";
  title: string;
  description: string;
  mailtoUrl?: string;
};

type ContactFormState = {
  popup: PopupState;
  openPopup: (popup: Omit<PopupState, "open">) => void;
  closePopup: () => void;
};

export const useContactFormStore = create<ContactFormState>((set) => ({
  popup: {
    open: false,
    status: "info",
    title: "",
    description: "",
  },
  openPopup: (popup) =>
    set({
      popup: {
        ...popup,
        open: true,
      },
    }),
  closePopup: () =>
    set((state) => ({
      popup: {
        ...state.popup,
        open: false,
      },
    })),
}));
