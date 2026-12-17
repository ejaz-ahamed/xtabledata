import { useRef, useState } from 'react';
import './App.css';

function App() {
  const [place, setPlace] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [rows, setRows] = useState([]);
  const nextId = useRef(1);
  const placeInput = useRef(null);

  const clearForm = () => {
    setPlace('');
    setName('');
    setAge('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedPlace = place.trim();
    const trimmedName = name.trim();
    const trimmedAge = age.trim();
    if (!trimmedPlace || !trimmedName || !trimmedAge) return;

    const row = { id: nextId.current, place: trimmedPlace, name: trimmedName, age: trimmedAge };
    nextId.current += 1;

    setRows((current) => [...current, row]);
    clearForm();
    placeInput.current?.focus();
  };

  const handleRemove = (id) => {
    setRows((current) => current.filter((row) => row.id !== id));
  };

  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <h1>Add People to Table</h1>
          <p className="subtitle">Enter Place, Name, and Age, then click Add.</p>
        </header>

        <form className="people-form" onSubmit={handleSubmit}>
          <div className="fields">
            <div className="field">
              <label htmlFor="person-place">Place</label>
              <input
                id="person-place"
                ref={placeInput}
                type="text"
                name="place"
                placeholder="e.g. Mumbai"
                value={place}
                onChange={(event) => setPlace(event.target.value)}
                autoComplete="off"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="person-name">Name</label>
              <input
                id="person-name"
                type="text"
                name="name"
                placeholder="e.g. Akash"
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoComplete="off"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="person-age">Age</label>
              <input
                id="person-age"
                type="number"
                name="age"
                placeholder="e.g. 24"
                min="0"
                max="150"
                value={age}
                onChange={(event) => setAge(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="actions">
            <button type="submit" className="btn btn-primary">
              Add
            </button>
            <button type="button" className="btn btn-secondary" onClick={clearForm}>
              Clear
            </button>
          </div>
        </form>

        <div className="table-card">
          {rows.length === 0 ? (
            <p className="empty-state">No entries yet. Add your first row!</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th scope="col">Place</th>
                    <th scope="col">Name</th>
                    <th scope="col">Age</th>
                    <th scope="col">
                      <span className="visually-hidden">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      <td>{row.place}</td>
                      <td>{row.name}</td>
                      <td>{row.age}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-remove"
                          onClick={() => handleRemove(row.id)}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default App;
