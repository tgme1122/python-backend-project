import Header from "./Headers";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Header />
      <main>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          {children}
        </div>
      </main>
    </div>
  );
}
