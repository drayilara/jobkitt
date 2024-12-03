
const ReferenceSection = () => {
  const references = [
    {
      name: "Randal George",
      title: "Line Manager",
      company: "Spotify",
      email: "randalg@gmail.com",
      phone: "+234-614-510-8712",
    },
    {
      name: "Randal George",
      title: "Line Manager",
      company: "Spotify",
      email: "randalg@gmail.com",
      phone: "+234-614-510-8712",
    },
  ];

  return (
    <div className="border-r border-jkitt-dark-50">
      <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
        REFERENCE
      </h2>
      {references.map((ref, index) => (
        <div key={index} className="mb-[24px] text-[12px] font-[400] text-[#8A8A8A] last:mb-0">
          <p>{ref.name}</p>
          <p>{ref.title}</p>
          <p>{ref.company}</p>
          <p>{ref.email}</p>
          <p>{ref.phone}</p>
        </div>
      ))}
    </div>
  );
};

export default ReferenceSection;
