const DropDownList = ({
  station,
  onClick,
}: {
  station: string;
  onClick: () => void;
}) => {
  return <div onClick={onClick}>{station}</div>;
};

export default DropDownList;
