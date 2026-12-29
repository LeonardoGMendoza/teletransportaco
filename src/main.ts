import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  template: `
<main>
  <h1>Laboratório de teletransporte e tempo</h1>
  <p>Simulação educativa: nada real é transportado.</p>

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
  p = signal(70);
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
