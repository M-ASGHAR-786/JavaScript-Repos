  const background = document.body;

  function playSound(e){
    const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
    const key = document.querySelector(`.key[data-key="${e.keyCode}"]`);
    key.classList.add("playing")
    background.classList.add("backgroundSpark");

    if(!audio) return; // Stops the functioin
    audio.currentTime = 0;
    audio.play()
    setTimeout(() => {
      background.classList.remove("backgroundSpark");
    }, 150);
  }

  function removeTransition(e){
    if(e.propertyName !== "transform") return;   
    this.classList.remove("playing");
    

    }

  const keys = document.querySelectorAll(".key")
  keys.forEach(key => key.addEventListener("transitionend", removeTransition));
  window.addEventListener("keydown", playSound)
