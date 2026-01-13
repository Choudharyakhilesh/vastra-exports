
import httpClient from "@/lib/http-client";
import { API_PREFIX, ApiRoutes } from "@/constants/api-routes";

import { create } from "zustand";
import { enqueueSnackbar } from "notistack";

export type IResponseType = {
  status: boolean | string;
  message: string;
  data: Record<string, unknown> | null;
};

export type IStore = {
  createInquiryLoading: boolean;
  apiCreateInquiry: (data: object) => Promise<IResponseType | null>;
};

export const useInquiryManagementStore = create<IStore>((set, get) => ({
  createInquiryLoading: false,

  apiCreateInquiry: async (data) => {
    try {
      set({ createInquiryLoading: true });

      const response = await httpClient.post(`/${API_PREFIX.SUPPORT}/enquiry-submit`, data);
      const resp = response?.data;
      console.log("response", resp);

      if (resp?.status === "SUCCESS") {

        enqueueSnackbar(resp?.message, { variant: 'success' });

      }

      set({ createInquiryLoading: false });
      return resp;
    } catch (error) {
      const err = error as { response?: { data?: string } };
      return err.response?.data ?? null;
    } finally {
      set({ createInquiryLoading: false });
    }
  },
}));
