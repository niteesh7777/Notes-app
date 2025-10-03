import { useState } from "react";
import TextInput from "./inputs/TextInput";
import SelectInput from "./inputs/SelectInput";
import TextBox from "./inputs/TextBox";

const NoteForm = ({ notes, setNotes }) => {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    priority: "High",
    category: "work",
    description: "",
  });

  const handleFormData = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submitted");
    console.log("form submited", formData);
    if (!formData.title || !formData.description) return;

    const newnote = { id: Date.now(), ...formData };

    setNotes([newnote, ...notes]);

    setFormData({
      title: "",
      priority: "High",
      category: "work",
      description: "",
    });
  };

  return (
    <>
      <button
        className="w-full bg-gray-100 py-2 border border-gray-300 rounded-lg mb-4 text-purple-800 cursor-pointer 
      hover:bg-purple-200 hover:border-purple-300 transition "
        onClick={() => setIsFormVisible(!isFormVisible)}
      >
        {isFormVisible ? "Hide From✖️" : "Add Note➕"}
      </button>
      {isFormVisible && (
        <form onSubmit={handleSubmit} className="mb-6">
          <TextInput
            label="Title"
            value={formData.title}
            onchange={handleFormData}
            name="title"
          />
          <SelectInput
            label="Priority"
            value={formData.priority}
            onchange={handleFormData}
            name="priority"
            options={[
              { value: "High", label: "🔴High" },
              { value: "Medium", label: "🟠Medium" },
              { value: "Low", label: "🟢Low" },
            ]}
          />
          <SelectInput
            label="Category"
            value={formData.category}
            onchange={handleFormData}
            name="category"
            options={[
              { value: "Work", label: "📂Work" },
              { value: "Personal", label: "🏠Personal" },
              { value: "Idea", label: "💡Idea" },
            ]}
          />
          <TextBox
            label="Description"
            value={formData.description}
            onchange={handleFormData}
            name="description"
          />

          <button className="w-full bg-purple-500 p-2 rounded-lg text-gray-100 font-semibold cursor-pointer hover:bg-purple-600">
            Addnote
          </button>
        </form>
      )}
    </>
  );
};

export default NoteForm;
