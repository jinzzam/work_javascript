var wrap = document.querySelector("#wrap");
var box = wrap.querySelector("article");

// wrap.addEventListener("click", () => {
//     box.style.backgroundColor = "hotpink";
// })

// wrap.addEventListener("click", ()=>{
//     wrap.classList.add("on");
// })

wrap.addEventListener("click", () => {
    var isOn = wrap.classList.contains("on");
    console.log(isOn);

    if(isOn){
        wrap.classList.remove("on");
    }else{
        wrap.classList.add("on");
    }
})

wrap.addEventListener("click", () => {
    wrap.classList.toggle("on");
})