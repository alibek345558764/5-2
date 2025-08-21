let a = String(prompt('String typedagi ma`lumot kiriting'))

let b = Number(prompt("number typedagi mal`umot kiriting"));

let c = Boolean(prompt("boolen typedagi mal`umot kiriting"));

confirm("malumotlarni togri kiritganingizga ishonchingiz komilmi? ");
alert(`
    1:siz kiritgan malumot ${a} ${typeof a} typrdagi malumot
    2:${b} ${typeof b} typrdagi malumot 
    3:${c} ${typeof c} typrdagi malumot`
    );