/* =============================== Dashboard Loading ================================ */
export default function DashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-28 bg-muted rounded-xl" />
        ))}
      </div>

      <div className="h-40 bg-muted rounded-xl" />
    </div>
  );
}
