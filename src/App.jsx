import { useEffect, useState } from 'react';
import {format} from "date-fns"; //Import FORMAT function from date-fns

function App() {

  const [currentTime , setCurrentTime] = useState(new Date());

  useEffect(() => {

    //Update the current Date and time once the component is mounted for every 1000ms
    const intervalId =  setInterval(() => {

      setCurrentTime(new Date());
      
    }, 1000);

    //Clear the timer in case unmounting happens
    return () => {
      clearInterval(intervalId);
    };

  }, []);

  return (
    <div className="w-screen h-svh flex justify-center items-center">
      <p className="text-xl text-blue-500 font-bold">
        The current date and time is: 
        {
        //Use FORMAT function to manipulate Date and time to any readable style
        format(
          currentTime,
          " dd/MM/yyyy hh:mm:ss aaa",
        )
        }
      </p>
    </div>
  );
}

export default App;