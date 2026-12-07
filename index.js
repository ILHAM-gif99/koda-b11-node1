const fs = require("node:fs")

// fs.writeFile([
//     "Hindia-Rumah ke Rumah.mp3",
//     "Hindia-Evaluasi.mp3",
//     "Hindia-Cincin.mp3",
//     "Hindia-Kita Ke Sana.mp3",
//     "Hindia-Everything U Are.mp3",
// ], "halo", function(err){
//     console.log(err)
// })


const files = [
    {
        artist : "Hindia",
        music : [
            "Hindia-Rumah ke Rumah",
            "Hindia-Evaluasi",
            "Hindia-Cincin",
            "Hindia-Kita Ke Sana",
            "Hindia-Everything U Are"
        ]
    },
    {
        artist : "Wali",
        music : [
            "Wali-Yank",
            "Wali-Nenekku Pahlawanku",
            "Wali-Cari Jodoh",
            "Wali-Baik-Baik Sayang",
            "Wali-Aku Bukan Bang Toyib"
        ]
    },
    {
        artist : "Raim Laode",
        music : [
            "Raim Laode - Komang",
            "Raim Laode - Lesung Pipi",
            "Raim Laode - Iqro' ",
            "Raim Laode - Dunia yang nanti",
            "Raim Laode - Bersenja Gurau"
        ]
    }
]
files.forEach((file =>{
    file.music.forEach((song)=>{
        fs.writeFile(song+ ".mp3", "", function(err){
        console.log(err)
    })  
    })

}))
