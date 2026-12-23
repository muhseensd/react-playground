// export function MyButtton() {
//   function handleClick() {
//     alert("You clicked me");
//   }

import { useState } from "react";

//   return <button onClick={handleClick}>Click to test</button>;
// }

export function MyButtton (){
    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1)
    }

    return(
        <button onClick={handleClick}>
            Clicked {count} times
        </button>
    )
}