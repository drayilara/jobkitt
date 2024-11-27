import AddResumeBox from "./AddResumeBox";
import PreviewResumeBox from "./PreviewResumeBox";

const PopulatedResumeBox = ({ onClick, resumeArr }) => {
  return (
    <section className="flex gap-10 flex-wrap max-sm:gap-5 max-sm:mt-[52px] ">
      {resumeArr.map(
        (item: { resumePreview: any; resumeTitle: any }, idx: number) => (
          <div key={idx} className="flex gap-10 flex-wrap">
            <PreviewResumeBox
              resumePreview={item.resumePreview}
              resumeTitle={item.resumeTitle}
            />
          </div>
        )
      )}
      <AddResumeBox onClick={onClick} />
    </section>
  );
};

export default PopulatedResumeBox;
