const SelectInput = ({ label, value, onchange, name, options }) => {
  return (
    <>
      <div className="mb-4">
        <label htmlFor={name} className="block font-semibold">
          {label}
        </label>
        <select
          className="w-full border p-2 rounded-lg"
          name={name}
          value={value}
          onChange={onchange}
        >
          {options.map((option) => (
            <option
              key={option.value}
              className="rounded-lg"
              value={option.value}
            >
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </>
  );
};

export default SelectInput;
