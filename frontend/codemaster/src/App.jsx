import Author from "./components/Author";

const App = () => {
  const now  = new Date();
  const a = 20;
  const b = 40;

  return (
    <>
    <div>CodeMaster App</div>
    <div>
       <p>Hello React developer, the current date and time is {now.toString()}</p>
       <h4>The sum of {a} and {b} is {a + b}</h4>
       <Author name="James Doe" />
    </div>
    </>
  );
}

export default App;