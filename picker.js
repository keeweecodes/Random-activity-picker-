

activityStore = {
    sad:["warm shower", "journal"],
    jealous:["journal", ""],
    fear:["vishnu sahasranamam", "go over your schedule and see how it ends up in a couple weeks"],
    mentallymeh:["", "read for 30 minutes straight"],
    physicallymeh:["10 squats and shower", "2 30 second planks", "headbath or face wash + hot water"],
    lonely:["do something for mom", "do something for dad", "take a walk with aditi", "do something for karthik", "meditate","make a drawing of god while listening to a devotional song"],
    tired:["take a fat nap without an alarm", "shower and make a nice drink", ""], 
    bored:[""]
}
const mood = document.getElementById("moodInput")
const output = document.getElementById("activity")
const button = document.getElementById("button")


button.addEventListener("click", ()=>{
    output.textContent = "yooo"
})