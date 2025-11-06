const HashSet = require('./HashSet');

console.log('=== TEST DU HASHSET (CRÉDIT SUPPLÉMENTAIRE) ===\n');

// Créer une nouvelle instance
const set = new HashSet();

console.log('1. Ajout d\'éléments au HashSet');
set.add('apple');
set.add('banana');
set.add('carrot');
set.add('dog');
set.add('elephant');
console.log(`   Nombre d'éléments: ${set.length()}`);
console.log(`   Clés: ${set.keys().join(', ')}\n`);

console.log('2. Test d\'ajout de doublons (ne devrait pas augmenter la taille)');
console.log(`   Taille avant: ${set.length()}`);
set.add('apple'); // Déjà présent
set.add('banana'); // Déjà présent
console.log(`   Taille après: ${set.length()}`);
console.log(`   Clés: ${set.keys().join(', ')}\n`);

console.log('3. Test de la méthode has()');
console.log(`   has('dog'): ${set.has('dog')}`);
console.log(`   has('cat'): ${set.has('cat')}\n`);

console.log('4. Test de la méthode remove()');
console.log(`   Avant suppression - Taille: ${set.length()}`);
console.log(`   remove('carrot'): ${set.remove('carrot')}`);
console.log(`   Après suppression - Taille: ${set.length()}`);
console.log(`   has('carrot'): ${set.has('carrot')}`);
console.log(`   Clés: ${set.keys().join(', ')}\n`);

console.log('5. Test du redimensionnement automatique');
console.log(`   Capacité initiale: ${set.capacity}`);
// Ajout de suffisamment d'éléments pour déclencher le redimensionnement
for (let i = 0; i < 15; i++) {
  set.add(`item${i}`);
}
console.log(`   Après ajout de 15 éléments supplémentaires:`);
console.log(`   Nouvelle capacité: ${set.capacity}`);
console.log(`   Nombre total d'éléments: ${set.length()}`);
console.log(`   Load factor: ${(set.length() / set.capacity).toFixed(2)}\n`);

console.log('6. Test de la méthode clear()');
set.clear();
console.log(`   Après clear() - Taille: ${set.length()}`);
console.log(`   Capacité conservée: ${set.capacity}`);
console.log(`   keys(): ${set.keys()}\n`);

console.log('=== TESTS DU HASHSET TERMINÉS ===');
