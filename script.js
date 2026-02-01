console.log("let`s start it");
let currentsong = new Audio()
let music;
let crrfolder;
function toMinutesSeconds(seconds) {
    seconds = Math.floor(seconds); // 👈 Ensure integer seconds only
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

async function getmusic(folder) {
    currfolder = folder;
    let a = await fetch(`http://127.0.0.1:3000/${folder}/`)
    let response = await a.text()
    console.log(response);
    let div = document.createElement("div")
    div.innerHTML = response;
    let as = div.getElementsByTagName("a")
    music = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            music.push(element.href.split(`/${folder}/`)[1])
        }

    }

    let songul = document.querySelector(".songlists").getElementsByTagName("ul")[0]
    songul.innerHTML = ""
    for (const song of music) {
        songul.innerHTML = songul.innerHTML + `<li> <img class="invert" src="music.svg" alt="">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ")}</div>
                                <div>Abhay</div>
                            </div>
                            <div class="playnow">
                                <span>Play now</span>
                            <img class="invert" src="play.svg" alt="">
                            </div></li>`

    }
    Array.from(document.querySelector(".songlists").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML);
            playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })



    })

    return music
}


const playmusic = (track, pause = false) => {
    currentsong.src = `/${currfolder}/` + track;
    if (!pause) {
        currentsong.play()
        play.src = "pause.svg"
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00.00 / 00.00"

};
async function displayalbum() {
    let a = await fetch(`http://127.0.0.1:3000/music/`)
    let response = await a.text()
    let div = document.createElement("div")
    div.innerHTML = response;
    let anchor = div.getElementsByTagName("a")
    let cardcontainer = document.querySelector(".cardcontainer")
    let array = Array.from(anchor)
    for (let index = 0; index < array.length; index++) {
        const e = array[index];


        if (e.href.includes("/music") && !e.href.includes(".htaaccess")) {
            let folder = e.href.split("/").slice(-2)[0];
            let a = await fetch(`http://127.0.0.1:3000/music/${folder}/info.json`)
            let response = await a.json()
            console.log(response);

            cardcontainer.innerHTML = cardcontainer.innerHTML + `<div data-folder="${folder}" class="card">
                        <div class="play">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="35" height="35">
                                <circle cx="12" cy="12" r="12" fill="rgb(30, 216, 30)" />
                                <path
                                    d="M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z"
                                    fill="black" />
                            </svg>

                        </div>
                        <img src="/music/${folder}/coverr.jpg" alt="">
                        <h3>${response.title}</h3>
                        <p>${response.description}</p>
                    </div>`
        }
    }
}

async function main() {

    music = await getmusic("music/ncs")
    playmusic(music[0], true)

    // display all the albums on the page
    await displayalbum()



    let songul = document.querySelector(".songlists").getElementsByTagName("ul")[0]
    songul.innerHTML = ""
    for (const song of music) {
        songul.innerHTML = songul.innerHTML + `<li> <img class="invert" src="music.svg" alt="">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ")}</div>
                                <div>Abhay</div>
                            </div>
                            <div class="playnow">
                                <span>Play now</span>
                            <img class="invert" src="play.svg" alt="">
                            </div></li>`

    }
    Array.from(document.querySelector(".songlists").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML);
            playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })



    })

    // attach event listner to play , next and previous

    play.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play()
            play.src = "pause.svg"
        } else {
            currentsong.pause()
            play.src = "play.svg"
        }
    })

    // listen for timeupdate

    currentsong.addEventListener("timeupdate", () => {
        console.log(currentsong.currentTime, currentsong.duration);
        document.querySelector(".songtime").innerHTML = `${toMinutesSeconds(currentsong.currentTime)}/${toMinutesSeconds(currentsong.duration)}`
        document.querySelector(".circle").style.left = ((currentsong.currentTime / currentsong.duration)) * 100 + "%"

    })

    // add eventlistner to seekbar

    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%"
        currentsong.currentTime = ((currentsong.duration) * percent) / 100


    })

    // add a event listner to hamburger

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0"
    })

    // add a event listner to close icon

    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%"
    })

    // add a eventlistner to prev and next button

    previous.addEventListener("click", () => {
        console.log(" prev was clicked");
        console.log(currentsong);
        let index = music.indexOf(currentsong.src.split("/").slice(-1)[0])
        if ((index - 1) >= 0) {
            playmusic(music[index - 1])
        }


    })
    next.addEventListener("click", () => {
        currentsong.pause()
        console.log("next was clicked");
        let index = music.indexOf(currentsong.src.split("/").slice(-1)[0])
        if ((index + 1) < music.length) {
            playmusic(music[index + 1])
        }





    })

    // add event listner to volume

    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
        console.log(e, e.target, e.target.value);
        currentsong.volume = parseInt(e.target.value) / 100

    })

    // whenver the clicked the card then the folder is showed

    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", async item => {
            console.log(item, item.currentTarget.dataset);
            music = await getmusic(`music/${item.currentTarget.dataset.folder}`)
            playmusic(music[0]);

        })
    })

    // add event listner to volume
    document.querySelector(".volume>img").addEventListener("click", e => {
        console.log(e.target);
        if (e.target.src.includes("volume.svg")) {
            e.target.src = e.target.src.replace("volume.svg", "mute.svg")
            currentsong.volume = 0;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 0;
        }
        else {
            e.target.src = e.target.src.replace("mute.svg", "volume.svg")
            currentsong.volume = .10;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 10;
        }


    })




}
main()
