export default function Template({ children }: { children: React.ReactNode }) {
  return (<>
    <div className="curtain pointer-events-none fixed inset-0 z-[70] bg-forest-ink" aria-hidden="true" />
    {children}
  </>);
}
