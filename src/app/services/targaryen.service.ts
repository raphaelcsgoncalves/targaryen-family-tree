import { Injectable } from '@angular/core';
import { Person } from '../models/person.model';

@Injectable({ providedIn: 'root' })
export class TargaryenService {

  private family: Person[] = [
    {
      id: 'aenar',
      name: 'Aenar Targaryen',
      description: 'Senhor dragão de Valíria que se muda para Pedra do Dragão após o sonho de sua filha Daenys.'
    },
    {
      id: 'daenys',
      name: 'Daenys Targaryen',
      title: 'Daenys, a Sonhadora',
      fatherId: 'aenar',
      description:  'Profetizou a Perdição de Valíria, motivo da mudança da família para Pedra do Dragão.'
    },
    {
      id: 'aerion',
      name: 'Aerion Targaryen',
      childrenIds: ['aegon_i','visenya','rhaenys'],
      spousesIds: ['valaena'],
      description: 'Pai de Aegon I, Visenya e Rhaenys.',
      image: 'assets/images/targaryen/aerion.webp'
    },
    {
      id: 'valaena',
      name: 'Valaena Velaryon',
      childrenIds: ['aegon_i','visenya','rhaenys'],
      spousesIds: ['aerion'],
      description: 'Mãe de Aegon I, Visenya e Rhaenys.',
      image: 'assets/images/velaryon/valaena_velaryon.webp'
    },
    {
      id: 'aegon_i',
      name: 'Aegon I Targaryen',
      born: 'c. 0 AC',
      died: '37 AC',
      title: 'O Conquistador, Rei dos Sete Reinos',
      spousesIds: ['visenya','rhaenys'],
      childrenIds: ['aenys_i','maegor_i'],
      fatherId: 'aerion',
      dragon: 'Balerion',
      description: 'Fundador da Casa Targaryen que conquistou Westeros.' ,
      rei: true,
      image: 'assets/images/targaryen/aegon_i.jpg'
    },
    {
      id: 'visenya',
      name: 'Visenya Targaryen',
      spousesIds: ['aegon_i'],
      fatherId: 'aerion',
      dragon: 'Vhagar',
      image: 'assets/images/targaryen/visenya.jpg'
    },
    {
      id: 'rhaenys',
      name: 'Rhaenys Targaryen',
      spousesIds: ['aegon_i'],
      fatherId: 'aerion',
      dragon: 'Meraxes',
      image: 'assets/images/targaryen/rhaenys.jpg'
    },
    {
      id: 'aenys_i',
      name: 'Aenys I Targaryen',
      fatherId: 'aegon_i',
      motherId: 'visenya',
      spousesIds: ['alyssa_velaryon'],
      description: 'Filho primogênito de Aegon I.',
      rei: true,
      image: 'assets/images/targaryen/aenys_i.jpg'
    },
    {
      id: 'alyssa_velaryon',
      name: 'Alyssa Velaryon',
      spousesIds: ['aenys_i'],
      childrenIds: ['jaehaerys_i'],
      description: 'Esposa de Aenys I e mãe de Jaehaerys I.',
      image: 'assets/images/velaryon/alyssa_velaryon.webp'
    },
    {
      id: 'maegor_i',
      name: 'Maegor I Targaryen',
      fatherId: 'aegon_i',
      motherId: 'rhaenys',
      description: 'Conhecido como Maegor o Cruel.',
      rei: true,
      image: 'assets/images/targaryen/maegor_i.jpg'
    },
    {
      id: 'jaehaerys_i',
      name: 'Jaehaerys I Targaryen',
      title: 'O Conciliador',
      childrenIds: ['baelon_i','rhaenys_ii'],
      spousesIds: ['alysanne'],
      fatherId: 'aenys_i',
      description: 'Um dos mais longos reinados Targaryen.',
      rei: true,
      image: 'assets/images/targaryen/jaehaerys_i.jpg'
    },
    {
      id: 'alysanne',
      name: 'Alysanne Targaryen',
      childrenIds: ['baelon_i','rhaenys_ii'],
      spousesIds: ['jaehaerys_i'],
      description: 'Era a esposa de Jaehaerys I e mãe de Baelon e Rhaenys II.',
      image: 'assets/images/targaryen/alysanne.jpg'
    },
    {
      id: 'baelon_i',
      name: 'Baelon Targaryen',
      childrenIds: ['viserys_i','daemon'],
      fatherId: 'jaehaerys_i',
      motherId: 'alysanne',
      spousesIds: ['alyssa'],
      description: 'Filho mais velho de Jaehaerys I, pai de Viserys I e Daemon.',
      image: 'assets/images/targaryen/baelon_i.webp'
    },
    {
      id: 'alyssa',
      name: 'Alyssa Targaryen',
      childrenIds: ['viserys_i','daemon'],
      spousesIds: ['baelon_i'],
      description: 'Esposa de Baelon Targaryen e mãe de Viserys I e Daemon.',
      image: 'assets/images/targaryen/alyssa.jpg'
    },
    {
      id: 'viserys_i',
      name: 'Viserys I Targaryen',
      title: 'O Abençoado',
      fatherId: 'baelon_i',
      spousesIds: ['aemma_arryn','alicent'],
      childrenIds: ['rhaenyra','aegon_ii','helaena','aemond'],
      description: 'Rei no início de House of the Dragon.',
      rei: true,
      image: 'assets/images/targaryen/viserys_i.jpg'
    },
    {
      id: 'aemma_arryn',
      name: 'Aemma Arryn',
      spousesIds: ['viserys_i'],
      childrenIds: ['rhaenyra'],
      description: 'Primeira esposa de Viserys I e mãe de Rhaenyra.',
      image: 'assets/images/targaryen/aemma_arryn.jpg'
    },
    {
      id: 'alicent',
      name: 'Alicent Hightower',
      spousesIds: ['viserys_i'],
      childrenIds: ['aegon_ii','helaena','aemond'],
      description: 'Mãe de Aegon II, Helaena, Aemond e Daeron.',
      image: 'assets/images/targaryen/alicent.jpg'
    },
    {
      id: 'rhaenyra',
      name: 'Rhaenyra Targaryen',
      spousesIds: ['laenor_velaryon','daemon'],
      fatherId: 'viserys_i',
      childrenIds: ['aegon_iii','viserys_ii','jacaerys_velaryon','lucerys_velaryon','joffrey_velaryon' ],
      description: 'Herdeira nomeada, protagonista da Dança dos Dragões.',
      image: 'assets/images/targaryen/rhaenyra.jpg'
    },
    {
      id: 'laenor_velaryon',
      name: 'Laenor Velaryon',
      spousesIds: ['rhaenyra'],
      description: 'Marido de Rhaenyra e pai de seus filhos mais novos.',
      image: 'assets/images/velaryon/laenor_velaryon.webp'
    },
    {
      id: 'jacaerys_velaryon',
      name: 'Jacaerys Velaryon',
      motherId: 'rhaenyra',
      fatherId: 'laenor_velaryon',
      description: 'Filho de Rhaenyra e Laenor Velaryon.',
      image: 'assets/images/velaryon/jacaerys_velaryon.webp'
    },
    {
      id: 'lucerys_velaryon',
      name: 'Lucerys Velaryon',
      motherId: 'rhaenyra',
      fatherId: 'laenor_velaryon',
      description: 'Filho de Rhaenyra e Laenor Velaryon.',
      image: 'assets/images/velaryon/lucerys_velaryon.webp'
    },
    {
      id: 'joffrey_velaryon',
      name: 'Joffrey Velaryon',
      motherId: 'rhaenyra',
      fatherId: 'laenor_velaryon',
      description: 'Filho de Rhaenyra e Laenor Velaryon.',
      image: 'assets/images/velaryon/joffrey_velaryon.webp'
    },
    {
      id: 'daemon',
      name: 'Daemon Targaryen',
      spousesIds: ['rhaenyra'],
      fatherId: 'baelon_i',
      childrenIds: ['aegon_iii','viserys_ii'],
      description: 'Irmão de Viserys I, segundo marido de Rhaenyra e um dos mais temidos guerreiros Targaryen.',
      image: 'assets/images/targaryen/daemon.webp'
    },
    {
      id: 'aegon_ii', 
      name: 'Aegon II Targaryen', 
      spousesIds: ['helaena'],
      fatherId: 'viserys_i', 
      motherId: 'alicent',
      description: 'Meio-irmão de Rhaenyra e rival pelo trono.', 
      rei: true,
      image: 'assets/images/targaryen/aegon_ii.jpg'
    },
    {
      id: 'helaena', 
      name: 'Helaena Targaryen', 
      spousesIds: ['aegon_ii'],
      fatherId: 'viserys_i', 
      motherId: 'alicent',
      description: 'Filha de Viserys I e Alicent Hightower.' 
    },
    {
      id: 'aemond', 
      name: 'Aemond Targaryen', 
      fatherId: 'viserys_i', 
      motherId: 'alicent',
      description: 'Filho de Viserys I e Alicent Hightower.' 
    },
    {
      id: 'visenya_ii',
      name: 'Visenya Targaryen',
      motherId: 'rhaenyra',
      fatherId: 'daemon',
      description: 'Filha de Rhaenyra e Daemon Targaryen.'
    },
    {
      id: 'aegon_iii', 
      name: 'Aegon III Targaryen', 
      motherId: 'rhaenyra',
      fatherId: 'daemon',
      description: 'Filho de Rhaenyra e Rei.',
      rei: true,
      image: 'assets/images/targaryen/aegon_iii.jpg'
    },
    {
      id: 'viserys_ii', 
      name: 'Viserys II Targaryen', 
      motherId: 'rhaenyra',
      fatherId: 'daemon',
      description: 'Filho de Rhaenyra e pai de Aegon IV',
      image: 'assets/images/targaryen/viserys_ii.jpg'
    },
    {
      id: 'aegon_iv', 
      name: 'Aegon IV Targaryen',
      fatherId: 'viserys_ii',
      description: 'Filho de Viserys II e pai de Daeron II.',
      rei: true
    },
    {
      id: 'daeron_ii', 
      name: 'Daeron II Targaryen', 
      fatherId: 'aegon_iv',
      description: 'Filho de Aegon IV.',
      rei: true
    },
    {
      id: 'maekar_i', 
      name: 'Maekar I Targaryen', 
      fatherId: 'daeron_ii',
      description: 'Filho de Daeron II.',
      rei: true
    },
    {
      id: 'aegon_v', 
      name: 'Aegon V Targaryen',
      title: 'O improvável',
      fatherId: 'maekar_i',
      description: 'Egg, Rei antes dos eventos de GOT.',
      rei: true
    },
    {
      id: 'jaehaerys_ii', 
      name: 'Jaehaerys II Targaryen',
      fatherId: 'aegon_v',
      childrenIds: ['aerys_ii'],
      rei: true
    },
    {
      id: 'aerys_ii', 
      name: 'Aerys II Targaryen',
      title: 'O Rei Louco',
      fatherId: 'jaehaerys_ii',
      childrenIds: ['rhaegar','daenerys'],
      description: 'O Rei Louco; último Targaryen no trono.',
      rei: true
    },
    {
      id: 'rhaegar',
      name: 'Rhaegar Targaryen',
      fatherId: 'aerys_ii'
    },
    {
      id: 'daenerys',
      name: 'Daenerys Targaryen',
      fatherId: 'aerys_ii',
      description: 'Última herdeira conhecida em GOT.'
    },
  ];

  getFamily(): Person[] {
    return this.family;
  }

  getPerson(id: string): Person | undefined {
    return this.family.find(p => p.id === id);
  }
}
