import React, { useState } from 'react';

const AddGameModal = ({ isOpen, onClose, onAddGame, showMessage }) => {
  const [formData, setFormData] = useState({
    name: '',
    platform: '',
    released: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.platform || !formData.released) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    const gameData = {
      name: formData.name,
      platform: formData.platform,
      released: new Date(formData.released).toISOString()
    };

    onAddGame(gameData);
  };

  const clearForm = () => {
    setFormData({
      name: '',
      platform: '',
      released: ''
    });
  };

  const handleClose = () => {
    clearForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h1 className="modal-title fs-5">➕ Add New Game</h1>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Game Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter game name"
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="platform" className="form-label">Platform</label>
                <input
                  type="text"
                  className="form-control"
                  name="platform"
                  value={formData.platform}
                  onChange={handleInputChange}
                  placeholder="Enter platform"
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="released" className="form-label">Release Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="released"
                  value={formData.released}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={handleClose}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={handleSubmit}>
              Add Game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddGameModal;