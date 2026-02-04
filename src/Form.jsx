 import { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    country: "",
    story: "",
    agree: false,
    date: ""
  });

  // input change handler
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  // form submit
  const handleSubmit = (e) => {
    e.preventDefault(); // page reload stop
    console.log("Form Data 👉", formData);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        placeholder="Enter Password"
        onChange={handleChange}
      />

      <label>Choose a country:</label>
      <select name="country" onChange={handleChange}>
        <option value="">Select</option>
        <option value="India">India</option>
        <option value="USA">USA</option>
        <option value="UK">UK</option>
      </select>

      <input type="date" name="date" onChange={handleChange} />

      <textarea
        name="story"
        rows="4"
        placeholder="Enter your story..."
        onChange={handleChange}
      ></textarea>

      <label>
        <input
          type="checkbox"
          name="agree"
          onChange={handleChange}
        />
        I agree
      </label>

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;
