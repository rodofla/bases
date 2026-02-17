import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  templateUrl: './hero-page.html',
  styleUrls: ['./hero-page.css'],
  imports: [UpperCasePipe],
})
export class HeroPageComponent {

  name = signal('Ironman');
  age = signal(45);

  heroDescription = computed(() => `${this.name()} - ${this.age()}`);
  capitalizedName = computed(() => this.name().toUpperCase());

  changeHero() {
    this.name.set('Spiderman');
  }

  changeAge() {
    this.age.set(20);
  }

  resetForm() {
    this.name.set('Ironman');
    this.age.set(45);
  }


}
