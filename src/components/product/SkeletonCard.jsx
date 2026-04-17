import React from "react";

export default function SkeletonCard() {
  return (
    <div className="relative flex flex-col rounded-2xl bg-white/5 backdrop-blur-md border border-white/5 p-4 animate-pulse h-[360px]">
      {/* Image Skeleton */}
      <div className="w-full h-48 bg-white/10 rounded-xl mb-4"></div>
      
      {/* Category Badge Skeleton */}
      <div className="h-5 w-24 bg-white/10 rounded-full mb-3"></div>
      
      {/* Title Skeleton */}
      <div className="h-6 w-3/4 bg-white/10 rounded mb-2"></div>
      <div className="h-6 w-1/2 bg-white/10 rounded mb-auto"></div>
      
      {/* Footer Skeleton (Price & Button) */}
      <div className="flex items-center justify-between mt-4">
        <div className="h-7 w-20 bg-white/10 rounded"></div>
        <div className="h-10 w-28 bg-white/10 rounded-lg"></div>
      </div>
    </div>
  );
}
