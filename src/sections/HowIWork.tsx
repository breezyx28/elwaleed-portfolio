const HowIWork = () => {
  return (
    <section id="how-i-work-section" className="section-container mt-[95px]">
      <div className="flex flex-col gap-[24px]">
        <h1 className="section-title">HOW I WORK</h1>
        <p className="text-base text-[#787878] font-[400] font-louis leading-[24px]">
          Easy as 1,2,3,....4
        </p>
        <div className="grid grid-cols-4 gap-[16px]">
          <HowIWorkCard
            title="Book a call"
            text="I’m start with a brief conversation to understand your goals and map out the project scope."
          />
          <HowIWorkCard
            title="Kickoff & research"
            text="I’m dive into researching audience, competitors, and technical needs."
          />
          <HowIWorkCard
            title="I’m do the work"
            text="Start create the wireframe and then start designing the product."
          />
          <HowIWorkCard
            title="Project handoff"
            text="Complete handoff with all assets and documentation."
          />
        </div>
      </div>
    </section>
  );
};

const HowIWorkCard = ({ title, text }: { title: string; text: string }) => (
  <div className="border border-[#E7E9ED] bg-[#F9F9F9] rounded-[8px] flex flex-col gap-y-[16px] p-[16px]">
    <p className="text-[18px] font-[700] leading-[24px]">{title}</p>
    <p className="text-base font-[400] leading-[24px] text-[#898989]">{text}</p>
  </div>
);

export default HowIWork;
