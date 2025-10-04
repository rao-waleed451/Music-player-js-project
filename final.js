let progress=document.querySelector(".progress");
let song=document.querySelector(".song");
let ctrlIcon=document.querySelector(".controls .play i")

song.onloadedmetadata=function(){
    progress.max=song.duration
    progress.value=song.currentTime
}

ctrlIcon.addEventListener("click",()=>{
    // <i class="fa-solid fa-pause"></i>
    if(ctrlIcon.classList.contains("fa-play")){
        ctrlIcon.classList.remove("fa-play")
        ctrlIcon.classList.add("fa-pause")
        song.play()
    }
    else{
        ctrlIcon.classList.remove("fa-pause")
        ctrlIcon.classList.add("fa-play")
        song.pause()
    }
})

if(song.play()){
    setInterval(()=>{
        progress.value=song.currentTime;
    },500)
}

progress.onchange=function(){
    song.play();
      ctrlIcon.classList.remove("fa-play")
        ctrlIcon.classList.add("fa-pause")
    song.currentTime=progress.value;
}
