const Rate = ({ count }: { count: number }) => {
  return (
    <div className="flex items-center gap-[5px]">
      <span className="text-[#FFCF40]">{"★".repeat(count)}</span>
    </div>
  );
};

export default Rate;
