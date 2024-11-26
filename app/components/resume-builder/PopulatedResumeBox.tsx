import { Key } from "react";
import AddResumeBox from "./AddResumeBox";
import PreviewResumeBox from "./PreviewResumeBox";

const PopulatedResumeBox = ({ onClick, resumeArr }) => {
  return (
    <section className="flex gap-10 flex-wrap">
      {resumeArr.map(
        (item: { resumePreview: any; resumeTitle: any }, idx: Key) => (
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
