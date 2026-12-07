const fs = require("node:fs")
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
        fs.writeFileSync(song+ ".mp3", "", function(err){
        if(err){
            console.log("Gagal")
        } else{
            console.log("Berhasil membuat file")
        }
    })  
    })
}))
