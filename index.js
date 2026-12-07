const fs = require("node:fs");
const files = [
    {
        artist : "Hindia",
        music : [
            "Rumah ke Rumah",
            "Evaluasi",
            "Cincin",
            "Kita Ke Sana",
            "Everything U Are"
        ]
    },
    {
        artist : "Wali",
        music : [
            "Yank",
            "Nenekku Pahlawanku",
            "Cari Jodoh",
            "Baik-Baik Sayang",
            "Aku Bukan Bang Toyib"
        ]
    },
    {
        artist : "Raim Laode",
        music : [
            "Komang",
            "Lesung Pipi",
            "Iqro' ",
            "Dunia yang nanti",
            "Bersenja Gurau"
        ]
    }
];
files.forEach((file =>{
    file.music.forEach((song)=>{
        fs.writeFile(file.artist+"-"+song+ ".mp3", "", function(err) {
        if(err) {
            console.log("Gagal");
        } else{
            console.log("Berhasil membuat file");
        }
    });  
    });
}));
