import { useState } from "react";

const Button = ({ handleButton, text }) => (
  <button onClick={handleButton}>{text}</button>
);

const Statistics = ({ good, neutral, bad }) => {
  var average = 0,
    positive = 0,
    total = 0;
  total = good + neutral + bad;
  average = (good - bad) / total;
  positive = (good * 100) / total;

  return (
    <table>
      <tbody>
        <StatisticLine text="good" value={good} />
        <StatisticLine text="neutral" value={neutral} />
        <StatisticLine text="bad" value={bad} />
        {total ? (
          <>
            <StatisticLine text="all" value={total} />
            <StatisticLine text="average" value={average} />
            <StatisticLine text="positive" value={positive} />
          </>
        ) : null}
      </tbody>
    </table>
  );
};

const StatisticLine = ({ text, value }) => (
  <tr>
    <td>{text}</td>
    <td>
      {value}
      {text === "positive" ? "%" : null}
    </td>
  </tr>
);

const App = () => {
  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const handleClick = (setVal, val) => {
    setVal(val + 1);
  };

  return (
    <div>
      <div>give feedback</div>
      <Button handleButton={() => handleClick(setGood, good)} text="good" />
      <Button
        handleButton={() => handleClick(setNeutral, neutral)}
        text="neutral"
      />
      <Button handleButton={() => handleClick(setBad, bad)} text="bad" />
      <div>statistics</div>
      <Statistics good={good} neutral={neutral} bad={bad} />
    </div>
  );
};

export default App;
