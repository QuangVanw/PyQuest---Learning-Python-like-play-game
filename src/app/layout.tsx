import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:"PyQuest – Học Python như chơi game",
  description:"Học Python qua nhiệm vụ, chạy mã thật và mở khóa các thế giới.",
};
export default function RootLayout({children}: {children:React.ReactNode}) {
  return <html lang="vi"><body>{children}</body></html>;
}