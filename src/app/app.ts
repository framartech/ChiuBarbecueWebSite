import { AfterViewInit, Component, ElementRef, OnDestroy, inject } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

interface Panino { n: number; nome: string; smorfia: string; foto: string; ingredienti: string; dv?: boolean; }
interface Piatto { titolo: string; testo: string; foto: string; alt: string; }
interface Reel { src: string; alt: string; }

const CELL = '351 001 4955';
const CELL_HREF = 'tel:+393510014955';
const FISSO = '081 21 53 765';
const FISSO_HREF = 'tel:+390812153765';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Chi%C3%B9+Barbecue+Braceria+Napoletana+Via+Pomigliano+172+Sant%27Anastasia';
const IG = 'https://www.instagram.com/chiubarbecuebracerianapoletana/';

@Component({
  selector: 'app-root',
  template: `
<div class="avviso">Anteprima di proposta, non è il sito ufficiale di Chiù Barbecue. I dati segnati <em>da verificare</em> vanno confermati.</div>

<header class="nav">
  <a class="marchio" href="#top" aria-label="Chiù Barbecue, torna su">
    <img src="logo.png" alt="" width="46" height="46">
    <span><b>Chiù</b> Barbecue</span>
  </a>
  <nav aria-label="Sezioni">
    <a href="#panini">Panini</a>
    <a href="#tower">Smash Tower</a>
    <a href="#brace">Brace</a>
    <a href="#eventi">Eventi</a>
    <a href="#natale">Natale</a>
    <a href="#dove">Dove siamo</a>
  </nav>
  <a class="btn piccolo magnete" [href]="cellHref">Prenota</a>
</header>

<main id="top">
  <!-- HERO -->
  <section class="hero">
    <div class="braci" aria-hidden="true">
      @for (b of braci; track $index) { <i [style.left.%]="b.x" [style.width.px]="b.s" [style.height.px]="b.s" [style.animation-delay.s]="b.d" [style.animation-duration.s]="b.t" [style.--dx]="b.dx + 'px'"></i> }
    </div>
    <div class="hero-testo">
      <p class="occhiello"><span class="linea"></span> Braceria napoletana · Sant'Anastasia</p>
      <h1 class="titolo">
        <span class="riga"><span class="w">Chiù</span> <span class="w oro">brace.</span></span>
        <span class="riga"><span class="w">Chiù</span> <span class="w rosso">gusto.</span></span>
        <span class="riga piccola"><span class="w">Chiù Napoli.</span></span>
      </h1>
      <p class="sotto">Carne alla brace, panini con i numeri della smorfia, la sfida della Smash Tower e un giardino per le serate d'estate. In Via Pomigliano 172.</p>
      <div class="azioni">
        <a class="btn magnete" [href]="cellHref">Prenota un tavolo · {{ cell }}</a>
        <a class="btn vuoto magnete" href="#panini">Scopri il menù</a>
      </div>
      <ul class="numeri">
        <li><b><span class="conta" data-to="26">26</span><small> mila</small></b><span>amici su Instagram</span></li>
        <li><b class="conta" data-to="1195">1195</b><span>post di brace e risate</span></li>
        <li><b class="conta" data-to="603">603</b><span>recensioni su Google</span></li>
      </ul>
    </div>
    <div class="hero-foto">
      <div class="calore" aria-hidden="true"></div>
      <svg class="fumo" viewBox="0 0 200 160" aria-hidden="true">
        <path d="M60 160 C40 120 80 100 60 60 S70 10 60 0"/>
        <path d="M100 160 C80 120 120 100 100 60 S110 10 100 0"/>
        <path d="M140 160 C120 120 160 100 140 60 S150 10 140 0"/>
      </svg>
      <div class="cornice grande"><img src="costine.jpg" alt="Costine di maiale glassate alla brace con patate al forno" width="409" height="552"></div>
      <div class="timbro" aria-hidden="true">
        <svg viewBox="0 0 160 160"><defs><path id="giro" d="M80 80 m-64 0 a64 64 0 1 1 128 0 a64 64 0 1 1 -128 0"/></defs>
          <text><textPath href="#giro">BRACERIA NAPOLETANA · VIA POMIGLIANO 172 · </textPath></text></svg>
        <img src="logo.png" alt="">
      </div>
      <figure class="polaroid"><img src="smash-burger.jpg" alt="Smash burger con cheddar e bacon su un tagliere" width="409" height="232"><figcaption>smash, appena uscito</figcaption></figure>
    </div>
  </section>

  <div class="nastro" aria-hidden="true">
    <div class="scorre">
      @for (r of [0, 1]; track r) {
        @for (p of parole; track p) { <span>{{ p }}</span><svg class="fiamma" viewBox="0 0 24 32"><use href="#fiamma"/></svg> }
      }
    </div>
  </div>

  <!-- PANINI SMORFIA -->
  <section class="panini" id="panini">
    <div class="intesta rivela">
      <p class="script">il nuovo menù</p>
      <h2>I panini si giocano <em>a tombola.</em></h2>
      <p>Ogni panino ha il suo numero della smorfia napoletana. Attenzione: <b>il numero non è il prezzo</b>, è il destino. Prezzi <span class="dv">da verificare</span>.</p>
    </div>
    <div class="griglia-panini">
      @for (p of panini; track p.n; let i = $index) {
        <article class="panino rivela" [style.--i]="i">
          <div class="gettone" aria-hidden="true"><span class="num" [attr.data-to]="p.n">{{ p.n }}</span></div>
          <div class="panino-foto"><img [src]="p.foto" [alt]="'Illustrazione del panino ' + p.nome" loading="lazy"></div>
          <h3><span class="n">{{ p.n }}</span> {{ p.nome }}</h3>
          <p class="smorfia">nella smorfia: {{ p.smorfia }}</p>
          <p class="ingr">{{ p.ingredienti }} @if (p.dv) { <span class="dv">da verificare</span> }</p>
        </article>
      }
    </div>
    <div class="menu-digitale rivela">
      <img src="reel-smorfia.jpg" alt="Il libro della smorfia napoletana sul tavolo con una tazzina di caffè" loading="lazy">
      <div>
        <h3>«Abbiamo estratto il nuovo menù.»</h3>
        <p>Il menù completo è digitale, su touchprint.cloud: si apre dal link nella bio di Instagram o dal QR al tavolo. Link diretto <span class="dv chiaro">da verificare</span>.</p>
        <a class="btn oro magnete" [href]="ig" target="_blank" rel="noopener">Apri il menù dal profilo</a>
      </div>
    </div>
  </section>

  <!-- SMASH TOWER -->
  <section class="tower" id="tower">
    <div class="tower-scena">
      <div class="tower-testo">
        <p class="script">la sfida</p>
        <h2 class="anton">Anatomia<br>della <span class="giallo">Tower</span></h2>
        <p>Strati di smash burger, cheddar che cola, bacon croccante e una montagna di patatine. Chi la finisce diventa <b>O' Re ra Tower</b>, con tanto di corona.</p>
        <ul class="regole">
          <li><b>1</b> Prenota la sfida al tavolo</li>
          <li><b>2</b> Tempo limite <span class="dv chiaro">da verificare</span></li>
          <li><b>3</b> Premio per chi vince <span class="dv chiaro">da verificare</span></li>
        </ul>
        <a class="btn oro magnete" [href]="cellHref">Accetto la sfida</a>
      </div>
      <div class="pila" aria-hidden="true">
        <div class="strato pane-su"><i></i><i></i><i></i><i></i><i></i></div>
        <div class="strato salsa"></div>
        <div class="strato formaggio"></div>
        <div class="strato carne"></div>
        <div class="strato bacon"></div>
        <div class="strato formaggio"></div>
        <div class="strato carne"></div>
        <div class="strato insalata"></div>
        <div class="strato formaggio"></div>
        <div class="strato carne"></div>
        <div class="strato pane-giu"></div>
        <div class="patatine">@for (f of patatine; track $index) { <i [style.left.%]="f.x" [style.height.px]="f.h" [style.rotate.deg]="f.r"></i> }</div>
        <div class="corona"><svg viewBox="0 0 64 40"><path d="M4 36 L8 8 L22 22 L32 2 L42 22 L56 8 L60 36 Z"/></svg></div>
      </div>
    </div>
    <div class="tower-foto">
      <figure class="rivela"><img src="reel-sfida-smash.jpg" alt="Due sfidanti davanti alla Smash Tower in giardino" loading="lazy"></figure>
      <figure class="rivela" style="--i:1"><img src="reel-re-tower.jpg" alt="Il vincitore della sfida con la corona, festeggiato in sala" loading="lazy"></figure>
      <figure class="rivela" style="--i:2"><img src="reel-anatomia.jpg" alt="La Smash Tower vista di lato con le patatine" loading="lazy"></figure>
    </div>
  </section>

  <!-- BRACE -->
  <section class="brace" id="brace">
    <div class="citazione">
      <p class="frase">
        @for (w of frase; track $index) { <span class="fw" [class.oro]="w.oro">{{ w.t }} </span> }
      </p>
      <p class="firma">parola dello chef</p>
    </div>
    <div class="intesta rivela">
      <p class="script">dalla brace alla tavola</p>
      <h2>Bistecche, costine, primi <em>e antipasti da condividere.</em></h2>
    </div>
    <div class="mosaico">
      @for (p of piatti; track p.titolo; let i = $index) {
        <article class="piatto rivela" [style.--i]="i % 3">
          <img [src]="p.foto" [alt]="p.alt" loading="lazy">
          <div class="piatto-testo"><h3>{{ p.titolo }}</h3><p>{{ p.testo }}</p></div>
        </article>
      }
    </div>
  </section>

  <!-- REEL -->
  <section class="reel" id="reel">
    <div class="reel-intesta rivela">
      <p class="script">dai nostri reel</p>
      <h2>26 mila persone ci guardano cucinare.</h2>
      <p>Copertine prese dal profilo Instagram, da sostituire con foto originali in alta risoluzione.</p>
    </div>
    <div class="binario">
      @for (r of reels; track r.src; let i = $index) {
        <figure class="scatto" [class.storto]="i % 2 === 1"><img [src]="r.src" [alt]="r.alt" loading="lazy"></figure>
      }
    </div>
  </section>

  <!-- GIARDINO -->
  <section class="giardino" id="giardino">
    <div class="giardino-foto">
      <img class="rivela" src="reel-nostro-giardino.jpg" alt="Il giardino di sera con ombrelloni e tavoli pieni" loading="lazy">
      <img class="rivela secondo" style="--i:1" src="reel-giardino.jpg" alt="Il giardino con prato, panchine e ombrelloni bianchi" loading="lazy">
    </div>
    <div class="giardino-testo rivela" style="--i:1">
      <p class="script">il giardino</p>
      <h2>Le sere d'estate si mangia sotto le stelle.</h2>
      <p>Prato, ombrelloni e tavoli all'aperto, per le cene in compagnia e le feste che non vogliono finire. E il sabato e la domenica <b>anche a pranzo</b>: il pranzo della domenica è tornato.</p>
      <p class="nota">Periodo di apertura del giardino <span class="dv">da verificare</span>.</p>
    </div>
  </section>

  <!-- EVENTI -->
  <section class="eventi" id="eventi">
    <div class="eventi-testo rivela">
      <p class="script">festeggia da Chiù</p>
      <h2>Compleanni, feste e cene aziendali.</h2>
      <p>Sala interna, giardino e un menù pensato per i gruppi. Raccontaci la festa che hai in mente e ti diciamo quanto costa, senza sorprese.</p>
      <ul class="eventi-lista">
        <li><svg viewBox="0 0 24 32"><use href="#fiamma"/></svg> Compleanni e anniversari</li>
        <li><svg viewBox="0 0 24 32"><use href="#fiamma"/></svg> Cene aziendali e di fine anno</li>
        <li><svg viewBox="0 0 24 32"><use href="#fiamma"/></svg> Feste private in giardino</li>
        <li><svg viewBox="0 0 24 32"><use href="#fiamma"/></svg> Menù e prezzi per gruppi <span class="dv chiaro">da verificare</span></li>
      </ul>
      <div class="azioni">
        <a class="btn magnete" [href]="cellHref">Chiedi un preventivo</a>
        <a class="btn vuoto chiaro magnete" [href]="fissoHref">Fisso {{ fisso }}</a>
      </div>
    </div>
    <div class="eventi-foto">
      <img class="rivela" src="reel-eventi.jpg" alt="La sala con vista sul giardino, pronta per una festa" loading="lazy">
      <img class="rivela" style="--i:1" src="reel-cena-aziendale.jpg" alt="Brindisi a una cena aziendale" loading="lazy">
      <img class="rivela" style="--i:2" src="reel-festa.jpg" alt="Copertina: non organizzare una festa da Chiù se..." loading="lazy">
    </div>
  </section>

  <!-- NATALE -->
  <section class="natale" id="natale">
    <div class="neve" aria-hidden="true">
      @for (f of fiocchi; track $index) { <i [style.left.%]="f.x" [style.animation-delay.s]="f.d" [style.animation-duration.s]="f.t"></i> }
    </div>
    <div class="natale-foto">
      <div class="cornice rivela"><img src="natale-tavoli.jpg" alt="Tavoli apparecchiati con stelle di Natale rosse" loading="lazy"></div>
      <img class="mini rivela" style="--i:1" src="reel-panariello.jpg" alt="O' panariello di Chiù, cestino di vimini con fiocco fucsia" loading="lazy">
    </div>
    <div class="natale-testo rivela" style="--i:1">
      <p class="script">Natale 2026</p>
      <h2>Chiù Barbecue, <em>versione natalizia.</em></h2>
      <p>La sala si veste di rosso per le feste: cene di Natale, serate con gli amici e <b>O' panariello di Chiù</b>. Menù natalizio, prezzi e date <span class="dv chiaro">da verificare</span>.</p>
      <a class="btn oro magnete" [href]="cellHref">Prenota il tuo tavolo per le feste</a>
    </div>
  </section>

  <!-- DOVE -->
  <section class="dove" id="dove">
    <div class="dove-testo rivela">
      <p class="script">vieni a trovarci</p>
      <h2>Via Pomigliano 172,<br>Sant'Anastasia (NA)</h2>
      <dl>
        <div><dt>Martedì · Domenica</dt><dd>19:30 – 00:00</dd></div>
        <div><dt>Sabato e domenica</dt><dd>anche a pranzo <span class="dv">orari da verificare</span></dd></div>
        <div><dt>Lunedì</dt><dd>chiuso <span class="dv">da verificare</span></dd></div>
        <div><dt>Cellulare</dt><dd><a [href]="cellHref">{{ cell }}</a></dd></div>
        <div><dt>Fisso</dt><dd><a [href]="fissoHref">{{ fisso }}</a></dd></div>
        <div><dt>Instagram</dt><dd><a [href]="ig" target="_blank" rel="noopener">&#64;chiubarbecuebracerianapoletana</a></dd></div>
      </dl>
      <div class="azioni">
        <a class="btn magnete" [href]="maps" target="_blank" rel="noopener">Apri in Google Maps</a>
        <a class="btn vuoto magnete" [href]="cellHref">Chiama</a>
      </div>
    </div>
    <div class="dove-foto rivela" style="--i:1">
      <img src="reel-monkey.jpg" alt="Insegna Chiù Barbecue, Via Pomigliano 172, 80048 Sant'Anastasia" loading="lazy">
      <img class="secondo" src="reel-pranzo-domenica.jpg" alt="Tavolata della domenica a pranzo" loading="lazy">
    </div>
  </section>
</main>

<footer class="piede">
  <img src="logo.png" alt="Chiù Barbecue" width="84" height="84">
  <p>Chiù Barbecue · Braceria napoletana · Sant'Anastasia</p>
  <p class="credito">Anteprima realizzata da <b>Framartech Cloud Solutions</b> (&#64;framartech). Foto e marchio appartengono a Chiù Barbecue.</p>
</footer>

<a class="flottante magnete" [href]="cellHref" aria-label="Chiama per prenotare">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/></svg>
</a>

<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="fiamma" viewBox="0 0 24 32">
    <path d="M12 1C14 8 21 11 21 20a9 9 0 0 1-18 0c0-5 3-7 4-11 1 3 2 4 3 5 1-4 2-8 2-13Z" fill="currentColor"/>
  </symbol>
</svg>
`,
})
export class App implements AfterViewInit, OnDestroy {
  private host = inject(ElementRef);
  private ctx?: gsap.Context;
  private mm?: gsap.MatchMedia;

