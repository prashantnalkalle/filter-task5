const cl = console.log;
const watch = document.getElementById("watch")


function oncolorchange(e){
    let selectwatch = e.target.value

    const all = [...document.querySelectorAll('.all')]

    all.forEach(ele => ele.classList.add('d-none'))

    const watchselect =[...document.querySelectorAll('.' + selectwatch)]

    watchselect.forEach(ele => ele.classList.remove('d-none'))

    
}









watch.addEventListener('change',oncolorchange)




