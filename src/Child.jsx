function Child(props) {

  function handleClick() {
    props.sendData("Hello Parent 👋");
  }

  return (
    <div>
      <h2>Child Component</h2>
      <button onClick={handleClick}>
        Send Data to Parent
      </button>
    </div>
  );
}

export default Child;

