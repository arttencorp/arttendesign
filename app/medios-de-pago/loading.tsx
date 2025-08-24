import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-gray-900 text-white">
      <div className="container max-w-3xl mx-auto px-4 py-16">
        <Skeleton className="h-10 w-64 mx-auto mb-8 bg-white/10" />

        <div className="space-y-8">
          <Skeleton className="h-64 w-full rounded-lg bg-white/5" />
          <Skeleton className="h-80 w-full rounded-lg bg-white/5" />
          <Skeleton className="h-12 w-full rounded-md bg-white/5" />
        </div>
      </div>
    </div>
  )
}
