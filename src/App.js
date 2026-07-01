import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const savedItems = localStorage.getItem('items');
    if (savedItems) setItems(JSON.parse(savedItems));
  }, []);

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      setError('Por favor ingresa un texto válido');
      return;
    }
    if (editingId) {
      setItems(items.map(i => i.id === editingId ? {...i, text: trimmed} : i));
      setEditingId(null);
    } else {
      setItems([...items, {id: Date.now(), text: trimmed, completed: false}]);
    }
    setInputValue('');
    setError('');
  };

  const deleteItem = (id) => {
    if (window.confirm('¿Eliminar este elemento?')) {
      setItems(items.filter(i => i.id !== id));
    }
  };

  const toggleComplete = (id) => {
    setItems(items.map(i => i.id === id ? {...i, completed: !i.completed} : i));
  };

  const clearAll = () => {
    if (window.confirm('¿Borrar TODOS los elementos?')) setItems([]);
  };

  const filtered = items.filter(i => i.text.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="App">
      <h1>📋 CRUD React con LocalStorage</h1>
      
      <div className="form-container">
        <input
          value={inputValue}
          onChange={e => setInputValue(e.target.value)}
          placeholder={editingId ? "Editar..." : "Nuevo elemento..."}
          onKeyPress={e => e.key === 'Enter' && addOrUpdateItem()}
        />
        <button onClick={addOrUpdateItem} className="btn-add">
          {editingId ? 'Actualizar' : 'Agregar'}
        </button>
        {error && <p style={{color:'red'}}>{error}</p>}
      </div>

      <div className="list-container">
        <input
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          placeholder="Buscar..."
          className="search"
        />
        <p className="counter">Total: {items.length} | Filtrados: {filtered.length}</p>

        {filtered.map(item => (
          <div key={item.id} className={`item ${item.completed ? 'completed' : ''}`}>
            <input type="checkbox" checked={item.completed} onChange={() => toggleComplete(item.id)} />
            <span>{item.text}</span>
            <div>
              <button onClick={() => {setEditingId(item.id); setInputValue(item.text);}} className="btn-edit">Editar</button>
              <button onClick={() => deleteItem(item.id)} className="btn-delete">Eliminar</button>
            </div>
          </div>
        ))}

        {items.length > 0 && <button onClick={clearAll} className="btn-clear">🗑️ Borrar Todo</button>}
      </div>
    </div>
  );
}

export default App;