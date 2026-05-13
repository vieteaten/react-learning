import { useState } from "react";
import Modal from "./Modal";
import myImage from "../../assets/hog-say-hello.jpg";

export default function ModalTest() {
    const [showModal, setShowModal] = useState(false);
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Modal Pop-up System</h2>
      
      <div style={{ position: "relative", display: "inline-block" }}>
        <button className="ellipse-item" onClick={() => setShowModal(true)}>
          Open Modal
        </button>

        <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Thông báo hệ thống">
          <div>
            <p>Hello World!</p>
            <img src={myImage} alt="demo" style={{ width: '200px', borderRadius: '8px'}} />
          </div>
        </Modal>
      </div>
    </div>
  );
}