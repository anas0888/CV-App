import { useState } from "react";
import "./GeneralInformation.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const emptyForm = {
  fullName: "",
  email: "",
  phoneNo: "",
  schoolName: "",
  titleOfStudy: "",
  studyDate: new Date(),
  companyName:"",
  positionTitle:"",
  mainResponsibility:"",
  StartingDateOfWork: new Date(),
  lastDayOfWork: new Date(),   
};

export default function GeneralInformation() {
  const [formData, setFormData] = useState(emptyForm);
  const [submittedData, setSubmittedData] = useState(null);
  const [error, setError] = useState("");

  const handleChanges = (e) => {
    const { name, value } = e.target;

    if (name === "phoneNo" && !/^[0-9+\s-]*$/.test(value)) {
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const digitsOnly = formData.phoneNo.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setError("Please enter a valid 10 digit contact number.");
      return;
    }

    setSubmittedData(formData);
    setFormData({ ...emptyForm, studyDate: new Date() });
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
          />

          <label htmlFor="email" className="formLabel">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            className="form-input"
            value={formData.email}
            onChange={handleChanges}
            placeholder="anasdagga71@gmail.com"
            required
          />

          <label htmlFor="phoneNo" className="formLabel">
            Phone No.
          </label>
          <input
            id="phoneNo"
            type="tel"
            name="phoneNo"
            className="form-input"
            value={formData.phoneNo}
            onChange={handleChanges}
            placeholder="xxxxxxxxxx"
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

          <label htmlFor="titleOfStudy" className="formLabel">
            Title of Study
          </label>
          <input
            id="titleOfStudy"
            type="text"
            name="titleOfStudy"
            className="form-input"
            value={formData.titleOfStudy}
            onChange={handleChanges}
            placeholder="Please write the title of your study"
            required
          />

          <label htmlFor="studyDate" className="formLabel">
            Year of Passing
          </label>
          <DatePicker
            id="studyDate"
            selected={formData.studyDate}
            onChange={(date) =>
              setFormData((prev) => ({ ...prev, studyDate: date }))
            }
            dateFormat="dd/MM/yyyy"
            placeholderText="Click to select date"
            className="form-input"
            required
          />
          <h2 className="Practical exprience">Practical Exprience</h2>
          <label htmlFor="practicalExprience" className="formLabel">
            Company Name
          </label>
          <input
          id = "companyName"
          type="text"
          name="companyName"
          className="form-input"
          value={formData.companyName}
          onChange={handleChanges}
          placeholder="Please write the name of your company"
          />
          <label htmlFor="mainResponsibility">Main Responsibility</label>
          <input 
          id = "mainResponsibility"
          type = "text"
          name="mainResponsibility"
          className="form-input"
          value={formData.mainResponsibility}
          onChange={handleChanges}
          placeholder="define your work role"
          />

          <label htmlFor="StartingDateOfWork">Starting Date of Work</label>
          <DatePicker
            id="StartingDateOfWord"
            selected={formData.StartingDateOfWord}
            onChange={(date) =>
              setFormData((prev) => ({ ...prev, StartingDateOfWord: date }))
            }
            dateFormat="dd/MM/yyyy"
            placeholderText="Click to select date"
            className="form-input"
            required
          />

          <label htmlFor="lastDayOfWork">Starting Date of Work</label>
          <DatePicker
            id="lastDayOfWork"
            selected={formData.lastDayOfWork}
            onChange={(date) =>
              setFormData((prev) => ({ ...prev, lastDayOfWork: date }))
            }
            dateFormat="dd/MM/yyyy"
            placeholderText="Click to select date"
            className="form-input"
            required
          />
          <p>* If you are a fresher don't put anything in the practical exprience</p>


          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </div>
      </form>

      {submittedData && (
        <div className="submitted">
          <h3>Submitted</h3>
          <p>{submittedData.fullName}</p>
          <p>{submittedData.email}</p>
          <p>{submittedData.phoneNo}</p>
          <p>
            {submittedData.titleOfStudy}, {submittedData.schoolName}
          </p>
          <p>{submittedData.studyDate.toLocaleDateString("en-GB")}</p>
          <p>{submittedData.companyName}</p>
          <p>{submittedData.mainResponsibility}</p>
          <p>{submittedData.StartingDateOfWork.toLocaleDateString("en-GB")}</p>
            <p>{submittedData.lastDayOfWork.toLocaleDateString("en-GB")}</p>

        </div>
      )}
    </div>
  );
}