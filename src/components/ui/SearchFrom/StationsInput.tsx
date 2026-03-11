const StationInput = ({ onClick, onChange, value }: { 
  onClick: () => void; 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; 
  value: string 
}) => {
  return (
    <input
      onClick={onClick}
      onChange={onChange}
      type="text"
      value={value}
    />
  );
};

export default StationInput
