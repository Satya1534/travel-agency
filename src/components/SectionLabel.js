export default function SectionLabel({ children }) {
  return (
    <p className="flex items-center gap-3 font-body text-xs font-medium uppercase tracking-wides text-akane">
      <span className="h-px w-8 bg-akane" aria-hidden="true" />
      {children}
    </p>
  );
}
