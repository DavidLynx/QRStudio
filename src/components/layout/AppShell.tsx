import { Footer } from "./Footer";
import { Header } from "./Header";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen text-ink">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
