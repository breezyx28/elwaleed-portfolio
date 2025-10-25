const Services = () => {
  return (
    <section id="services-section" className="section-container my-[70px]">
      <div className="w-full flex justify-between">
        <div className="max-w-[555px] flex flex-col gap-y-[16px]">
          <h1 className="section-title inline-block">
            MY <span className="text-primary">SERVICES</span>
          </h1>
          <p className="text-base text-black font-louis font-[400] leading-[150%]">
            I’m focusing on creating products, services and experience that
            tailored to the needs, wants and limitations of the target that are
            intuitive, easy to use and provide a positive user experience.
          </p>
        </div>
        <div className="max-w-[608px] flex items-center gap-[20px] bg-[#F9F9F9] border border-[#E7E9ED] py-[24px] px-[30px] rounded-[8px]">
          <ServiceCard icon="layer.png" text="User Experience" />
          <div className="h-full w-[1px] bg-[#E7E9ED]" />
          <ServiceCard icon="pen-tool.svg" text="User Interface" />
          <div className="h-full w-[1px] bg-[#E7E9ED]" />
          <ServiceCard
            icon="programming-arrows.png"
            text="Interaction Design"
          />
        </div>
      </div>
    </section>
  );
};

const ServiceCard = ({ icon, text }: { icon: string; text: string }) => (
  <div className="flex flex-col justify-center items-center gap-y-[8px]">
    <img src={`/assets/icons/${icon}`} width={32} />
    <span className="text-center text-[16px] font-[700]">{text}</span>
  </div>
);

export default Services;
