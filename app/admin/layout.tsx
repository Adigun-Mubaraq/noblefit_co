import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "LAGOS Admin | Content Management",
  description: "Manage products, content, and promotions for the LAGOS storefront.",
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
