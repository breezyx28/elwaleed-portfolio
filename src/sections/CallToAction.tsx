const CallToAction = () => {
  return (
    <section
      id="call-to-action-section"
      className="section-container my-[70px]"
    >
      <div className="max-w-[633px] flex flex-col gap-y-[16px]">
        <h1 className="section-title inline-block">
          START YOUR NEW PROJECT WITH{" "}
          <span className="text-primary">ME TODAY</span>
        </h1>
        <div className="flex items-center gap-x-[16px]">
          <span className="text-[#787878] text-base font-louis font-[400] leading-[24px]">
            Send me an email
          </span>{" "}
          <img src="/assets/icons/arrow-right.png" />{" "}
          <span className="text-black text-base font-louis font-[400] leading-[24px]">
            uialwaleed@gmail.com
          </span>
        </div>
        <span className="text-black text-base font-louis font-[400] leading-[24px]">
          Or follow me for long Term
        </span>
        <div className="flex gap-x-[16px] mt-[16px]">
          <SocialIcon icon="Linkedin" />
          <SocialIcon icon="Behance" />
          <a
            href="#"
            download={true}
            className="py-[16px] px-[18px] text-primary flex justify-center items-center gap-x-[10px] border border-[#E7E9ED] rounded-full cursor-pointer"
          >
            <span>Download CV</span>
            <img src="/assets/icons/import.png" alt="" />
          </a>
        </div>
      </div>
    </section>
  );
};

const SocialIcon = ({ icon }: { icon: string }) => (
  <a
    href="#"
    className="p-[16px] flex justify-center items-center border border-[#E7E9ED] rounded-full cursor-pointer"
  >
    <img src={`/assets/icons/Social/${icon}/color.png`} alt={icon} />
  </a>
);

export default CallToAction;
