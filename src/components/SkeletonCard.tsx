export default function SkeletonCard() {
  return (
    <div className="rounded-2xl border p-4">
      <div className="skeleton w-full aspect-square rounded-xl" />
      <div className="skeleton h-4 w-3/4 mt-4 rounded"></div>
      <div className="skeleton h-4 w-1/2 mt-2 rounded"></div>
      <div className="skeleton h-10 w-full mt-4 rounded-xl"></div>
    </div>
  );
}
