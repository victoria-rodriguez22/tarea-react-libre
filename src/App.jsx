import { useState } from 'react';
import './App.css';

function App() {
  const [tarea, setTarea] = useState("");
  const [listaTareas, setListaTareas] = useState([]);

  const agregarTarea = () => {
    if(tarea.trim() !== ""){
      setListaTareas([...listaTareas, {id: Date.now(), texto: tarea, completada: false}]);
      setTarea("");
    }
  }

  const borrarTarea = (id) => {
    setListaTareas(listaTareas.filter(t => t.id !== id));
  }

  const marcarCompletada = (id) => {
    setListaTareas(listaTareas.map(t => t.id === id ? {...t, completada: !t.completada} : t));
  }

  return (
    <div className="App">
      <h1>📋 Mi Lista de Tareas - Tarea Libre React JS</h1>
      <div className="caja-input">
        <input 
          type="text"
          placeholder="Escribe tu tarea aquí..."
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
        />
        <button onClick={agregarTarea}>Agregar</button>
      </div>
      <ul>
        {listaTareas.map((item) => (
          <li key={item.id} className={item.completada ? "completado" : ""}>
            <span onClick={() => marcarCompletada(item.id)}>{item.texto}</span>
            <button onClick={() => borrarTarea(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;