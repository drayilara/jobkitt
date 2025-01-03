import AddResumeBox from "./AddResumeBox";
import PreviewResumeBox from "./PreviewResumeBox";

const PopulatedResumeBox = ({ onClick, resumeArr }) => {
  return (
    <section className="flex gap-10 flex-wrap max-sm:gap-5 max-sm:mt-[52px] ">
      {resumeArr.map(
        (item) => (
          <div key={item.id} className="flex gap-10 flex-wrap">
            <PreviewResumeBox
              previewUrl={item.previewUrl}
              title={item.title}
              id={item.id}
            />
          </div>
        )
      )}
      <AddResumeBox onClick={onClick} />
    </section>
  );
};

export default PopulatedResumeBox;
