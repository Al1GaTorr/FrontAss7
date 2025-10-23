$(document).ready(function(){
    console.log("JQuery is ready");
});
$(document).ready(function(){
$('#title').text("Changing text by ID");
$('#title').css("color","blue");

$('.paragraph').text("Changed by class")
$(".paragraph").css({
        "font-size": "18px",
        "color": "green"
    });

//$('div').text("Changed by tag")
//$('div').css({"font-family": "Arial",
//   "color": "red",
//    "font-style": "italic"
//})
});
$(document).ready(function(){
$('#show').click(function(){
    $('#text').show();
})
$('#hide').click(function(){
    $('#text').hide();
})
$('#toggle').click(function(){
    $('#text').toggle();
})
})
$(function(){
    $('#fadeInBtn').on("click", function(){
        $('#imagecar').fadeIn(800);
    });
    $('#fadeOutBtn').on("click", function(){
        $('#imagecar').fadeOut(800);
    });
    $('#fadeToggleBtn').on("click", function(){
        $('#imagecar').fadeToggle(800);
    });
});
$(function() {
    $("#slideDownBtn").click(function() {
        $("#panel").slideDown(600);
    });

    $("#slideUpBtn").click(function() {
        $("#panel").slideUp(600);
    });

    $("#slideToggleBtn").click(function() {
        $("#panel").slideToggle(600);
    });
});
$(function() {
    $("#addBtn").click(function() {
        $("#myList").append("<li>New Item (end)</li>");
    });

    $("#prependBtn").click(function() {
        $("#myList").prepend("<li>New Item (start)</li>");
    });

    $("#removeBtn").click(function() {
        $("#myList li:last").remove();
    });
});
$(function() {
    $("#changeImg").click(function() {
        $("#myImg").attr("src", "images.jpeg");
    });

    $("#changeLink").click(function() {
        $("#myLink").attr("href", "https://openai.com").text("Visit OpenAI");
    });
});
$(function() {
    $("#nameInput").on("input", function() {
        $("#nameOutput").text($(this).val());
    });

    $("#emailInput").on("input", function() {
        $("#emailOutput").text($(this).val());
    });
});
$(function() {
    $("#animateBtn").click(function() {
        $("#box").animate({
            left: "200px",
            width: "150px",
            height: "150px"
        }, 1000);
    });
});
$(function() {
    $("#animate2Btn").click(function() {
        $("#box")
            .animate({ left: "+=200" }, 600)
            .animate({ top: "+=200" }, 600)
            .animate({ width: "50px", height: "50px" }, 600)
            .animate({ left: "0", top: "0", width: "100px", height: "100px" }, 600);
    });
});

$(function() {
    $("#animate3Btn").click(function() {
        $("#box").animate({
            left: "250px",
            top: "100px",
            width: "200px",
            height: "200px",
            opacity: 0.3
        }, 1200).animate({
            left: "0px",
            top: "0px",
            width: "100px",
            height: "100px",
            opacity: 1
        }, 1200);
    });
});