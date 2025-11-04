// src/components/Spinner.tsx

export default function Spinner() {
  return (
    <div className="flex items-center justify-center min-h-screen w-full"> 
      <div 
        className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-blue-500"
        aria-label="Loading..."
      ></div>
    </div>
  );
}