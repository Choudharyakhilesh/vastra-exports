// app/(website)/layout.tsx
"use client";

import { ReactNode } from "react";
import { Header } from "@/components/website/comman/header";
import { AuthProvider } from "@/components/context/AuthContext";
import { CartProvider } from "@/components/context/CartContext";
import { VKFooter } from "@/components/website/footer/VKFooter";
import NextTopLoader from "nextjs-toploader";
import StickyDrawer from "@/components/website/inquiry-form/sticky-drawer";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <CartProvider>
        <NextTopLoader showSpinner={false} color="#cc9547" />
        <div className="side-padding">
          <Header />
          {/* <StickyDrawer /> */}
          {children}
          <VKFooter />
        </div>
      </CartProvider>
    </AuthProvider>
  );
}
