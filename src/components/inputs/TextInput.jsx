const TextInput = ({label, value, onchange,name}) => {
    return (
      <>
        <div className="mb-4">
          <label htmlFor="title" className="block font-semibold">
            {label}
          </label>
          <input
            className="w-full border p-2 rounded-lg"
            name={name}
            type="text"
            value={value}
            onChange={onchange}
          />
        </div>
      </>
    );
}
 
export default TextInput;