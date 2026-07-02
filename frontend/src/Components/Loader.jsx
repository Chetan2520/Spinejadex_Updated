import React from "react";

export const Spinner = ({ size = "md", color = "text-indigo-600" }) => {
  const sizeClasses = {
    sm: "w-5 h-5",
    md: "w-8 h-8",
    lg: "w-12 h-12",
  };

  return (
    <div className="flex justify-center items-center">
      <svg
        className={`animate-spin ${sizeClasses[size]} ${color}`}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
    </div>
  );
};

export const Skeleton = ({ className = "", variant = "text" }) => {
  const baseClasses = "animate-pulse bg-gray-200 rounded";

  const variantClasses = {
    text: "h-4 w-full",
    circular: "rounded-full",
    rectangular: "h-full w-full",
  };

  return (
    <div
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
    ></div>
  );
};

export const TableSkeleton = ({ rows = 5, cols = 4 }) => {
  return (
    <div className="w-full animate-pulse">
      <div className="h-10 bg-gray-200 rounded mb-4 w-full"></div>
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="flex gap-4 mb-4">
          {[...Array(cols)].map((_, j) => (
            <div key={j} className="h-8 bg-gray-200 rounded w-full"></div>
          ))}
        </div>
      ))}
    </div>
  );
};

export const CartSkeleton = () => {
  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start animate-pulse">
      <section className="lg:col-span-7">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <ul className="divide-y divide-gray-100">
            {[...Array(3)].map((_, i) => (
              <li key={i} className="p-6 flex sm:items-center">
                <div className="shrink-0 w-24 h-24 bg-gray-200 rounded-xl"></div>
                <div className="ml-4 flex-1">
                  <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="lg:col-span-5 mt-8 lg:mt-0">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <div className="h-6 bg-gray-200 rounded w-1/2 mb-6"></div>
          <div className="space-y-4">
            <div className="flex justify-between">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
            <div className="flex justify-between">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
            <div className="h-8 bg-gray-200 rounded w-full mt-6"></div>
          </div>
        </div>
      </section>
    </div>
  );
};

export const CheckoutSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-24 lg:mt-32 animate-pulse">
      <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
        <section className="lg:col-span-7">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-xl shadow-gray-100 border border-gray-100">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
              <div>
                <div className="h-6 bg-gray-200 rounded w-48 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-32"></div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-y-6 gap-x-6 sm:grid-cols-2">
              <div className="col-span-1">
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
              <div className="col-span-1">
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
              <div className="col-span-2">
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
              <div className="col-span-2">
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
              <div className="col-span-1">
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
              <div className="col-span-1">
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
              <div className="col-span-2">
                <div className="h-12 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-5 mt-8 lg:mt-0">
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-2xl shadow-gray-200 border border-gray-100">
            <div className="h-6 bg-gray-200 rounded w-1/3 mb-6"></div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="h-20 w-20 bg-gray-200 rounded-xl"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-200 space-y-3">
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
              <div className="flex justify-between">
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
            <div className="mt-8 h-12 bg-gray-200 rounded w-full"></div>
          </div>
        </section>
      </div>
    </div>
  );
};

export const ProductSkeleton = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-8 mt-10 pb-24 animate-pulse">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7 flex flex-col">
          <div className="w-full h-[400px] bg-gray-200 rounded-xl mb-6"></div>
          <div className="flex gap-3 overflow-x-auto pb-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-16 h-16 bg-gray-200 rounded-lg shrink-0"
              ></div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 pt-4 space-y-6">
          <div className="h-10 bg-gray-200 rounded w-3/4"></div>
          <div className="space-y-2">
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          </div>

          <div className="space-y-4 pt-4">
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
            <div className="flex gap-3 items-center">
              <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>

          <div className="flex gap-4 pt-8">
            <div className="h-12 bg-gray-200 rounded-xl flex-1"></div>
            <div className="h-12 bg-gray-200 rounded-xl flex-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
