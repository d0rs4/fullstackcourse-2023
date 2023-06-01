import { useState } from 'react'

const App = () => {
  const anecdotes = [
    'If it hurts, do it more often.',
    'Adding manpower to a late software project makes it later!',
    'The first 90 percent of the code accounts for the first 10 percent of the development time...The remaining 10 percent of the code accounts for the other 90 percent of the development time.',
    'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
    'Premature optimization is the root of all evil.',
    'Debugging is twice as hard as writing the code in the first place. Therefore, if you write the code as cleverly as possible, you are, by definition, not smart enough to debug it.',
    'Programming without an extremely heavy use of console.log is same as if a doctor would refuse to use x-rays or blood tests when diagnosing patients.',
    'The only way to go fast, is to go well.'
  ]
   
  const [selected, setSelected] = useState(0);
  const [points,setPoints]=useState(new Int32Array(8));

  const randomAnecdote=()=>setSelected(Math.round(Math.random()*(anecdotes.length-1)));

  const handleVote = () =>setPoints({ ...points, [selected]: points[selected] + 1 });

  let pointsList = Object.values(points);
  
  let indexOfMax = pointsList.indexOf(Math.max(...pointsList));

  return (
    <div>
      <div>Anecdote of the day</div>
      <div>{anecdotes[selected]}</div>
      <div>has {points[selected]} votes</div>
      <button onClick={handleVote}>vote</button>
      <button onClick={randomAnecdote}>next anecdote</button>
      <div>Anecdote with most votes</div>
      <div>{anecdotes[indexOfMax]}</div>
      <div>has {points[indexOfMax]} votes</div>
    </div>
  )
}

export default App