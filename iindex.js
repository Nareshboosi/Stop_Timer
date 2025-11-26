let startBtn=document.getElementById("startBtn")
let resetBtn=document.getElementById("resetBtn");
let stopBtn=document.getElementById("stopBtn");
let timer=document.getElementById("timer");

let seconds=0
let minitues=0
let hours=0
let time
let is_timeout=false
startBtn.onclick=()=>{
    if(is_timeout==true){
            return
        }
        is_timeout=true
  time=  setInterval(()=>{


        
        
        seconds++
        // console.log(seconds);
        if(seconds==60){
            minitues++
            seconds=0
       
        }
        if(minitues==60){
            hours++
            minitues=0
        }
        // console.log(minitues+":"+seconds)
       
    timer.textContent=(hours<10?'0'+hours:hours)+":"+(minitues<10?'0'+minitues:minitues)+":"+(seconds<10?'0'+seconds:seconds);
        

    },1000)

}

resetBtn.onclick=()=>{
   clearInterval(time)
   minitues=0
   seconds=0
   timer.textContent="00:00:00"
   is_timeout=false
}

stopBtn.onclick=()=>{
    clearInterval(time)
    is_timeout=false
}