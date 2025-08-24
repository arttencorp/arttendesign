import { Skeleton } from "@/components/ui/skeleton"

export default function SEOLoading() {
  return (
    <div className="container mx-auto py-8">
      <Skeleton className="h-10 w-64 mb-6" />

      <div className="bg-gray-900 rounded-lg p-6 mb-8">
        <Skeleton className="h-8 w-80 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-3/4 mb-6" />

        <Skeleton className="h-[630px] w-full max-w-[1200px] mx-auto" style={{ aspectRatio: "1200/630" }} />
      </div>

      <div className="bg-gray-900 rounded-lg p-6">
        <Skeleton className="h-8 w-48 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-5/6 mb-4" />

        <div className="bg-gray-800 p-4 rounded-md">
          <Skeleton className="h-40 w-full" />
        </div>
      </div>
    </div>
  )
}
