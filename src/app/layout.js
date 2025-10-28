import "./globals.css";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import dynamic from "next/dynamic";
import TanstackProvider from "@/providers/tanstack-provider";
import SessionSync from "@/providers/session-provider";
import AuthProvider from "@/providers/auth-provider";
import { Toaster } from "react-hot-toast";
// import AgoraProvider from "@/providers/agora-provider";

const akira = localFont({
  src: "../../public/fonts/AkiraExpanded.otf",
  variable: "--font-akira",
});
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "CALLIFY",
  description: "Platform for creators and talents",
};
const DynamicAgoraProvider = dynamic(
  () => import('@/providers/AgoraProvider'),
  { ssr: false }
);
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${akira.variable}`}>
        <TanstackProvider>
          {/* <AuthProvider> */}
            <DynamicAgoraProvider>

              {/* <SessionSync /> */}
              {children}
              <Toaster
                position="top-right"
                reverseOrder={false}
                gutter={8}
                containerClassName=""
                containerStyle={{}}
                toastOptions={{
                  // Define default options
                  className: '',
                  duration: 4000,
                  style: {
                    background: '#fff',
                    color: '#333',
                    border: '1px solid #e0e0e0',
                    borderRadius: '10px',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                  },
                }}
              />
            </DynamicAgoraProvider>
          {/* </AuthProvider> */}
        </TanstackProvider>
      </body>
    </html>
  );
}
