import React, { useState, useEffect } from 'react';
import GameItem from '../Items/GameItem';
import AddGameModal from '../Modal/AddGameModal';
import UpdateGameModal from '../Modal/UpdateGameModal';
import { apiService } from '../Services/apiService';

const ShowList = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' });
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [gameToEdit, setGameToEdit] = useState(null);

  const containerStyle = {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh'
  };

  const contentStyle = {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  };

  const headerStyle = {
    color: '#333',
    textAlign: 'center',
    marginBottom: '30px'
  };

  useEffect(() => {
    const loadInitialGames = async () => {
      setLoading(true);
      showMessage('Loading games...', 'loading');

      try {
        const gamesData = await apiService.getAllGames();
        setGames(gamesData);
        showMessage(`Successfully loaded ${gamesData.length} games`, 'success');
      } catch (error) {
        showMessage(`Error loading games: ${error.message}`, 'error');
      } finally {
        setLoading(false);
      }
    };

    loadInitialGames();
  }, []);

  const showMessage = (text, type) => {
    setMessage({ text, type });
    if (type === 'success') {
      setTimeout(() => {
        setMessage({ text: '', type: '' });
      }, 3000);
    }
  };

  const clearMessage = () => {
    setMessage({ text: '', type: '' });
  };

  const loadGames = async () => {
    setLoading(true);
    showMessage('Loading games...', 'loading');

    try {
      const gamesData = await apiService.getAllGames();
      setGames(gamesData);
      showMessage(`Successfully loaded ${gamesData.length} games`, 'success');
    } catch (error) {
      showMessage(`Error loading games: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAddGame = async (gameData) => {
    try {
      const newGame = await apiService.addGame(gameData);
      showMessage(`Successfully added game: ${newGame.name}`, 'success');
      setAddModalOpen(false);
      loadGames();
    } catch (error) {
      showMessage(`Error adding game: ${error.message}`, 'error');
    }
  };

  const handleUpdateGame = async (id, updateData) => {
    try {
      const updatedGame = await apiService.updateGame(id, updateData);
      showMessage(`Successfully updated game: ${updatedGame.name}`, 'success');
      setUpdateModalOpen(false);
      setGameToEdit(null);
      loadGames();
    } catch (error) {
      if (error.message.includes('404')) {
        showMessage(`Game with ID ${id} not found`, 'error');
      } else {
        showMessage(`Error updating game: ${error.message}`, 'error');
      }
    }
  };

  const handleDeleteGame = async (id, name) => {
    try {
      await apiService.deleteGame(id);
      showMessage(`Successfully deleted game: ${name}`, 'success');
      loadGames();
    } catch (error) {
      if (error.message.includes('404')) {
        showMessage(`Game with ID ${id} not found`, 'error');
      } else {
        showMessage(`Error deleting game: ${error.message}`, 'error');
      }
    }
  };

  const handleEditGame = (game) => {
    setGameToEdit(game);
    setUpdateModalOpen(true);
  };

  const renderMessage = () => {
    if (!message.text) return null;

    let className = '';
    if (message.type === 'error') {
      className = 'alert alert-danger';
    } else if (message.type === 'success') {
      className = 'alert alert-success';
    } else if (message.type === 'loading') {
      className = 'alert alert-info';
    }

    return (
      <div className={className} role="alert">
        {message.text}
      </div>
    );
  };

  const renderGamesList = () => {
    if (loading) {
      return <div className="text-center text-muted fst-italic">Loading games...</div>;
    }

    if (games.length === 0) {
      return <div className="text-center text-muted fst-italic">No games found</div>;
    }

    return (
      <div>
        <h3>Games List:</h3>
        {games.map(game => (
          <GameItem
            key={game.id}
            game={game}
            onDelete={handleDeleteGame}
            onEdit={handleEditGame}
          />
        ))}
      </div>
    );
  };

  return (
    <div style={containerStyle}>
      <div style={contentStyle}>
        <h1 style={headerStyle}>🎮 Game Database - CRUD Operations</h1>

        {renderMessage()}

        <div className="text-center mb-4">
          <button
            type="button"
            className="btn btn-primary btn-lg me-3"
            onClick={() => setAddModalOpen(true)}
          >
            ➕ Add New Game
          </button>
          <button
            type="button"
            className="btn btn-success btn-lg"
            onClick={() => setUpdateModalOpen(true)}
          >
            ✏️ Update Game
          </button>
        </div>

        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <button className="btn btn-info me-2" onClick={loadGames}>
            🔄 Refresh Games List
          </button>
          <button className="btn btn-secondary" onClick={clearMessage}>
            Clear Messages
          </button>
        </div>

        <div style={{ marginTop: '30px' }}>
          {renderGamesList()}
        </div>

        <AddGameModal
          isOpen={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          onAddGame={handleAddGame}
          showMessage={showMessage}
        />

        <UpdateGameModal
          isOpen={updateModalOpen}
          onClose={() => {
            setUpdateModalOpen(false);
            setGameToEdit(null);
          }}
          onUpdateGame={handleUpdateGame}
          gameToEdit={gameToEdit}
          showMessage={showMessage}
        />
      </div>
    </div>
  );
};

export default ShowList;