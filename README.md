## Seminar 4 - SSG versioon

See versioon kasutab React Router Framework Mode'i ja staatilist genereerimist.

Buildi ajal küsitakse sündmused API-st ning olemasolevate sündmuste detaillehed prerenderdatakse staatilisteks HTML-failideks.

### Käivitamine arenduses

Loo projekti juurkausta `.env` fail:

```env
VITE_API_URL=https://events-api.events-portal.workers.dev

paigalda sõltuvused

käivita arendusserver 




## Algseis ja esimene katse

Varem kasutasin sündmusteportaalis tavalist CSS-i ning rakenduse stiilid paiknesid failis `src/index.css`.

Valisin katsetamiseks Tailwind CSS 4.

Lõin eraldi haru `styling-experiment`, et olemasolev töötav sündmusteportaal jääks katsetamise ajal puutumata.

Esimeses katses otsustasin Tailwindi Preflighti mitte kasutada, sest see võib muuta olemasolevate HTML-elementide vaikimisi kujundust. Soovin stiilida komponente järk-järgult, säilitades samal ajal olemasoleva haldusvaate ja teemavahetuse toimimise.

### Katse 2 - PageHeaderi stiilimine

Esimese komponendina valisin `PageHeader`-i. Lisasin olemasolevale komponendile Tailwindi utility-klassid, millega määrasin teksti suuruse, vahekaugused, ümarad nurgad ja navigatsiooni paigutuse.

Katsetasin ka Tailwindi responsiivset `sm:` prefiksit, mis võimaldab määrata erinevad stiilid sõltuvalt ekraani laiusest.



### Katse 3 - Tailwindi sidumine olemasoleva teemavahetusega

Minu rakenduses kasutatakse heleda ja tumeda teema määramiseks klasse `theme-light` ja `theme-dark`. Tailwind lähtub vaikimisi operatsioonisüsteemi värviteema eelistusest, mistõttu sidusin Tailwindi `dark:` variandi olemasoleva `theme-dark` klassiga direktiivi `@custom-variant` abil.

Selle lahendusega ei pidanud ma Reacti teemavahetuse loogikat ümber kirjutama.

Eemaldasin PageHeader komponendist varasemad `page-header` ja `site-nav` klassid ning asendasin nende ülesanded Tailwindi utility-klassidega. Vanad CSS-reeglid jätsin esialgu alles, et vältida teiste komponentide tahtmatut mõjutamist.