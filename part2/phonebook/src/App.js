import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([
    { name: "Arto Hellas", number: "040-123456", id: 1 },
    { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
    { name: "Dan Abramov", number: "12-43-234345", id: 3 },
    { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
  ]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [searchResult, setSearchResult] = useState();

  const submitForm = (e) => {
    e.preventDefault();
    if (persons.find((item) => item.name === newName)) {
      alert(`${newName} is already added to phonebook`);
    } else {
      console.log(persons);
      setPersons([...persons, { name: newName, number: newNumber ,id:persons.length+1}]);
      setNewName("");
      setNewNumber("");
    }
  };

  const handleSearch = (e) => {
    setSearchResult(
      persons.filter((item) =>
        item.name.toUpperCase().startsWith(e.target.value.toUpperCase())
      )
    );
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        filter shown with <input onChange={handleSearch} />
      </div>
      <h2>add a new</h2>
      <form onSubmit={submitForm}>
        <div>
          name:{" "}
          <input onChange={(e) => setNewName(e.target.value)} value={newName} />
        </div>
        <div>
          number:{" "}
          <input
            onChange={(e) => setNewNumber(e.target.value)}
            value={newNumber}
          />
        </div>
        <div>
          <button type="submit">add</button>
        </div>
      </form>
      <h2>Numbers</h2>
      <div>
        {searchResult
          ? searchResult.map((item) => (
              <div key={item.name}>
                {item.name} {item.number}
              </div>
            ))
          : persons.map((item) => (
              <div key={item.name}>
                {item.name} {item.number}
              </div>
            ))}
      </div>
    </div>
  );
};

export default App;
