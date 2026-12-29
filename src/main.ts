import { Component, ElementRef, afterNextRender, viewChild, provideZonelessChangeDetection, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  template: `
<main>
  <h1>Laboratório de teletransporte e tempo</h1>
  <p>Simulação educativa: nada real é transportado.</p>

  <h2>Buraco de minhoca em 3D</h2>
  <canvas #tela width="600" height="600" aria-label="Animação artística de um túnel" style="width:100%"></canvas>
  <p>Desenho artístico. Nunca foi observado um buraco de minhoca.</p>

  <h2>Cápsula do tempo</h2>
  <p>Meu jogo, guardado em 28/12/2026: <strong>{{ jogo.join(' - ') }}</strong></p>
  <ul><li>Sena: 1 em 50.063.860</li><li>Quina: 1 em 154.518</li><li>Quadra: 1 em 2.332</li></ul>
  @if (aberta) {
    <label>Digite as 6 dezenas do resultado oficial
      <input (input)="conferir($any($event.target).value)">
    </label>
    <p aria-live="polite">{{ acertos() }}</p>
  } @else {
    <p>A cápsula abre em 02/01/2027. Ela confere o resultado, não faz previsão.</p>
  }

  <h2>Meu jogo no passado</h2>
  <p>Contado em 3.099 concursos, até 15/12/2026: nenhuma sena, nenhuma quina, 3 quadras e 27 ternos.</p>
  <ul><li>04/08/2010: 8, 11, 48, 53</li><li>31/12/2016: 5, 11, 24, 53</li><li>16/12/2020: 8, 11, 48, 53</li></ul>
  <p>O passado não indica o próximo sorteio.</p>

  <h2>Teletransporte quântico</h2>
  <label>Chance de o estado de Alice ser medido como 0: {{ p() }}%
    <input type="range" min="0" max="100" [value]="p()" (input)="mudar(+$any($event.target).value)">
  </label>
  <button (click)="teletransportar()">Teletransportar o estado</button>
  @if (bits(); as b) {
    <ol aria-live="polite">
      <li>Alice e Bob compartilham um par de partículas emaranhadas.</li>
      <li>Alice mede as dela e obtém os bits <strong>{{ b }}</strong>. O estado original é destruído.</li>
      <li>Ela envia os 2 bits por um canal comum, nunca mais rápido que a luz.</li>
      <li>Bob aplica a correção <strong>{{ correcao() }}</strong>.</li>
      <li>A partícula de Bob agora tem {{ p() }}% de chance de ser medida como 0.</li>
    </ol>
  }

  <h2>Viagem ao futuro</h2>
  <label>Velocidade da nave: {{ v() }}% da velocidade da luz
    <input type="range" min="0" max="99.9" step="0.1" [value]="v()" (input)="v.set(+$any($event.target).value)">
  </label>
  <p>1 ano na nave equivale a <strong>{{ anos().toFixed(2) }}</strong> anos na Terra.</p>

  <h2>Ciência e imaginação</h2>
  <h3>Já demonstrado</h3>
  <ul><li>Teletransporte do estado de partículas.</li><li>O tempo passa mais devagar em alta velocidade.</li></ul>
  <h3>Ainda é só teoria</h3>
  <ul><li>Buracos de minhoca: nunca observados.</li></ul>
  <h3>Minha imaginação</h3>
  <ul><li>Teletransportar objetos.</li><li>Trazer números do futuro.</li></ul>
</main>`,
  styles: `
main{max-width:34rem;margin:auto;padding:1.5rem}
input{display:block;width:100%;margin:.5rem 0 1rem}
button{font:inherit;width:100%;padding:.8rem;border:0;border-radius:.4rem;background:#f2c230;color:#12251d;cursor:pointer}`,
})
class App {
  tela = viewChild.required<ElementRef<HTMLCanvasElement>>('tela');
  p = signal(70);
  jogo = [5, 8, 11, 24, 48, 53];
  aberta = Date.now() >= Date.parse('2027-01-02T00:00:00-03:00');
  acertos = signal('');

  conferir(texto: string) {
    const n = [...new Set((texto.match(/\d+/g) ?? []).map(Number).filter(x => x >= 1 && x <= 60))];
    this.acertos.set(n.length === 6 ? `Você acertou ${n.filter(x => this.jogo.includes(x)).length} de 6.` : '');
  }

  constructor() {
    afterNextRender(() => {
      const c = this.tela().nativeElement.getContext('2d')!;
      const parado = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const desenhar = (t: number) => {
        c.fillStyle = '#05140f';
        c.fillRect(0, 0, 600, 600);
        for (let i = 40; i > 0; i--) {
          const z = i - ((t / 400) % 1);
          const raio = 900 / (z + 2);
          const x = 300 + Math.sin(t / 1500 + z / 6) * z * 3;
          const y = 300 + Math.cos(t / 1900 + z / 7) * z * 3;
          c.strokeStyle = `hsl(${(z * 9 + t / 30) % 360} 80% 60% / ${1 - z / 42})`;
          c.lineWidth = 2;
          c.beginPath();
          for (let k = 0; k <= 16; k++) {
            const a = (k / 16) * 2 * Math.PI + z / 8 + t / 3000;
            c.lineTo(x + raio * Math.cos(a), y + raio * Math.sin(a));
          }
          c.stroke();
        }
        if (!parado) requestAnimationFrame(desenhar);
      };
      requestAnimationFrame(desenhar);
    });
  }
  v = signal(99);
  bits = signal('');
  anos = () => 1 / Math.sqrt(1 - (this.v() / 100) ** 2);
  correcao = () => ({ '00': 'nenhuma', '01': 'X', '10': 'Z', '11': 'X e depois Z' })[this.bits()];

  mudar(valor: number) { this.p.set(valor); this.bits.set(''); }

  teletransportar() {
    const n = crypto.getRandomValues(new Uint8Array(1))[0] % 4;
    this.bits.set(n.toString(2).padStart(2, '0'));
  }
}

bootstrapApplication(App, { providers: [provideZonelessChangeDetection()] });
