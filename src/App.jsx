import React from "react";
import ResumeAnimation from "./animation";
import NavBar from "./components/navbar";
import CvModal from "./components/cvModal";
import SideBar from "./components/sideBar";
import CvPreview from "./components/cvPreview";

import { useState } from "react";
import "./styles/App.css";

const helperCV = () => ({
  id: crypto.randomUUID(),
  title: "My Resume,",
  general: { firstName: "", lastName: "", email: "", phoneNumber: "" },
  education: [
    {
      id: crypto.randomUUID(),
      program: "",
      institute: "",
      startDate: "",
      endDate: "",
    },
  ],
  experience: [
    {
      id: crypto.randomUUID(),
      company: "",
      role: "",
      startDate: "",
      endDate: "",
    },
  ],
});

function App() {
  const [cvList, setCvList] = useState([]);
  const [currentCv, setCurrentCv] = useState(helperCV());
  const [activeCvId, setActiveCvId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPreviewActive, setIsPreviewActive] = useState(false);

  const handleMakeCv = () => {
    setCurrentCv(helperCV);
    setActiveCvId(null);
    setIsModalOpen(true);
  };

  const handleSaveCv = () => {
    if (activeCvId) {
      setCvList((prev) =>
        prev.map((cv) => (cv.id === activeCvId ? currentCv : cv)),
      );
    } else {
      setCvList((prev) => [...prev, currentCv]);
      setActiveCvId(currentCv.id);
      setIsPreviewActive(true);
    }
    setIsModalOpen(false);
  };

  const previewingCv = cvList.find((cv) => cv.id === activeCvId);

  const handleEditCv = (id) => {
    const selected = cvList.find((cv) => cv.id === id);
    if (selected) {
      setCurrentCv(selected);
      setActiveCvId(id);
      setIsModalOpen(true);
    }
  };

  const handlePreviewCv = (id) => {
    setActiveCvId(id);
    setIsPreviewActive(true);
  };

  const handleDeleteCv = (id) => {
    setCvList((prev) => prev.filter((cv) => cv.id !== id));
    if (activeCvId === id) {
      setIsPreviewActive(false);
      setActiveCvId(null);
    }
  };

  return (
    <div className="app-container">
      <NavBar onOpenModal={handleMakeCv} />

      <div className="app-body-layout">
        <SideBar
          cvList={cvList}
          activeCvId={activeCvId}
          onPreviewCv={handlePreviewCv}
          onEditCv={handleEditCv}
          onDeleteCv={handleDeleteCv}
        />

        <main className="main-content">
          {isPreviewActive && previewingCv ? (
            <CvPreview
              cv={previewingCv}
              onClose={() => setIsPreviewActive(false)}
            />
          ) : (
            <ResumeAnimation />
          )}
        </main>
      </div>
      <CvModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        currentCv={currentCv}
        onUpdateCv={setCurrentCv}
        onSaveCv={handleSaveCv}
      />
    </div>
  );
}

export default App;