  readonly cell = CELL;
  readonly cellHref = CELL_HREF;
  readonly fisso = FISSO;
  readonly fissoHref = FISSO_HREF;
  readonly maps = MAPS;
  readonly ig = IG;

  readonly braci = Array.from({ length: 38 }, (_, i) => ({
    x: (i * 41) % 100, s: 2 + ((i * 5) % 5), d: -((i * 1.3) % 9), t: 5 + ((i * 3) % 7), dx: ((i * 23) % 80) - 40,
  }));
  readonly fiocchi = Array.from({ length: 30 }, (_, i) => ({ x: (i * 33) % 100, d: -((i * 1.9) % 12), t: 9 + ((i * 7) % 8) }));
  readonly patatine = Array.from({ length: 16 }, (_, i) => ({ x: 4 + i * 6, h: 50 + ((i * 17) % 40), r: ((i * 29) % 50) - 25 }));

  readonly parole = ['Brace', 'Panini della smorfia', 'Smash Tower', 'Bistecca', 'Primi', 'Antipasti', 'Giardino', 'Eventi'];

  readonly frase = [
    { t: 'Ti', oro: false }, { t: 'meriti', oro: false }, { t: 'una', oro: false }, { t: 'bistecca.', oro: true },
  ];

  readonly panini: Panino[] = [
    { n: 4, nome: "O' puorco", smorfia: 'il maiale', foto: 'card-4.jpg',
      ingredienti: 'Pork burger, friarielli, provola affumicata, uovo all\'occhio di bue, funghi, cipolla caramellata, mayo al tartufo.' },
    { n: 22, nome: "O' pazzo", smorfia: 'il pazzo', foto: 'card-22.jpg',
      ingredienti: 'Hamburger, speck, uovo, funghi, cipolla caramellata, mayo al tartufo.' },
    { n: 63, nome: "A' sposa", smorfia: 'la sposa', foto: 'card-63.jpg',
      ingredienti: 'Ingredienti', dv: true },
    { n: 90, nome: "A' paura", smorfia: 'la paura', foto: 'card-90.jpg',
      ingredienti: 'Hamburger audace "Riserva Chiù", straccetti di pollo bbq e miele, parmigiana di melanzane, pesto di basilico fatto in casa.' },
  ];

