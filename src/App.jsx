import { useEffect, useState } from 'react'; //Import React's useState and UseEffect hooks
import {format} from "date-fns"; //Import FORMAT function from date-fns

//Component definition as a function called APP.
function App() {
  /* 
  Use useState to define the current state and a function used to define the state
  syntax => const [<current state>, <state definition function>] = useState(<default current state>)
  */
  const [currentTime, setCurrentTime] = useState(new Date()); //new Date() === current date and time is the default state


  /* 
  Use useEffect in this case to perform the timing side effects of setInterval in APP component

  syntax => useEffect(<function>, <dependency>). Dependencies are used to control side effects. In this case, the dependency is [] which is runs side effects only on initial render
  */
  useEffect(() => {
    //Update the current Date and time once the component is mounted for every 1000ms
    const intervalId = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    //Clear the timer in case unmounting happens
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  //Return HTML-like code(JSX) styled with Tailwind CSS to represent the APP component
  return (
    <div className="w-screen h-svh flex justify-center items-center">
      <p className="text-xl text-blue-500 font-bold">
        The current date and time is:
        {
          //Use FORMAT function to manipulate Date and time to any readable style
          format(currentTime, " dd/MM/yyyy hh:mm:ss aaa")
        }
      </p>
    </div>
  );
}

export default App; //Export component for importation in other components/files