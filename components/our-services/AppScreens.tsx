import PhoneMockup from "@/components/ui/PhoneMockup";

/** Three phones on Original Flava yellow, or just one on small screens. */
const AppScreens = () => (
  <div className="absolute inset-0 bg-[#f5b52e]">
    <PhoneMockup
      screen="find"
      className="absolute top-[19.35%] left-[6.67%] w-[25.93%] max-md:hidden"
    />
    <PhoneMockup
      screen="shopping"
      className="absolute top-[11%] left-1/2 w-[70%] -translate-x-1/2 md:top-[9%] md:w-[25.93%]"
    />
    <PhoneMockup
      screen="cook"
      className="absolute top-[19.35%] right-[6.67%] w-[25.93%] max-md:hidden"
    />
  </div>
);

export default AppScreens;