  readonly piatti: Piatto[] = [
    { titolo: 'La regola del 3', foto: 'crocchetta.jpg', alt: 'Crocchetta impanata con crema verde tenuta su uno stecco',
      testo: 'Il gioco dei 3 antipasti: crocchè, fritti e sfizi da dividere.' },
    { titolo: 'La bistecca', foto: 'bistecca.jpg', alt: 'Bistecca alla brace con la crosta scura e il cuore rosato',
      testo: 'Tagli scelti cotti sulla brace. Tagli, grammature e prezzi da verificare.' },
    { titolo: 'Pasta e patate', foto: 'pasta-patate.jpg', alt: 'Lo chef assaggia la pasta e patate dal cucchiaio',
      testo: 'Livello illegale, parola dello chef.' },
    { titolo: 'I primi', foto: 'spaghetti.jpg', alt: 'Spaghetti al sugo arrotolati sulla forchetta',
      testo: 'Spaghetti al sugo e i primi della tradizione, anche a pranzo nel weekend.' },
    { titolo: 'Antipasti per la tavola', foto: 'flatlay.jpg', alt: 'Tavola vista dall\'alto con antipasti, insalata e posate',
      testo: 'Si ordina al centro e si divide: fritti, insalate e assaggi della casa.' },
    { titolo: 'Pane e ragù', foto: 'bruschetta.jpg', alt: 'Pane casereccio intinto nel ragù con una foglia di basilico',
      testo: 'La scarpetta, quella vera, nella pentola di rame.' },
  ];

