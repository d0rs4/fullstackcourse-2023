const Header = ({ course }) => <h1>{course}</h1>;

const Total = ({ parts }) => {
  const initialValue = 0;
  const total = parts.reduce((accumulator, item) => {
    return accumulator + item.exercises;
  }, initialValue);

  return <p>total of {total} exercises</p>;
};

const Part = ({ part }) => (
  <p>
    {part.name} {part.exercises}
  </p>
);

const Content = ({ parts }) => (
  <>
    {parts.map((item) => (
      <Part key={item.id} part={item} />
    ))}
  </>
);

export const Course = ({ course }) => {
  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  );
};