export function MyButtton() {
  function handleClick() {
    alert("You clicked me");
  }

  return <button onClick={handleClick}>Click to test</button>;
}
