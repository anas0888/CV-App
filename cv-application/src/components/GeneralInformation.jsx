import { useState } from "react";
import './GeneralInformation.css';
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


return(
<div className="form-container">
    <h2 className="form-title">General Information</h2>
    <form onSubmit={handleSubmit} className="info-form">
        <div className="form-group">
            <label htmlFor="fullName" className="formLabel">
                Full Name *
            </label>
            <input id="fullName"
            type = "test"
            name = "fullName"
            className="form-input"
            value = {formData.fullName}
            onChange={handleChanges}
            placeholder="Anas Dagga"
            required
            >
            </input>
            <label htmlFor="Email" className="formLabel">Email</label>
            <input id  = "Email"
            type = "test"
            name = "Email"
            className="form-input"
            value = {formData.email}
            onChange={handleChanges}
            placeholder="anasdagga71@gmail.com"
            required></input>
        </div>
    </form>
</div>
)}