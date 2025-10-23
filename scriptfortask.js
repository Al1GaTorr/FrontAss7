$(function() {
  $(".thumb").hide().fadeIn(800);

  $(".thumb").click(function() {
    const src = $(this).attr("src");
    $("#largeImage").attr("src", src.replace("100x80", "300x240"));
    $("#preview").fadeIn(500);
  });

  $("#largeImage").click(function() {
    $("#preview").fadeOut(500);
  });
});
$(function() {
  $(".section").click(function() {
    $(this).next(".content").slideToggle(400);
    $(".content").not($(this).next()).slideUp(400);
  });
});
$(function() {
  $("#startBounce").click(function bounce() {
    $("#ball").animate({ left: "400px" }, 800)
              .animate({ left: "0px" }, 800, bounce); // recursive for loop
  });
});
