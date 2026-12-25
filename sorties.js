/*
 * Programme figé pour la présentation du 25 décembre 2026.
 * Les trois premières sorties reprennent le site public. Les descriptions,
 * durées manquantes, capacités et les trois sorties suivantes sont illustratives.
 * Les horaires sont des heures locales de Paris. Garder un id unique par sortie.
 */
const sorties = [
  {
    id: 'cesson', title: 'Objectif 50 000 pas', place: 'Cesson', area: 'Seine-et-Marne',
    date: '2026-12-26', time: null, level: 'Difficile', km: 40, duration: '10 h', price: 12, seats: 4,
    image: 'cesson', alt: 'Sentier en forêt sous les feuillages cuivrés',
    story: 'Quarante kilomètres pour finir l’année en beauté ! On part de Cesson pour une grande boucle entre chemins boisés et clairières. Des pauses régulières pour se retrouver, partager le pique-nique et garder de l’énergie pour les derniers kilomètres.',
    tip: 'Réserve cette sortie si tu as déjà l’habitude des longues distances et d’une journée complète de marche.'
  },
  {
    id: 'barbizon', title: 'Circuit de Barbizon', place: 'Fontainebleau', area: 'Seine-et-Marne',
    date: '2027-01-17', time: '10:00', level: 'Modéré', km: 15, duration: '4 h 30', price: 9, seats: 8,
    image: 'barbizon', alt: 'Pins et rochers de grès au-dessus de la forêt',
    story: 'Depuis le village des peintres, on s’enfonce dans la forêt de Fontainebleau. Les sentiers de sable laissent place aux blocs de grès, avec une pause en hauteur pour profiter de la vue sur les pins.',
    tip: 'Quelques passages sur les rochers. Prévois des chaussures avec une bonne accroche et un pique-nique.'
  },
  {
    id: 'guyancourt', title: 'Les étangs de Guyancourt', place: 'Guyancourt', area: 'Yvelines',
    date: '2027-01-24', time: '09:00', level: 'Facile', km: 9, duration: '2 h 30', price: 7, seats: 12,
    image: 'guyancourt', alt: 'Reflets des arbres et de la brume sur un étang paisible',
    story: 'On suit les rives des étangs en prenant le temps de discuter et d’observer les oiseaux. Des sentiers accessibles et quelques sous-bois pour une matinée au grand air, tout en douceur.',
    tip: 'Une belle première sortie avec le groupe. Glisse une petite paire de jumelles dans ton sac si tu en as une.'
  },
  {
    id: 'chevreuse', example: true, title: 'Balcons de Chevreuse', place: 'Chevreuse', area: 'Yvelines',
    date: '2027-02-07', time: '09:30', level: 'Modéré', km: 16, duration: '5 h', price: 9, seats: 6,
    image: 'chevreuse', alt: 'Chemin au milieu des prairies et collines de la vallée',
    story: 'Au fil des sentiers de la vallée de Chevreuse, on alterne petites montées, prairies et chemins creux. On fera halte au-dessus du village avant de redescendre vers les bords de l’Yvette.',
    tip: 'Quelques côtes au programme. Prends de quoi déjeuner dehors.'
  },
  {
    id: 'aqueduc', example: true, title: 'Le long de l’aqueduc', place: 'Louveciennes', area: 'Yvelines',
    date: '2027-02-21', time: '10:00', level: 'Facile', km: 8, duration: '2 h 15', price: 7, seats: 10,
    image: 'aqueduc', alt: 'Aqueduc de pierre au milieu des arbres',
    story: 'Une promenade au fil de l’histoire de l’eau, entre les grandes arches de pierre et les allées forestières. L’occasion de rencontrer le groupe sur un parcours court, à deux pas de Paris.',
    tip: 'Une gourde, un en-cas et des chaussures de marche suffisent pour cette boucle.'
  },
  {
    id: 'seine', example: true, title: 'Les boucles de la Seine', place: 'La Roche-Guyon', area: 'Val-d’Oise',
    date: '2027-03-07', time: '08:30', level: 'Difficile', km: 23, duration: '7 h', price: 12, seats: 5,
    image: 'seine', alt: 'Le fleuve au crépuscule vu depuis un coteau calcaire',
    story: 'On grimpe sur les coteaux qui dominent la Seine avant de rejoindre les chemins du plateau. Les vues sur le fleuve se succèdent au fil de la journée, jusque dans les dernières descentes.',
    tip: 'Parcours vallonné pour les marcheurs réguliers. Emporte suffisamment d’eau et un pique-nique.'
  }
];
