import { useState } from "react";
import "./GeneralInformation.css";
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"

export default function GeneralInformation() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNo: "",
  });
  const [submittedData, setSubmittedData] = useState(null);
  const [error, setError] = useState("");

  const handleChanges = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNo" && !/^[0-9+\s]-*$/.test(value)) {
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const digitsOnly = formData.phoneNo.replace(/\d/g, "");
    if (digitsOnly.length < 10) {
      setError("please enter a valid 10 digit contact number.");
      return;
    }

    setSubmittedData(formData);
    setFormData({
      fullName: "",
      phoneNo: "",
      email: "",
    });
  };

  return (
    <div className="form-container">
      <h2 className="GeneralInformation">General Information</h2>
      <form onSubmit={handleSubmit} className="info-form">
        <div className="form-group">
          <label htmlFor="fullName" className="formLabel">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            name="fullName"
            className="form-input"
            value={formData.fullName}
            onChange={handleChanges}
            placeholder="Anas Dagga"
            required
          ></input>
          <label htmlFor="Email" className="formLabel">
            Email
          </label>
          <input
            id="Email"
            type="text"
            name="Email"
            className="form-input"
            value={formData.email}
            onChange={handleChanges}
            placeholder="anasdagga71@gmail.com"
            required
          ></input>
          <label htmlFor="PhoneNumber" className="formLabel">
            Phone No.
          </label>
          <input
            id="PhoneNumber"
            type="tel"
            name="phoneNumber"
            className="form-input"
            value={formData.phoneNumber}
            onChange={handleChanges}
            placeholder="xxxxxxxxxxx"
            required
          />
        
        <h2 className="EducationInformation">Education Information</h2>
        
          <label htmlFor="schoolName" className="formLabel">
            School Name
          </label>
          <input
            id="schoolName"
            type="text"
            name="schoolName"
            className="form-input"
            value={formData.schoolName}
            onChange={handleChanges}
            placeholder="Please enter your school name"
            required
          />

          <label htmlFor="titleOfStudy" className="formLabel">Title of Study</label>
          <input
          id = "titleOfStudy"
          type = "text"
          name="titleOf Study"
          className="form-input"
          value= {formData.titleOfStudy}
          onChange={handleChanges}
          placeholder="Plase write the title of your study"
          required />


        </div>
      </form>
    </div>
  );
}
