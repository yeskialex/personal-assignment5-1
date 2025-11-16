import React from 'react';

const GameItem = ({ game, onDelete, onEdit }) => {
  const releaseDate = new Date(game.released).toLocaleDateString();

  const handleDeleteClick = () => {
    if (window.confirm(`Are you sure you want to delete "${game.name}"?`)) {
      onDelete(game.id, game.name);
    }
  };

  const handleEditClick = () => {
    onEdit(game);
  };

  return (
    <div className="game-item" style={{
      backgroundColor: 'white',
      border: '1px solid #ddd',
      padding: '15px',
      marginBottom: '10px',
      borderRadius: '5px',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#333' }}>{game.name}</h4>
      <div className="game-info" style={{ color: '#666', marginBottom: '10px' }}>
        <strong>ID:</strong> {game.id} |{' '}
        <strong>Platform:</strong> {game.platform} |{' '}
        <strong>Released:</strong> {releaseDate}
      </div>
      <button
        className="btn btn-danger me-2"
        onClick={handleDeleteClick}
        style={{ marginRight: '10px' }}
      >
        🗑️ Delete
      </button>
      <button
        className="btn btn-warning"
        onClick={handleEditClick}
      >
        ✏️ Edit
      </button>
    </div>
  );
};

export default GameItem;