function youTubevideo(youTubePlay, youTubeAdd) { //function which takes two callback functions as parameters
  youTubePlay();//calling the first callback function
  youTubeAdd();//calling the second callback function
}

function youTubePlay() {//function which is passed as a callback function to the youTubevideo function
  console.log("YouTube video is playing");
}

function youTubeAdd() {//function which is passed as a callback function to the youTubevideo function
  console.log("Advertisement is started");
}

youTubevideo(youTubePlay, youTubeAdd);//calling the youTubevideo function and passing the two callback functions as arguments
