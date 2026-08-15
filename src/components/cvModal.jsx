import { useState } from "react";
import EducationInfo from "./educationInfo";
import GeneralInfo from "./generalInfo";
import ExperienceInfo from "./Experience";
import "../styles/cvModal.css";

export default function CvModal({
  isOpen,
  onClose,
  currentCv,
  onUpdateCv,
  onSaveCv,
}) {
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

  // Handles both advancing steps and final submit with full HTML5 validation
  const handleStepSubmit = (e) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => prev + 1);
    } else {
      onSaveCv();
      setStep(1);
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-container">
        <div className="modal-header">
          <div className="progress-bar-container">
            <div className={`step-pill ${step >= 1 ? "active" : ""}`}>
              1. General
            </div>
            <div className={`step-pill ${step >= 2 ? "active" : ""}`}>
              2. Education
            </div>
            <div className={`step-pill ${step === 3 ? "active" : ""}`}>
              3. Experience
            </div>
          </div>
          <button type="button" className="btn-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <form onSubmit={handleStepSubmit}>
          {step === 1 && (
            <GeneralInfo
              data={currentCv.general}
              onChange={(updatedGeneral) =>
                onUpdateCv({ ...currentCv, general: updatedGeneral })
              }
            />
          )}

          {step === 2 && (
            <EducationInfo
              educationList={currentCv.education}
              onChange={(updatedEducation) =>
                onUpdateCv({ ...currentCv, education: updatedEducation })
              }
            />
          )}

          {step === 3 && (
            <ExperienceInfo
              experienceList={currentCv.experience}
              onChange={(updatedExperience) =>
                onUpdateCv({ ...currentCv, experience: updatedExperience })
              }
            />
          )}

          <div className="modal-footer">
            {step > 1 && (
              <button
                type="button"
                className="btn-secondary"
                onClick={handleBack}
              >
                Back
              </button>
            )}

            <button
              type="submit"
              className={step === 3 ? "btn-success" : "btn-primary"}
            >
              {step < 3 ? "Next" : "Make that CV"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
