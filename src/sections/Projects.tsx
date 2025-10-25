const Projects = () => {
  return (
    <section
      id="projects-section"
      className="mt-[70px] section-container full-size"
    >
      <div className="flex flex-col gap-y-[24px]">
        <h1 className="section-title">FEATURED PROJECTS</h1>
        <div className="flex flex-col gap-[24px]">
          <ProjectContainer
            dir="rtl"
            cover="MyDoc 1.png"
            content={{
              title: "My Doc Platform",
              text: "Providing a medical stuff with experience with honesty and scientific honesty in the service ans awareness of references and high-end-dealing with all patients.",
              url: "#",
            }}
          />
          <ProjectContainer
            dir="ltr"
            cover="JobZ 1.png"
            content={{
              title: "Jobz Platform",
              text: "Create a professional resume and land your dream job effortlessly with Jobz! Our app leverages Al to help you craft a standout resume and match you with the best job opportunities tailored to your unique skills and experiences, Simplify your job search and enhance your career prospects with Jobz, your personal Al career assistant.",
              url: "#",
            }}
          />
          <ProjectContainer
            dir="rtl"
            cover="Rebat (1) 1.png"
            content={{
              title: "Rebat",
              text: "Comfortable and secure transportation solutions for university student, Subscribe now and start your journey easily.",
              url: "#",
            }}
          />
          <ProjectContainer
            dir="ltr"
            cover="Rectangle 19345.png"
            content={{
              title: "Balor",
              text: "Advertising app that brings together Sudanese products and services in one  place to be an effective means of communication between Sudanese expatriates within one country.",
              url: "#",
            }}
          />
          <ProjectContainer
            dir="rtl"
            cover="Rivo Portfolio shot 2.png"
            content={{
              title: "Rivo Financial",
              text: "A digital wallet solution with peer-to-peer transfers, bill payments, and expense tracking features.",
              url: "#",
            }}
          />
        </div>
      </div>
    </section>
  );
};

const ProjectContainer = ({
  dir,
  cover,
  content,
}: {
  dir: "rtl" | "ltr";
  cover: string;
  content: {
    title: string;
    text: string;
    url: string;
  };
}) => (
  <div className="w-full h-auto">
    {dir === "rtl" ? (
      <div className="w-full flex justify-between items-center">
        <img src={`/assets/images/projects/${cover}`} />
        <div className="max-w-[525px] flex flex-col gap-8 items-start">
          <h3 className="project-title">{content.title}</h3>
          <p className="project-description">{content.text}</p>
          <a href={content.url} className="btn bg-primary text-center">
            Visit website
          </a>
        </div>
      </div>
    ) : (
      <div className="w-full flex justify-between items-center">
        <div className="max-w-[525px] flex flex-col gap-8 items-start">
          <h3 className="project-title">{content.title}</h3>
          <p className="project-description">{content.text}</p>
          <a href={content.url} className="btn bg-primary text-center">
            Visit website
          </a>
        </div>
        <img src={`/assets/images/projects/${cover}`} />
      </div>
    )}
  </div>
);

export default Projects;
