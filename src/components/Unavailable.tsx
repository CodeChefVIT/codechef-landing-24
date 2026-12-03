const Unavailable = () => {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-black p-6 text-white md:p-12">
      <div className="font-enigma text-sm tracking-[0.3em] md:text-base">
        CODECHEF-VIT
      </div>

      <div className="flex flex-1 items-center">
        <div className="max-w-2xl">
          <h1 className="mb-6 font-enigma text-5xl uppercase leading-[1.02] text-[#C1442A] md:text-7xl lg:text-8xl">
            Website
            <br />
            Unavailable
          </h1>
          <div className="mb-6 h-0.5 w-16 bg-[#C1442A]" />
          <p className="max-w-[52ch] font-Space_Grotesk text-base leading-relaxed text-gray-400 md:text-xl">
            {/* The chef is out of fuel.
            <br />
            We&apos;ll be back once the cylinder is refilled. */}
            This website has been made unavailable in compliance
            <br />
            with university directives until further notice.
          </p>
        </div>
      </div>

      <footer className="border-t border-white/25 pt-4 font-Space_Grotesk text-xs tracking-wide text-gray-400">
        © 2026 CODECHEF-VIT
      </footer>
    </div>
  );
};

export default Unavailable;
