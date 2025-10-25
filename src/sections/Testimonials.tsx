import Rate from "../components/Rate";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const Testimonials = () => {
  return (
    <section id="testimonials-section" className="full-size bg-[#F9F9F9]">
      <div className="py-[24px]">
        <div className="flex flex-col gap-[24px]">
          <h1 className="section-container section-title inline-block">
            CLIENTS <span className="text-primary">SUCCESS</span> STORIES
          </h1>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 2000,
                stopOnInteraction: false,
                stopOnMouseEnter: false,
              }),
            ]}
            className="w-full"
          >
            <CarouselContent className="gap-[16px] ml-[102px]">
              <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  rate={5}
                  quote="I had the pleasure of working with Alwaleed, an expectational UI/UX designer with a remarkably clean and polished design style. His attention to . detail and creativity consistently stood out in every project we collaborated on. Alwaleed is not only to expand his knowledge and adapt to new challenges. His passion for the field shine thought team, I highly recommended Alwaleed for any design role, as his talent, dedication, and enthusiasm make him a standout professional."
                  name="Mazin Elkhalifa"
                  position="Graphic Designer"
                  avatar="mazin.png"
                />
              </CarouselItem>
              <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  rate={5}
                  quote="I am pleased to recommended Alwaleed-Taha, an exceptional UI/UX designer who brings creativity attention to detail, and strong user-focused approach to every project. His designs are intuitive and visually appealing, consistently elevating the user experience. Alwaleed is great collaborator, effectively working with developers and steckeholders to align with project goals. He is skilled at rapidly iterating on feedback, ensuring the final product meets both user and business needs. His passion for design and problem-solving sets him apart. I highly recommend Alwaleed for any UI/UX role."
                  name="Ahmed AlBasha"
                  position="Mobile Application Developer"
                  avatar="AB.png"
                />
              </CarouselItem>
              <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  rate={5}
                  quote="Passionate designer with great skills."
                  name="Mohamed Elmojtaba"
                  position="Software Engineer"
                  avatar="mohamed.png"
                />
              </CarouselItem>
              <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/3">
                <TestimonialCard
                  rate={5}
                  quote="Alwaleed demonstrates a perfect balance between clean,,modern aesthetics and highly functional user interfaces. Their designs are not only visually appealing but also driven bu usability and seamless interaction, ensuring that users can intuitively navigate products, I highly recommended him for any UI/UX design role. "
                  name="Sara Nagy"
                  position="UI UX Designer"
                  avatar="Sara.png"
                />
              </CarouselItem>
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
};

const TestimonialCard = ({
  quote,
  name,
  position,
  avatar,
  rate,
}: {
  quote: string;
  name: string;
  position: string;
  avatar: string;
  rate?: number;
}) => {
  return (
    <div className="flex flex-col gap-[16px] w-full py-[16px] px-[24px] bg-white rounded-[12px]">
      <Rate count={rate ?? 5} />
      <p className="text-base font-louis font-[400] leading-[24px]">{quote}</p>
      <div className="flex items-center gap-[8px]">
        <img src={`/assets/images/avatars/${avatar}`} />
        <div className="flex flex-col gap-[8px]">
          <p className="text-base font-[700] leading-[20px]">{name}</p>
          <p className="text-[12px] font-louis font-[400] leading-[16px]">
            {position}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
