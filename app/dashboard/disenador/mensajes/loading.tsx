import { Skeleton } from "@/components/ui/skeleton"
import ProfessionalDashboardLayout from "@/components/layouts/designer-dashboard-layout"

export default function Loading() {
  return (
    <ProfessionalDashboardLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">
        <div className="md:col-span-1">
          <div className="h-full bg-background/30 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-white/10">
              <Skeleton className="h-8 w-40 mb-4" />
              <Skeleton className="h-10 w-full" />
            </div>
            <div className="p-4 space-y-4">
              {Array(5)
                .fill(0)
                .map((_, i) => (
                  <div key={i} className="flex gap-3">
                    <Skeleton className="h-12 w-12 rounded-full" />
                    <div className="flex-1">
                      <Skeleton className="h-4 w-24 mb-2" />
                      <Skeleton className="h-3 w-16 mb-2" />
                      <Skeleton className="h-3 w-full" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>

        <div className="md:col-span-2">
          <div className="h-full bg-background/30 backdrop-blur-md border border-white/20 rounded-lg overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center gap-3">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div>
                <Skeleton className="h-4 w-32 mb-2" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <div className="flex-1 p-4 h-[calc(100%-8rem)]">
              <div className="flex justify-center items-center h-full">
                <Skeleton className="h-16 w-16 rounded-full" />
              </div>
            </div>
            <div className="p-4 border-t border-white/10">
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        </div>
      </div>
    </ProfessionalDashboardLayout>
  )
}
