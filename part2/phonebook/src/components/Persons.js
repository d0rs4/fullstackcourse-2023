
export const Persons = ({searchResult,persons}) => {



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
            </div>
          ))}
    </div>
  );
};
