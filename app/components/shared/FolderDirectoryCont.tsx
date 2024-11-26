const FolderDirectoryCont = ({ directory, icon, subDirectory }) => {
  return (
    <div className="flex text-jkitt-dark-200 text-sm font-medium leading-[21px] justify-start items-center gap-2">
      <span>{directory}</span>
      <span>/</span>
      <div className="flex gap-2">
        {icon}
        <span>{subDirectory}</span>
      </div>
    </div>
  );
};

export default FolderDirectoryCont;
