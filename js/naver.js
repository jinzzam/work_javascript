var link = document.querySelector("a");
var link_href = link.getAttribute("href");
console.log("@# link_href = " + link_href);

// 속성값 변경하기
var new_href = "http://www.nate.com";
link.setAttribute("href", new_href);