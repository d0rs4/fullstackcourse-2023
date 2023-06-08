import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([{ name: "Arto Hellas" }]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");

  const submitForm = (e) => {
    e.preventDefault();
    if (persons.find((item) => item.name === newName)) {
      alert(`${newName} is already added to phonebook`);
    } else {
      console.log(persons);
      setPersons([...persons, { name: newName, number:newNumber}]);
      setNewName(""); 
      setNewNumber("");
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <form onSubmit={submitForm}>
        <div>
          name: <input onChange={(e)=>setNewName(e.target.value)} value={newName} />
        </div>
        <div>number: <input onChange={(e)=>setNewNumber(e.target.value)} value={newNumber}/></div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>
        {persons.map((item) => (
          <div key={item.name}>{item.name} {item.number}</div>
        ))}
      </div>
    </div>
  );
};

export default App;
