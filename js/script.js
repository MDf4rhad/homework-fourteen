$("#darkBtn").click(function(){
    $("body").css("background-color", "#000")
    $("#bangladesh").css("color", "white")
});
$("#lightBtn").click(function(){
    $("body").css("background-color", "deeppink")
});
$("#hideBtn").click(function(){
    $(".box").hide(2000);
});
$("#showBtn").click(function(){
    $(".box").show(2000)
});
$("#showToggleBtn").click(function(){
    $(".box").toggle(2000)
});
$("#fadeInBtn").click(function(){
    $(".box").fadeIn(2000)
});
$("#fadeOutBtn").click(function(){
    $(".box").fadeOut(2000)
});
$("#fadeToggleBtn").click(function(){
    $(".box").fadeToggle(2000)
});
$("#slideUpBtn").click(function(){
    $(".box").slideUp(2000)
});
$("#slideDownBtn").click(function(){
    $(".box").slideDown(2000)
});
$("#slideToggleBtn").click(function(){
    $(".box").slideToggle(2000)
});
