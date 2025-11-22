function diceroll() {
  const numofdice = document.getElementById("numofdice").value;
  const diceresult = document.getElementById("diceresult");
  const diceimg = document.getElementById("diceimg");
  const dicefaces = [];
  const diceimages = [];

  for (let i = 0; i < numofdice; i++) {
    const value = Math.floor(Math.random() * 6) + 1;
    dicefaces.push(value);
    diceimages.push(
      `<img src="Dice-Pics/${value}.png" alt="Dice ${value}" width="50" height="50">`
    );

    // Add a line break after every 4th dice
    if ((i + 1) % 4 === 0) {
      diceimages.push("<br>");
    }
  }

  console.log(dicefaces);
  console.log(diceimages);
  diceimg.innerHTML = diceimages.join(" ");
  diceresult.innerHTML = `You rolled: ${dicefaces.join(", ")}`;
}

/*

   const value = Math.floor(Math.random() * 6) + 1;
   diceimages.push(`<img src="Dice-Pics/${value}.png" alt="Dice ${value}" width="50" height="50">`);


   
*/