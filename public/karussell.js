const pildid = [
  {
    src: "/images/mehaanik1.jpg",
    alt: "Kaupo Kapp töökojas"
  },
  {
    src: "/images/mehaanik2.jpg",
    alt: "Nokamütsiga mehaanik auto keret kontrollimas"
  },
  {
    src: "/images/mehaanik3.jpg",
    alt: "Automehaanik veermikku parandamas"
  },
  {
    src: "/images/mehaanik4.jpg",
    alt: "Prillidega mehaanik töökojas seadme kallal"
  }
];

let aktiivneIndeks = 0;
let onVahetamisel = false;

const nupp = document.getElementById("pildiKarussell");
const pilt = document.getElementById("karussellPilt");

nupp.addEventListener("click", () => {
  if (onVahetamisel) return;
  onVahetamisel = true;

  aktiivneIndeks = (aktiivneIndeks + 1) % pildid.length;
  pilt.classList.add("is-fading");

  setTimeout(() => {
    pilt.src = pildid[aktiivneIndeks].src;
    pilt.alt = pildid[aktiivneIndeks].alt;

    const lopetaAnimatsioon = () => {
      pilt.classList.remove("is-fading");
      onVahetamisel = false;
    };

    if (pilt.complete) {
      lopetaAnimatsioon();
    } else {
      pilt.addEventListener("load", lopetaAnimatsioon, { once: true });
      pilt.addEventListener("error", lopetaAnimatsioon, { once: true });
    }
  }, 180);
});