  readonly reels: Reel[] = [
    { src: 'reel-sfida-tower.jpg', alt: 'Copertina reel: vincerà la sfida della Tower?' },
    { src: 'reel-bistecca-chef.jpg', alt: 'Copertina reel: ti meriti una bistecca!' },
    { src: 'reel-natalizia.jpg', alt: 'Copertina reel: Chiù Barbecue versione natalizia' },
    { src: 'reel-nuovo-menu.jpg', alt: 'Copertina reel: abbiamo estratto il nuovo menù' },
    { src: 'reel-regola-3.jpg', alt: 'Copertina reel: conosci la regola del 3?' },
    { src: 'reel-tower-time.jpg', alt: 'Copertina reel: Tower time, istruzioni per l\'uso' },
    { src: 'reel-antipasti.jpg', alt: 'Copertina reel: il gioco dei 3 antipasti' },
    { src: 'reel-tavolo.jpg', alt: 'Copertina reel: a quale tavolo ti siedi?' },
    { src: 'reel-smash-prep.jpg', alt: 'Copertina reel: preparazione Smash Tower' },
  ];

  ngAfterViewInit(): void {
    const root = this.host.nativeElement as HTMLElement;
    this.ctx = gsap.context(() => {
      this.mm = gsap.matchMedia();
      this.mm.add(
        { anima: '(prefers-reduced-motion: no-preference)', largo: '(min-width: 900px)' },
        (c) => {
          const { anima, largo } = c.conditions as { anima: boolean; largo: boolean };
          if (!anima) return;

          // Ingresso hero
          const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
          tl.from('.titolo .w', { yPercent: 115, rotate: 4, duration: 1.3, stagger: 0.08 })
            .from('.hero .occhiello, .hero .sotto, .hero .azioni, .numeri li', { y: 24, opacity: 0, duration: 1, stagger: 0.07 }, '-=0.95')
            .from('.cornice.grande', { clipPath: 'inset(100% 0 0 0 round 28px)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
            .from('.cornice.grande img', { scale: 1.4, duration: 2.2 }, 0.3)
            .from('.calore', { opacity: 0, scale: 0.5, duration: 2 }, 0.4)
            .from('.polaroid', { y: 90, rotate: -18, opacity: 0, duration: 1.4, ease: 'back.out(1.4)' }, 0.9)
            .from('.timbro', { scale: 0, rotate: -140, duration: 1.4, ease: 'back.out(1.6)' }, 1.1);

          // Fumo dalla brace
          root.querySelectorAll<SVGPathElement>('.fumo path').forEach((p, i) => {
            const l = p.getTotalLength();
            gsap.set(p, { strokeDasharray: `${l * 0.35} ${l}`, strokeDashoffset: l * 1.35, opacity: 0 });
            gsap.timeline({ repeat: -1, delay: 1.2 + i * 0.7 })
              .to(p, { strokeDashoffset: 0, duration: 3.4, ease: 'sine.inOut' })
              .to(p, { opacity: 0.6, duration: 1.2, ease: 'sine.out' }, 0)
              .to(p, { opacity: 0, duration: 1.6, ease: 'sine.in' }, 1.8);
          });
          gsap.to('.timbro svg', { rotate: 360, duration: 24, repeat: -1, ease: 'none' });
          gsap.to('.calore', { scale: 1.1, opacity: 0.9, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut' });

          // Contatori hero
          root.querySelectorAll<HTMLElement>('.conta').forEach((el) => {
            const to = Number(el.dataset['to']);
            const o = { v: 0 };
            gsap.to(o, { v: to, duration: 2.2, delay: 0.9, ease: 'power3.out', onUpdate: () => (el.textContent = String(Math.round(o.v))) });
          });

          // Parallasse hero
          gsap.to('.polaroid', { yPercent: -45, rotate: 3, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
          gsap.to('.cornice.grande img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

          // Reveal allo scroll
          gsap.utils.toArray<HTMLElement>('.rivela').forEach((el) => {
            gsap.from(el, { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out',
              delay: (Number(getComputedStyle(el).getPropertyValue('--i')) || 0) * 0.12,
              scrollTrigger: { trigger: el, start: 'top 88%' } });
          });

          // Gettoni della tombola: numeri che girano
          root.querySelectorAll<HTMLElement>('.gettone .num').forEach((el, i) => {
            const to = Number(el.dataset['to']);
            const o = { v: 0 };
            gsap.timeline({ scrollTrigger: { trigger: el.closest('.panino')!, start: 'top 85%' } })
              .from(el.parentElement!, { rotate: -360, scale: 0, duration: 1.1, delay: i * 0.12, ease: 'back.out(1.7)' })
              .to(o, { v: 90 + to, duration: 1.2, ease: 'power2.out',
                onUpdate: () => (el.textContent = String((Math.round(o.v) % 90) || 90)) }, '<');
          });

          // Smash Tower che si monta strato per strato
          const strati = gsap.utils.toArray<HTMLElement>('.pila .strato').reverse();
          const tt = gsap.timeline({
            scrollTrigger: largo
              ? { trigger: '.tower-scena', start: 'top top', end: '+=1400', scrub: 0.6, pin: true }
              : { trigger: '.pila', start: 'top 85%', end: 'bottom 40%', scrub: 0.6 },
          });
          tt.from('.patatine i', { y: 120, opacity: 0, stagger: 0.03, duration: 0.4 })
            .from(strati, { y: -420, opacity: 0, rotate: () => gsap.utils.random(-10, 10), stagger: 0.25, duration: 0.5, ease: 'bounce.out' }, 0.2)
            .from('.corona', { y: -200, scale: 0.3, opacity: 0, duration: 0.6, ease: 'back.out(2)' })
            .from('.regole li', { x: -40, opacity: 0, stagger: 0.2, duration: 0.4 }, 0.6);

          // Frase che si accende come brace
          gsap.fromTo('.fw', { opacity: 0.12, y: 18, color: '#3a2e26' }, { opacity: 1, y: 0, color: '#f4ead8', stagger: 0.25, ease: 'none',
            scrollTrigger: { trigger: '.citazione', start: 'top 80%', end: 'center 45%', scrub: true } });
          gsap.fromTo('.fw.oro', { color: '#3a2e26' }, { color: '#c9a36a', ease: 'none',
            scrollTrigger: { trigger: '.citazione', start: 'center 60%', end: 'center 40%', scrub: true } });

          // Galleria reel orizzontale (solo schermi larghi)
          if (largo) {
            const binario = root.querySelector<HTMLElement>('.binario')!;
            const dist = () => binario.scrollWidth - window.innerWidth + 64;
            gsap.to(binario, { x: () => -dist(), ease: 'none',
              scrollTrigger: { trigger: '.reel', start: 'top top', end: () => '+=' + dist(), scrub: 0.8, pin: true, invalidateOnRefresh: true } });
          } else {
            gsap.utils.toArray<HTMLElement>('.scatto').forEach((el) =>
              gsap.from(el, { y: 40, opacity: 0, duration: 1, scrollTrigger: { trigger: el, start: 'top 90%' } }));
          }

          // Pulsanti magnetici (solo puntatore fine)
          const offs: (() => void)[] = [];
          if (matchMedia('(pointer: fine)').matches) {
            root.querySelectorAll<HTMLElement>('.magnete').forEach((b) => {
              const mv = (e: PointerEvent) => {
                const r = b.getBoundingClientRect();
                gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: 0.4 });
              };
              const lv = () => gsap.to(b, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
              b.addEventListener('pointermove', mv);
              b.addEventListener('pointerleave', lv);
              offs.push(() => { b.removeEventListener('pointermove', mv); b.removeEventListener('pointerleave', lv); });
            });
          }
          return () => offs.forEach((f) => f());
        },
      );
    }, root);
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  }

  ngOnDestroy(): void {
    this.mm?.revert();
    this.ctx?.revert();
  }
}
