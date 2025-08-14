function goToStep(stepId) {
    var steps = document.getElementsByClassName("step");
    for (var i = 0; i < steps.length; i++) {
        steps[i].classList.remove("active");
    }
    document.getElementById(stepId).classList.add("active");
}
function celebrate() {
    var overlay = document.getElementById("celebration-overlay");
    var video = document.getElementById("celebration-video");
    overlay.style.display = "flex";
    video.currentTime = 0;
    video.play();
}
