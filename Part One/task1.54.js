const favouriteBand = {
    name: "Modest Mouse",
    songs: ["Float On", "Dramamine", "3rd Planet"],
    displayDetails: function () {
        console.log(this)
        console.log(this.name)
        console.log(this.songs[1])
    }
}

favouriteBand.displayDetails()