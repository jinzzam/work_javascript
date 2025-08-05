var box = document.querySelector("#box");

// box.addEventListener("mouseenter", function(){
//     this.style.backgroundColor="hotpink";
    
// })

//es6
// box.addEventListener("mouseenter", ()=>{
//     box.style.backgroundColor="hotpink";

// })
// box.addEventListener("mouseleave", ()=>{
//     box.style.backgroundColor="aqua";

// })

// es6 인수 괄호 생략 버전 이벤트 연결
// box.addEventListener("mouseenter", e=>{
//     box.style.backgroundColor="hotpink";

// })
box.addEventListener("mouseleave", e=>{
    box.style.backgroundColor="aqua";

})
box.addEventListener("mouseenter", e=>{
    e.currentTarget.style.backgroundColor="hotpink";

})
box.addEventListener("mouseleave", e=>{
    e.currentTarget.style.backgroundColor="aqua";

})