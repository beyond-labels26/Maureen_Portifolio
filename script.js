const topBtn = document.getElementById("topBtn");
window.onscroll = function() {
    if (window.scrollY > 300)
    {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
    };
    topBtn.onclick = function() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    setTimeout(function(){
    document.getElementById("welcomeMessage").style.display = "none";
    }, 4000);

    document.getElementById("dreamBtn").onclick = function(){
    document.getElementById("dreamMessage").textContent ="I’m excited to keep learning and growing in IT! 🚀";};