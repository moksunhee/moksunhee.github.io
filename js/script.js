$(document).ready(function(){
//이미지슬라이드
setInterval(function(){
    $(".slide_list").delay(1000);
    $(".slide_list").animate({marginTop:-300});
    $(".slide_list").delay(2000);
    $(".slide_list").animate({marginTop:-600});
    $(".slide_list").delay(2000);
    $(".slide_list").animate({marginTop:0});
    $(".slide_list").delay(2000);
});


//2차 메뉴
// $(".menu > ul > li ").mouseover(function(){
// $(this).find(".submenu").stop().slideDown(200);
// }).mouseout(function(){
// $(this).find(".submenu").stop().slideUp(200);
// });



//2차 메뉴
$(".menu>ul>li").mouseover(function(){
$(this).find(".submenu").stop().slideDown(200);
}).mouseout(function(){
$(this).find(".submenu").stop().slideUp(200);
});


});