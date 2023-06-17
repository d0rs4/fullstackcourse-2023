import { useEffect, useState } from "react";
import { Filter } from "./components/Filter";
import { Persons } from "./components/Persons";
import { PersonForm } from "./components/PersonForm";
import axios from "axios";
const baseUrl="http://localhost:3001/persons";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [searchResult, setSearchResult] = useState();

  const submitForm = (e) => {
    e.preventDefault();
    if (persons.find((item) => item.name === newName)) {
      alert(`${newName} is already added to phonebook`);
    } else {
     



      axios.post(baseUrl,
        
        { name: newName, number: newNumber, id: persons.length + 1 },
      ).then(res=>{


        setPersons([
          ...persons,
          { name: res.data.name, number: res.data.number, id: persons.length + 1 },
        ]);
        setNewName("");
        setNewNumber("");
      });

     
    }
  };

  useEffect(()=>{
    axios.get(baseUrl).then(res=>{
      setPersons(res.data);
    })
  },[])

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
      <Filter handleSearch={handleSearch} />
      <h2>add a new</h2>
      <PersonForm
        submitForm={submitForm}
        newName={newName}
        setNewName={setNewName}
        newNumber={newNumber}
        setNewNumber={setNewNumber}
      />
      <h3>Numbers</h3>
      <Persons searchResult={searchResult} persons={persons} />
    </div>
  );
};

export default App;
