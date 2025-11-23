console.log ("Hi");

let btn = document.querySelector ("button") as HTMLButtonElement; 
let inpt = document.querySelector ("input") as HTMLInputElement;

function funx() :void {
let val = Number(inpt.value);
console.log(val);

let num = val % 2;
    if (num === 0) {
        // alert (`Even Number`)
        Swal.fire("SweetAlert2 is working!");
        return
    } else {
        // alert (`Odd Number`)
        Swal.fire("SweetAlert2 is working!");
        return
    }

}

btn.addEventListener("click", funx); 