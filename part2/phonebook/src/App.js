import { useEffect, useState } from "react";
import { Filter } from "./components/Filter";
import { Persons } from "./components/Persons";
import { PersonForm } from "./components/PersonForm";
import personService from "./services/persons";
import { ShowMessage } from "./components/ShowMessage.js";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [searchResult, setSearchResult] = useState();
  const [message,setMessage]=useState("");
  const [messageType,setMessageType]=useState("");

  const submitForm = (e) => {
    e.preventDefault();
    if (persons.find((p) => (p.name === newName))) {
      const person = persons.find((p) => p.name === newName);
      const changedPerson = { ...person, number: newNumber };
      const id = person.id;
      personService.update(id, changedPerson).then((res) => {
        setPersons(persons.map((p) => (p.id !== id ? p : res.data)));
        setNewName("");
        setNewNumber("");
        setMessage(`${newName}'s number is changed`);
        setMessageType("success");
        setTimeout(()=>{
          setMessage("");
        },2000)
        
      }).catch(err=>{
        setMessage(`information of ${newName} has already been removed from server`);
        setMessageType("error");
        setTimeout(()=>{
          setMessage("");
        },2000)
      })
      ;
    } else {
      const newObject = {
        name: newName,
        number: newNumber,
        id: Math.random(),
      };
      personService.create(newObject).then((res) => {
        setPersons([...persons, newObject]);
        setNewName("");
        setNewNumber("");
        setMessage(`Added ${newName}`);
        setMessageType("success");
        setTimeout(()=>{
          setMessage("");
        },2000)
        
      });
    }
  };

  useEffect(() => {
    personService.getAll().then((res) => setPersons(res.data));
  }, []);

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
      {message&&<ShowMessage message={message} messageType={messageType}/>}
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
      <Persons
        searchResult={searchResult}
        persons={persons}
        setPersons={setPersons}
      />
    </div>
  );
};

export default App;
