import personService from "../services/persons";
export const Persons = ({ searchResult, persons, setPersons }) => {
  const deleteServicee = (props) => {
    if (window.confirm(`Delete ${props.name} ?`)) {
      personService.deletePerson(props.id);
      setPersons(persons.filter((item) => item.id !== props.id));
    }
  };

  return (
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
              <button onClick={() => deleteServicee(item)}>delete</button>
            </div>
          ))}
    </div>
  );
};
