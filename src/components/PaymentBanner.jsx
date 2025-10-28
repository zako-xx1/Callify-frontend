const PaymentBanner = ({ heading, tagline }) => {
  return (
    <div className="w-full h-[333px] bg-primary1 flex items-center justify-center px-4 md:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-16">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold text-primary2 text-center max-w-[400px] ">
          {heading}
        </h1>
        <div className="hidden sm:block text-3xl md:text-4xl lg:text-8xl text-primary2 font-extralight">
          /
        </div>
        <p className="text-md sm:text-lg md:text-lg text-white font-light text-center sm:text-left max-w-[550px]">
          {tagline}
        </p>
      </div>
    </div>
  );
};

export default PaymentBanner;
