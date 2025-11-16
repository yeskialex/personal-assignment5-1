import React, { useState, useEffect } from 'react';

const UpdateGameModal = ({ isOpen, onClose, onUpdateGame, gameToEdit, showMessage }) => {
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    platform: '',
    released: ''
  });

  useEffect(() => {
    if (gameToEdit) {
      setFormData({
        id: gameToEdit.id,
        name: gameToEdit.name,
        platform: gameToEdit.platform,
        released: gameToEdit.released.split('T')[0]
      });
    }
  }, [gameToEdit]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    if (!formData.id) {
      showMessage('Please enter a Game ID', 'error');
      return;
    }

    if (!formData.name && !formData.platform && !formData.released) {
      showMessage('Please fill in at least one field to update', 'error');
      return;
    }

    const updateData = {};
    if (formData.name) updateData.name = formData.name;
    if (formData.platform) updateData.platform = formData.platform;
    if (formData.released) updateData.released = new Date(formData.released).toISOString();

    onUpdateGame(formData.id, updateData);
  };

  const clearForm = () => {
    setFormData({
      id: '',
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
            <h1 className="modal-title fs-5">✏️ Update Game</h1>
            <button type="button" className="btn-close" onClick={handleClose}></button>
          </div>
          <div className="modal-body">
            <form>
              <div className="mb-3">
                <label htmlFor="id" className="form-label">Game ID</label>
                <input
                  type="text"
                  className="form-control"
                  name="id"
                  value={formData.id}
                  onChange={handleInputChange}
                  placeholder="Enter game ID"
                  required
                />
              </div>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Game Name</label>
                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter new game name"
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
                  placeholder="Enter new platform"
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
                />
              </div>
            </form>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={handleClose}>
              Cancel
            </button>
            <button type="button" className="btn btn-success" onClick={handleSubmit}>
              Update Game
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateGameModal;