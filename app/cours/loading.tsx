// app/cours/loading.tsx
export default function Loading() {
  return (
    <div className="container-custom py-12">
      <div className="animate-pulse">
        <div className="mb-8 h-8 w-48 rounded bg-gray-200"></div>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="h-64 rounded bg-gray-200"></div>
          <div className="h-64 rounded bg-gray-200"></div>
          <div className="h-64 rounded bg-gray-200"></div>
        </div>
      </div>
    </div>
  )
}