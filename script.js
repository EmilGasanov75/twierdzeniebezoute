let nw = []
let nm = []
let kp = []
let kp_wizualne = []
let ts = []
let st = 1
const dodaj = document.querySelector(".dodaj")
const usun = document.querySelector(".usun")
const licz = document.querySelector(".licz")
dodaj.addEventListener('click', function dodajStopien() {

    let nowysegment = document.createElement("div")
    nowysegment.setAttribute("class", `segment${st}`)
    let nowyinp = document.createElement("input")
    nowyinp.setAttribute("id", `${st}`)
    nowyinp.setAttribute("type", "number")
    let nowylabel = document.createElement("label")
    nowylabel.setAttribute("for", `${st}`)
    nowysegment.appendChild(nowylabel)
    if(st==0) {
        let labeltext = document.createTextNode(' ')
        nowylabel.appendChild(labeltext)
    }
    else if(st==1) {
        let labeltext = document.createTextNode('x')
        nowylabel.appendChild(labeltext)
    }
    else {
        let labeltext = document.createTextNode(`x^${st}`)
        nowylabel.appendChild(labeltext)
    }
    // wklejanie do strony 
    document.body.appendChild(nowysegment)
    nowysegment.appendChild(nowyinp)
    nowysegment.insertBefore(nowyinp, nowylabel)
    document.querySelector(".wyrazenie").insertBefore(nowysegment, document.querySelector(`.segment${st-1}`));
    st++
})

usun.addEventListener('click', function usunStopien() {
    if(st>=1) {
        document.querySelector(`.segment${st-1}`).remove()
        st--
    }    
})  

licz.addEventListener('click', function licz() {

    kp_wizualne = []
    kp = []
    nw = []
    nm = []
    if(st>=1) {
        let wyrazwolny = document.getElementById("0").value
        let stopmax = document.getElementById(`${st-1}`).value
        if(wyrazwolny<0) {
            wyrazwolny = -wyrazwolny
        }
        if(stopmax<0) {
            stopmax = -stopmax
        }
        for(i=0; i <= wyrazwolny; i++) {
            if(wyrazwolny%i==0 || wyrazwolny%i==-0) {
                nw.push(i)
            }
        }
        for(k=0; k <= stopmax; k++) {
            if(stopmax%k==0 || wyrazwolny%i==-0) {
                nm.push(k)
            }
        }
        for(j=0; j < nw.length; j++) {
            for(l=0; l < nm.length; l++) {
                let wynik = nw[j]/nm[l]
                kp.push(wynik)
                kp.push(-wynik)
                let wynik_wizualny = `${nw[j]}/${nm[l]}`
                kp_wizualne.push(wynik_wizualny)
                kp_wizualne.push(`-${wynik_wizualny}`)
                if (wynik_wizualny.endsWith("/1")) {
                    wynik_wizualny = `${nw[j]}`;
                }
            }   
        }
        kp = kp.filter((item, index) => kp.indexOf(item) === index);
        const wynikDiv = document.createElement("h2");
        wynikDiv.className = "kp";
        wynikDiv.textContent = "Koło podejrzanych: " + kp_wizualne.join(", ");
        document.body.appendChild(wynikDiv);
        for(st_i=0; st_i <= kp.length; st_i++) {
            let x = kp[st_i];
            if (x === undefined) continue;
            let sum = 0;
            for (let deg = 0; deg < st; deg++) {
                let coeff = Number(document.getElementById(`${deg}`).value) || 0;
                sum += coeff * Math.pow(x, deg);
            }
            if (Math.abs(sum) < 1e-8) { // found a root
                const rootDiv = document.createElement("h3");
                rootDiv.className = "root";
                rootDiv.textContent = `Pierwiastek: ${x}`;
                document.body.appendChild(rootDiv);
                break;
            }
            if (st_i === kp.length-1) {
                const noRootDiv = document.createElement("h3");
                noRootDiv.className = "no-root";
                noRootDiv.textContent = "Brak pierwiastków wymiernych.";
                document.body.appendChild(noRootDiv);
            }
        }    

    }

})  