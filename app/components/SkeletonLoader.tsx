export function SkeletonCard({ className = "" }: { className?: string }) {
    return (
        <div className={`animate-pulse rounded-xl bg-gray-200 ${className}`} />
    );
}

export function DashboardSkeleton() {
    return (
        <div>
            <div className="mb-8 space-y-2">
                <div className="h-8 w-48 animate-pulse rounded-lg bg-gray-200" />
                <div className="h-4 w-72 animate-pulse rounded-lg bg-gray-200" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[1, 2, 3, 4].map((i) => (
                    <SkeletonCard key={i} className="h-32" />
                ))}
            </div>
            <SkeletonCard className="h-64" />
        </div>
    );
}
