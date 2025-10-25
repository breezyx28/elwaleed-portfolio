const Ad = () => {
  return (
    <section id="ad-section" className="w-full section-container bg-[#F9F9F9]">
      <div className="flex justify-between items-center py-[47px]">
        <div className="w-[560px] flex bg-white rounded-[8px] p-[24px] gap-[40px]">
          <div className="flex flex-col gap-y-[8px]">
            <h4 className="text-black text-[24px] font-[900] leading-[28px]">
              Gives value
            </h4>
            <p className="text-base font-[400] leading-[24px]">
              I’m focus on benefits not features, thats will grow your business.
            </p>
          </div>
          <div className="flex flex-col gap-y-[8px]">
            <h4 className="text-black text-[24px] font-[900] leading-[28px]">
              Business goal
            </h4>
            <p className="text-base font-[400] leading-[24px]">
              Focusing on behavioural needs for long term, that will make your
              business success.{" "}
            </p>
          </div>
        </div>
        <div className="h-[100px] flex items-center">
          <img
            src="/assets/images/personal.jpg"
            alt="elwaleed"
            className="w-[100px] h-full rounded-[16px] border-3 border-[#FFFFFF]"
          />
          <span className="px-[32px] text-[24px] font-[900] leading-[24px]">
            +
          </span>
          <div className="flex items-center justify-center px-[28px] h-full rounded-[16px] border-[3px] border-white">
            <span className="text-[18px] font-[900] leading-[120%]">You?</span>
          </div>
          <span className="px-[32px] text-[24px] font-[900] leading-[24px]">
            =
          </span>

          <a
            href="#"
            className="flex items-center gap-x-[10px] rounded-full px-[33px] py-[16px] bg-white border border-[#E7E9ED]"
          >
            <img src="/assets/icons/whatsapp.png" width={24} alt="" />
            <span className="text-black text-base font-[500] leading-[150%]">
              Chat now
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Ad;
