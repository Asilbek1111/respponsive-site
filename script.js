let mevalar = ["nok", "shaptoli", "behi", 12, false, null, undefined]



// mevalar.push("mango")
// mevalar.pop()

// mevalar.unshift("olma")
// mevalar.shift()



// console.log(mevalar.includes());

// Mashq1
//1. 3 ta prompt oching va mashina nomlarini so'rang
//2. data ni array soling
//3. yana bitta propmt yarating va sizga qanaqa mashina kerak
//4. agar sizning avtosalonigizda o'sha kiritilgan mashina bo'lsa
// bu mashina salonda bor 
// aks holda bu mashina bizning salonda yo'q

let car1 = prompt("1-mashina")
let car2 = prompt("2-mashina")
let car3 = prompt("3-mashina")

let salon = []

salon.push(car1,car2,car3)
let kerakliMashina = prompt("sizga qanaqa mashina kerak?")

if(salon.includes(kerakliMashina)){
    alert(`Siz qidirayotgan ${kerakliMashina} bizning salonda bor`)
}else{
    alert(`Siz qidirayotgan ${kerakliMashina} bizning salonda yo'qqq`)
}

