export type Listing = {
  slug: string
  quartier: string
  ville: string
  titre: string
  location: boolean
  chambres: number
  bains: number
  surface: number
  description: string
  accent: string
}

function bien(slug: string, quartier: string, titre: string, location: boolean, 
  chambres: number, bains: number, surface: number, description: string, accent: string, ville = 'Dakar'): Listing {
  return {slug, quartier, ville, titre, location, chambres, bains, surface, description, accent}
}

// Exemples fictifs, sans lien avec le stock de l’agence.
export const listings = [
  bien('mermoz', 'Mermoz', 'Appartement avec terrasse', true, 3, 2, 135, 'Le séjour et la cuisine donnent sur une terrasse abritée. Une suite parentale complète les deux chambres côté cour.', 'sunset'),
  bien('almadies', 'Les Almadies', 'Villa avec piscine', false, 5, 4, 380, 'Une grande véranda relie le salon au jardin et à la piscine. Une chambre indépendante accueille les invités.', 'willow'),
  bien('sacre-coeur', 'Sacré-Cœur', 'Duplex lumineux', false, 3, 2, 170, 'Un escalier intérieur sépare les chambres du grand séjour traversant. La cuisine dispose d’un cellier.', 'lake'),
  bien('ouakam', 'Ouakam', 'Appartement avec balcon', true, 2, 1, 85, 'Le balcon longe le salon. Les deux chambres partagent une salle d’eau et disposent de rangements intégrés.', 'pearl'),
  bien('ngor', 'Ngor', 'Appartement meublé', true, 1, 1, 65, 'Une cuisine équipée s’ouvre sur le salon. La chambre donne sur un patio privatif.', 'garden'),
  bien('fann', 'Fann Résidence', 'Villa avec patio', false, 5, 5, 420, 'Les pièces de vie s’organisent autour d’un patio arboré. Chaque chambre possède sa salle d’eau.', 'palm'),
  bien('liberte', 'Liberté 6', 'Appartement familial', false, 3, 2, 125, 'Un couloir dessert les trois chambres à l’écart du séjour. Une buanderie jouxte la cuisine.', 'brighton'),
  bien('yoff', 'Yoff', 'Appartement en étage', true, 2, 1, 80, 'Un séjour orienté à l’ouest, une cuisine séparée et deux chambres donnent sur une rue calme.', 'oak'),
  bien('mamelles', 'Les Mamelles', 'Maison avec toit-terrasse', false, 4, 3, 240, 'La terrasse sur le toit offre un second espace de repas. Le rez-de-chaussée comprend un bureau.', 'desert'),
  bien('diamalaye', 'Diamalaye', 'Duplex avec cour', true, 4, 3, 190, 'La cour accueille une cuisine extérieure. Trois chambres se trouvent à l’étage et une au rez-de-chaussée.', 'maple'),
  bien('saly', 'Saly Portudal', 'Villa de plain-pied', false, 3, 3, 210, 'Chaque chambre ouvre sur une galerie ombragée qui longe le jardin et la piscine.', 'harbor', 'Mbour'),
  bien('thies', 'Grand Standing', 'Maison avec jardin', false, 4, 2, 230, 'Le jardin entoure une maison de quatre chambres avec garage et terrasse couverte.', 'cedar', 'Thiès'),
]
