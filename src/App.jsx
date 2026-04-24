function App() {
  const hendel = () => {
    alert("hello world");
  };


  const hendelClick = (massege) => {
    alert(massege);
  };


  const hendelInput = (event) => {
    console.log("Kiritilgan qiymat", event.target.value);
  };

  const handleBtn = (condition) => {
    if (condition) {
      alert("Shart bajarildi!");
    } else {
      alert("Shart bajarilmadi!");
    }
  };


  return (
    <div>
      <button onClick={hendel}>click</button>
      <button onClick={() => hendelClick("Mars IT school")}>Massage</button>
      <input type="text" onChange={hendelInput} />
      <button onClick={() => handleBtn(true)}>Bos</button>
    </div>
  );
}

export default App;
