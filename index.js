var weather = prompt(`
    select weather:
    summer
    winter
    autumn
    romantic
    rainny `
);

if (weather === "winter"){
    document.writeln(`


<div class="d-flex align-items-center justify-content-center"style="
    height: 100vh;
    width: 100vw;
     background-image: url(./winter-background.webp);
     background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden">
        
        <div class="card animate__animated animate__bounceIn" style="width: 23rem;">
  <img src="./winter-image.gif" class="card-img-top" alt="winter">

  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
  </div>
</div>`)
}

if (weather === "summer"){
    document.writeln(`


<div class="d-flex align-items-center justify-content-center"style="
    height: 100vh;
    width: 100vw;
     background-image: url(./summer-image1.gif);
     background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden">
        
        <div class="card animate__animated animate__zoomIn" style="width: 23rem;">
  <img src="./summer-image2.gif" class="card-img-top" alt="winter">

  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
  </div>
</div>`)
}


if (weather === "rainny"){
    document.writeln(`


<div class="d-flex align-items-center justify-content-center"style="
    height: 100vh;
    width: 100vw;
     background-image: url(./rainny-1.gif);
     background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden">
        
        <div class="card animate_animated animate__heartBeat" style="width: 23rem;">
  <img src="./rainny2.gif" class="card-img-top" alt="winter">

  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
  </div>
</div>`)
}



if (weather === "autumn"){
    document.writeln(`


<div class="d-flex align-items-center justify-content-center"style="
    height: 100vh;
    width: 100vw;
     background-image: url(./autumn-1.gif);
     background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden">
        
        <div class="card animate_animated animate__heartBeat" style="width: 23rem;">
  <img src="./autumun-2.gif" class="card-img-top" alt="winter">

  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
  </div>
</div>`)
}

if (weather === "romantic"){
    document.writeln(`


<div class="d-flex align-items-center justify-content-center"style="
    height: 100vh;
    width: 100vw;
     background-image: url(./romantic-1.gif);
     background-repeat: no-repeat;
    background-size: cover;
    overflow: hidden">
        
        <div class="card animate__animated animate__zoomIn" " style="width: 23rem;">
  <img src="./romantic-2.jpg" class="card-img-top" alt="winter">

  <div class="card-body">
    <h5 class="card-title">Card title</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
  </div>
</div>`)
}

