console.log("Welcome to Spotify");

// initializing variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myprogressBar = document.getElementById('myprogressBar');
let gif = document.getElementById('gif');
let songitems = Array.from(document.getElementsByClassName('songitem'));
let song =[
    {songName: "salam-e-ishq", FilePath: "songs/1.mp3", coverpath: "covers/1.jpg"},
    {songName: "Cielo-huma-huma", FilePath: "songs/2.mp3", coverpath: "covers/2.jpg"},
    {songName: "Deaf key - Invincible..", FilePath: "songs/3.mp3", coverpath: "covers/3.jpg"},
    {songName: "Different Heaven & Ehide", FilePath: "songs/4.mp3", coverpath: "covers/4.jpg"},
    {songName: "jai shree ram", FilePath: "songs/5.mp3", coverpath: "covers/5.jpg"},
    {songName: "janji-Heroes-tones.", FilePath: "songs/6.mp3", coverpath: "covers/6.jpg"}, 
    {songName: "ishq", FilePath: "songs/2.mp3", coverpath: "covers/7.jpg"}, 
    {songName: "salam-ishq", FilePath: "songs/2.mp3", coverpath: "covers/8.jpg"}, 
    {songName: "war 2..", FilePath: "songs/2.mp3", coverpath: "covers/9.jpg"}, 
]
songitems.forEach((element,i) =>{
    element.getElementsByTagName("img")[0].src = song[i].coverpath;
    element.getElementsByClassName("songName")[0].innerText = song[i].songName;
})

// audioElement.play();

// handle play/pause click
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime <= 0){
    audioElement.play();
    masterPlay.classList.remove('fa-circle-play');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
    masterPlay.classList.remove('fa-pause-circle');
    masterPlay.classList.add('fa-play-circle');
    gif.style.opacity = 0;
    }
})
// Listen to Events
audioElement.addEventListener('timeupdate',()=>{
    console.log('timeupdate');
    // update seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    console.log(progress);
    myprogressBar.value = progress;
})

myprogressBar.addEventListener('change',()=>{
    audioElement.currentTime = myprogressBar.value * audioElement .duration / 100;
})

const makeAllplay =()=>{
    element.classList.remove('fa-pause-circle');
    element.classList.remove('fa-play-circle');
    Array.from(document.getElementsByClassName('songitemPlay')).forEach((element)=>{     
    })
}

Array.from(document.getElementsByClassName('songitemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=> {
        console.log(e.target);
        makeAllplay();
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa- pause-circle');
        audioElement.src = 'songs/3.mp3';
        audioElement.currentTime = 0;
        audioElement.play();
    })
})
