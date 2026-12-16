export default function StudyLoading() {
  return (
    <div className="grid gap-4" aria-busy="true">
      <div className="skeleton h-8 w-40" />
      <div className="skeleton h-28 w-full" />
      <div className="skeleton h-36 w-full" />
      <div className="grid grid-cols-2 gap-3">
        <div className="skeleton h-16" />
        <div className="skeleton h-16" />
      </div>
    </div>
  );
}
