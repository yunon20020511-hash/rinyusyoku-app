"use client";

export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 animate-pulse">
      <div className="flex items-center justify-between mb-3">
        <div className="h-4 bg-gray-200 rounded-full w-16" />
        <div className="h-4 bg-gray-200 rounded-full w-12" />
      </div>
      <div className="h-6 bg-gray-200 rounded-full w-3/4 mb-4" />
      <div className="flex flex-wrap gap-1.5 mb-4">
        <div className="h-5 bg-gray-200 rounded-full w-14" />
        <div className="h-5 bg-gray-200 rounded-full w-16" />
        <div className="h-5 bg-gray-200 rounded-full w-12" />
      </div>
      <div className="border-t border-gray-100 pt-3">
        <div className="flex gap-2 flex-wrap">
          <div className="h-5 bg-gray-200 rounded-full w-20" />
          <div className="h-5 bg-gray-200 rounded-full w-20" />
          <div className="h-5 bg-gray-200 rounded-full w-20" />
        </div>
        <div className="mt-2 h-4 bg-gray-200 rounded-full w-24" />
      </div>
    </div>
  );
}
