"use client";

export default function Footer() {
  return (
    <footer className="w-full py-8 mt-20 bg-black/20 backdrop-blur-sm border rounded-xl border-[#2B2B2B]">
      <div className="container mx-auto px-4">
        <div className="text-center text-sm font-mono text-gray-400">
          Made with ❤️ by [ 
        <span className="text-red-500 font-semibold"> Tushar </span> | 
        <span className="text-orange-500 font-semibold"> Rounit </span> | 
        <span className="text-green-500 font-semibold"> Raja</span> ]
      </div>


        <div className="mt-2 text-xs font-mono text-center text-gray-500">
          India • 2025
        </div>
      </div>
    </footer>
  );
}
