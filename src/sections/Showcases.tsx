const Showcases = () => {
  return (
    <section
      id="showcases-section"
      className="w-full h-auto my-[70px] section-container"
    >
      <div className="flex flex-col gap-[24px]">
        <h1 className="section-title">SHOW CASES PROJECTS</h1>
        <div className="grid grid-cols-3 gap-[16px]">
          <ShowcaseProject url="Real state 1.png" />
          <ShowcaseProject url="Grocery 1.png" />
          <ShowcaseProject url="Auction 1.png" />
          <ShowcaseProject url="Settings.png" />
          <ShowcaseProject url="Login.png" />
          <ShowcaseProject url="Transactions 1.png" />
          <ShowcaseProject url="Profile 1.png" />
        </div>
      </div>
    </section>
  );
};

const ShowcaseProject = ({ url }: { url: string }) => (
  <div className="max-w-[400px] h-auto">
    <img
      src={`/assets/images/showcases/${url}`}
      alt="Showcase Project"
      className="w-full h-auto object-cover"
    />
  </div>
);

export default Showcases;
