import React, {useEffect} from "react";
import InputField from "@/app/components/shared/InputField";
import CustomColorPicker from "@/app/components/shared/CustomColorPicker";
import TextAreaField from "@/app/components/shared/TextAreaField";
import LoadingIcon from "@/app/components/icons/LoadingIcon";



const GeneralTab = ({ 
  fields, 
  handleCloseJobModal, 
  handleSubmit, 
  register, 
  errors, 
  submitJob, 
  colors, 
  selectedColor, 
  setSelectedColor, 
  loading, 
  addingJob, 
  job, 
  reset,
  editJob
}) => {

  console.log("Job: ", job)

   useEffect(() => {
    if (job && !addingJob) {
      reset({
        salary: job.salary,
        companyLogo: job.companyLogoURL || '',
        jobRole: job.title,
        companyName: job.companyName,
        jobDescription: job.description,
        companyUrl: job.companyURL || '',
        postUrl: job.postURL || '',
        jobLocation: job.location
      });
      setSelectedColor(job.color);
    }else {
       reset({
        salary: "",
        companyLogo: '',
        jobRole: '',
        companyName: '',
        jobDescription: '',
        companyUrl: '',
        postUrl: '',
        jobLocation: ''
      });
      setSelectedColor({name: "white (default)", color: "#FFFFFF"});
    }
  }, [job, reset, setSelectedColor]);


  const action = addingJob ? submitJob : editJob

  return (
    <form onSubmit={handleSubmit(action)}>
      <div className="grid grid-cols-2 gap-[24px]">
        {fields.map(({ name, label, placeholder, type }) => (
          <InputField
            key={name}
            label={label}
            name={name}
            type={type}
            place_holder={placeholder}
            register={register(name)}
            error={errors[name]?.message}
          />
        ))}
        <div>
          <CustomColorPicker
            colors={colors}
            label="Job color"
            defaultColor={selectedColor || {name: "white (default)", color: "#FFFFFF"}}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
          />
        </div>
      </div>

      <div className="mt-[24px]">
        <TextAreaField
          label="Job description"
          place_holder="Paste the job description here"
          name="jobDescription"
          height="200px"
          register={register("jobDescription")}
          error={errors["jobDescription"]?.message}
        />
      </div>

      {/* Button section */}
      <div className="flex justify-end gap-[12px] mt-[32px]">
        <button
          type="button"
          className="inline-flex w-full justify-center rounded-[12px] bg-jkitt-neutral-50 px-[32px] py-[8px] text-[14px] font-[600] text-jkitt-dark-200 shadow-sm hover:bg-jkitt-neutral-200 border-[1.5px] border-jkitt-neutral-600 sm:ml-3 sm:w-auto"
          onClick={handleCloseJobModal}
        >
          Cancel
        </button>
        <button
          type="submit"
          style={{
            background: "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)",
          }}
          className="inline-flex w-full justify-center rounded-[12px] px-[32px] py-[8px] text-[14px] font-[600] text-white shadow-sm ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto"
          data-autofocus
        >
          {loading && <LoadingIcon />}
          {addingJob ? "Create" : "Update"}
        </button>
      </div>
    </form>
  );
};

export default GeneralTab;
