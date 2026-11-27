interface AuthPageSkeletonProps {
  fieldCount: number;
}

export default function AuthPageSkeleton({ fieldCount }: AuthPageSkeletonProps) {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div
        role="status"
        aria-label="অথেনটিকেশন লোড হচ্ছে"
        aria-busy="true"
        className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl"
      >
        <span className="sr-only">অথেনটিকেশন লোড হচ্ছে</span>
        <div className="animate-pulse space-y-8">
          <div className="space-y-3 text-center">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-emerald-100" />
            <div className="mx-auto h-7 w-3/4 rounded bg-slate-200" />
            <div className="mx-auto h-4 w-2/3 rounded bg-slate-100" />
          </div>

          <div className="space-y-4">
            {Array.from({ length: fieldCount }, (_, index) => (
              <div key={index} className="space-y-2">
                <div className="h-4 w-1/4 rounded bg-slate-200" />
                <div className="h-11 w-full rounded-xl bg-slate-100" />
              </div>
            ))}
            <div className="h-12 w-full rounded-xl bg-emerald-100" />
          </div>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <div className="h-4 w-10 rounded bg-slate-100" />
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="h-10 rounded-xl bg-slate-100" />
            <div className="h-10 rounded-xl bg-slate-100" />
          </div>

          <div className="mx-auto h-4 w-2/3 rounded bg-slate-100" />
        </div>
      </div>
    </div>
  );
}
