
let songs = [
    "21 Savage - a lot (Official Video) ft. J. Cole.mp3",
    "Bachke Bachke (Full Video) Karan Aujla I Ikky _ Latest Punjabi Songs 2023.mp3",
    "Central Cee ft. Travis Scott - Motion (Music Video).mp3",
    "Chitta Kurta (Full video) Karan Aujla feat. Gurlez Akhtar _ Deep jandu _ Punjabi Songs 2019.mp3",
    "Daddy Yankee and Diljit Dosanjh - POKITO  (Official Music Video).mp3",
    "David Guetta & Bebe Rexha - I'm Good (Blue) [Official Music Video].mp3",
    "Diljit Dosanjh_ Born To Shine (Official Music Video) G.O.A.T.mp3",
    "Finding Her (Lyrics) - Kushagra, Bharath _ Aesthetic Lyrical Video _ @NeonNazm.mp3",
    "Gangsta - Karan Aujla Ft. YG _ Rupan Bal _ Yeah Proof (Official Music Video).mp3",
    "Headliner ( Official Music Video ) Navaan Sandhu _ New Panjabi Songs 2026.mp3",
    "Karan Aujla brings out Kr$na to perform YKWIM!.mp3",
    "Laembadgini (Full Song) _ Diljit Dosanjh _ Veet Baljit _ Latest Punjabi Songs 2016 _ Speed Records.mp3",
    "Mexico Koka _ Karan Aujla (Full Video) Mahira Sharma Latest Punjabi Song 2021.mp3",
    "Or Bta - Sintaa (Official Music Video) _ New Haryanvi Song 2026.mp3",
    "Proper Patola - Official Video _ Diljit Dosanjh _ Badshah.mp3",
    "Rim (Official Video) _ Four Sins _ Old Sinners.mp3",
    "The Kid LAROI, Justin Bieber - Stay (Lyrics).mp3",
    "Thok Deta Beliya De Sardar Ne (Official Video) Vailiyaan De Sardaar _ Avengers Doomsday _ New Song.mp3"
];

let currentSong = new Audio();
let currentIndex = 0;
let currFolder = "songs";
let lastVolume = 1;

