import { useState } from 'react'
const Statistics = ({good,bad,total}) => {

  var average=0,positive=0;

  average = (good-bad)/(total);
  positive = good*100/total;
  return (
    <div>
      <div>all {total}</div>
      <div>average {average}</div>
      <div>positive {positive} %</div>
    </div>
  )
}
const App = () => {

  const [good, setGood] = useState(0);
  const [neutral, setNeutral] = useState(0);
  const [bad, setBad] = useState(0);

  const handleClick=(setVal,val)=>{
    setVal(val+1);
  }

  var total = good+neutral+bad;

  return (
    <div>
      <div>give feedback</div>
      <div>
        <button onClick={()=>handleClick(setGood,good)}>good</button>
        <button onClick={()=>handleClick(setNeutral,neutral)}>neutral</button>
        <button onClick={()=>handleClick(setBad,bad)}>bad</button>
      </div>  
      <div>statistics</div>
      <div>good {good}</div>
      <div>neutral {neutral}</div>
      <div>bad {bad}</div>
      {total?<Statistics good={good} bad={bad} total={total} />:null}
    </div>
  )
}

export default App