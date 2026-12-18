import { useState } from "react";

// What the form looks like when it's empty
const emptyForm = {
  name: "",
  email: "",
  country: "",
  message: "",
};

function Form({ countries }) {
  // One state object holds every field's value
  const [formData, setFormData] = useState(emptyForm);

  // Runs every time the user types or picks something.
  // Uses the input's "name" attribute to know which field to update.
  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  function handleSubmit(event) {
    event.preventDefault(); // stop the page from refreshing

    // If any field is empty, warn the user and stop
    const { name, email, country, message } = formData;
    if (!name || !email || !country || !message) {
      alert("Please fill out every field.");
      return;
    }

    // Otherwise log the data and clear the form
    console.log(formData);
    setFormData(emptyForm);
  }

  return (
    <form className="guestbook-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={formData.name}
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <select name="country" value={formData.country} onChange={handleChange}>
        <option value="">Country</option>
        {countries.map((country) => (
          <option key={country.names.common} value={country.names.common}>
            {country.names.common}
          </option>
        ))}
      </select>

      <textarea
        name="message"
        placeholder="Leave a message..."
        value={formData.message}
        onChange={handleChange}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default Form;