function formatTime(time) {
    if (isNaN(time) || time < 0) return "00:00";
    let min = Math.floor(time / 60);
    let sec = Math.floor(time % 60);
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

function setSeekbar(percent) {
    if (percent < 0) percent = 0;
    if (percent > 100) percent = 100;
    document.querySelector(".seekbar-fill").style.width = percent + "%";
    document.querySelector(".circle").style.left = percent + "%";
}

function showSongs(list) {
    let songUl = document.querySelector(".songList ul");
    songUl.innerHTML = "";

    for (let i = 0; i < list.length; i++) {
        let song = list[i];
        let displayName = decodeURIComponent(song).replace(".mp3", "");
        let parts = displayName.split(" - ");
        let title = parts[0];
        let artist = parts[1] || "Unknown Artist";

        songUl.innerHTML += `<li data-index="${i}">
            <img class="invert" src="svg/music.svg" alt="">
            <div class="info">
                <div class="song-title">${title}</div>
                <div class="song-artist">${artist}</div>
            </div>
            <div class="playnow">
                <img class="invert" src="svg/play.svg" alt="Play">
            </div>
        </li>`;
    }

    let listItems = document.querySelectorAll(".songList li");
    listItems.forEach((item) => {
        item.addEventListener("click", () => {
            currentIndex = Number(item.getAttribute("data-index"));
            playMusic(songs[currentIndex]);
        });
    });
}

function highlightSong() {
    let listItems = document.querySelectorAll(".songList li");
    listItems.forEach((item, index) => {
        let icon = item.querySelector(".playnow img");
        if (index === currentIndex) {
            item.classList.add("active-song");
            if (icon) icon.src = currentSong.paused ? "svg/play.svg" : "svg/pause.svg";
        } else {
            item.classList.remove("active-song");
            if (icon) icon.src = "svg/play.svg";
        }
    });
}

function playMusic(track, pause = false) {
    currentSong.src = `./songs/${encodeURIComponent(track)}`;

    let displayName = decodeURIComponent(track).replace(".mp3", "");
    document.querySelector(".songinfo").innerHTML = displayName;
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00";
    setSeekbar(0);

    if (!pause) {
        currentSong.play();
        document.querySelector("#play").src = "svg/pause.svg";
    } else {
        document.querySelector("#play").src = "svg/play.svg";
    }

    highlightSong();
}

function findSongIndex(keyword) {
    if (!keyword) return -1;
    let target = keyword.toLowerCase();

    for (let i = 0; i < songs.length; i++) {
        let name = decodeURIComponent(songs[i]).toLowerCase();
        if (name.includes(target)) {
            return i;
        }
    }
    return -1;
}

function main() {
    showSongs(songs);

    if (songs.length > 0) {
        playMusic(songs[0], true);
    }

    document.querySelector("#play").addEventListener("click", () => {
        if (!currentSong.src) return;

        if (currentSong.paused) {
            currentSong.play();
            document.querySelector("#play").src = "svg/pause.svg";
        } else {
            currentSong.pause();
            document.querySelector("#play").src = "svg/play.svg";
        }
        highlightSong();
    });

    document.querySelector("#next").addEventListener("click", () => {
        if (!songs.length) return;
        currentIndex = (currentIndex + 1) % songs.length;
        playMusic(songs[currentIndex]);
    });

    document.querySelector("#previous").addEventListener("click", () => {
        if (!songs.length) return;
        currentIndex = (currentIndex - 1 + songs.length) % songs.length;
        playMusic(songs[currentIndex]);
    });

    currentSong.addEventListener("timeupdate", () => {
        if (!currentSong.duration) return;

        let progress = (currentSong.currentTime / currentSong.duration) * 100;
        setSeekbar(progress);
        document.querySelector(".songtime").innerHTML =
            `${formatTime(currentSong.currentTime)} / ${formatTime(currentSong.duration)}`;
    });

    document.querySelector(".seekbar").addEventListener("click", (e) => {
        if (!currentSong.duration) return;

        let rect = e.currentTarget.getBoundingClientRect();
        let percent = ((e.clientX - rect.left) / rect.width) * 100;
        currentSong.currentTime = (percent / 100) * currentSong.duration;
        setSeekbar(percent);
    });

    currentSong.addEventListener("ended", () => {
        if (!songs.length) return;
        currentIndex = (currentIndex + 1) % songs.length;
        playMusic(songs[currentIndex]);
    });

    let volumeRange = document.querySelector("#volumeRange");
    let volumeIcon = document.querySelector("#volumeIcon");

    volumeRange.addEventListener("input", (e) => {
        let vol = Number(e.target.value) / 100;
        currentSong.volume = vol;
        volumeIcon.src = vol === 0 ? "svg/mute.svg" : "svg/volume.svg";
        if (vol > 0) lastVolume = vol;
    });

    volumeIcon.addEventListener("click", () => {
        if (currentSong.volume > 0) {
            lastVolume = currentSong.volume;
            currentSong.volume = 0;
            volumeRange.value = 0;
            volumeIcon.src = "svg/mute.svg";
        } else {
            currentSong.volume = lastVolume;
            volumeRange.value = lastVolume * 100;
            volumeIcon.src = "svg/volume.svg";
        }
    });

    let searchBtn = document.querySelector("#searchBtn");
    let searchBox = document.querySelector("#searchBox");
    let searchInput = document.querySelector("#searchInput");

    searchBtn.addEventListener("click", () => {
        if (searchBox.style.display === "block") {
            searchBox.style.display = "none";
        } else {
            searchBox.style.display = "block";
            searchInput.focus();
        }
    });

    searchInput.addEventListener("input", () => {
        let query = searchInput.value.toLowerCase();
        let listItems = document.querySelectorAll(".songList li");

        listItems.forEach((item) => {
            let text = item.innerText.toLowerCase();
            item.style.display = text.includes(query) ? "flex" : "none";
        });
    });

    document.querySelector("#homeBtn").addEventListener("click", () => {
        searchInput.value = "";
        searchBox.style.display = "none";
        document.querySelectorAll(".songList li").forEach((item) => {
            item.style.display = "flex";
        });
    });

    let cards = document.querySelectorAll(".card");
    cards.forEach((card) => {
        card.addEventListener("click", () => {
            if (!songs.length) return;

            let keyword = card.getAttribute("data-match");
            let matchedIndex = findSongIndex(keyword);

            if (matchedIndex !== -1) {
                currentIndex = matchedIndex;
                playMusic(songs[currentIndex]);
            } else {
                currentIndex = (currentIndex + 1) % songs.length;
                playMusic(songs[currentIndex]);
            }
        });
    });

    document.querySelector("#hamburgerBtn").addEventListener("click", () => {
        document.querySelector(".left").classList.add("open");
    });

    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").classList.remove("open");
    });
}

main();
