var btn = document.querySelector("button")
var box = document.querySelector("#box1")

btn.addEventListener('click', function () {
    var R = Math.floor(Math.random() * 256)
    var G = Math.floor(Math.random() * 256)
    var B = Math.floor(Math.random() * 256)

    box.style.backgroundColor=`rgb(${R},${G},${B})`
})