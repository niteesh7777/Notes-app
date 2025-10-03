const TextBox = ({label,value,onchange,name}) => {
    return (
      <div className="mb-4">
        <label htmlFor={name} className="block font-semibold">
          {label}
        </label>
        <textarea
          className="w-full border p-2 rounded-lg"
          type="text"
          onChange={onchange}
          value={value}
          name= {name}
        ></textarea>
      </div>
    );
}
 
export default TextBox;