const HashMap = require('./HashMap');

console.log('=== TEST DE LA HASHMAP ===\n');

// Créer une nouvelle instance avec loadFactor = 0.75
const test = new HashMap();

console.log('1. Remplissage initial de la HashMap (12 éléments - 0.75 de capacité 16)');
test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(`   Nombre d'entrées: ${test.length()}`);
console.log(`   Capacité actuelle: ${test.capacity}`);
console.log(`   Load factor actuel: ${(test.length() / test.capacity).toFixed(2)}\n`);

console.log('2. Test de remplacement de valeurs existantes');
console.log(`   Avant - apple: ${test.get('apple')}`);
test.set('apple', 'green');
console.log(`   Après - apple: ${test.get('apple')}`);
console.log(`   Nombre d'entrées (devrait rester 12): ${test.length()}\n`);

console.log('3. Ajout du 13ème élément pour déclencher le redimensionnement');
console.log(`   Capacité avant: ${test.capacity}`);
test.set('moon', 'silver');
console.log(`   Capacité après: ${test.capacity}`);
console.log(`   Nombre d'entrées: ${test.length()}`);
console.log(`   Load factor après redimensionnement: ${(test.length() / test.capacity).toFixed(2)}\n`);

console.log('4. Test de remplacement après redimensionnement');
console.log(`   Avant - banana: ${test.get('banana')}`);
test.set('banana', 'brown');
console.log(`   Après - banana: ${test.get('banana')}`);
console.log(`   Nombre d'entrées (devrait rester 13): ${test.length()}\n`);

console.log('5. Test de la méthode get()');
console.log(`   get('dog'): ${test.get('dog')}`);
console.log(`   get('inexistant'): ${test.get('inexistant')}\n`);

console.log('6. Test de la méthode has()');
console.log(`   has('frog'): ${test.has('frog')}`);
console.log(`   has('inexistant'): ${test.has('inexistant')}\n`);

console.log('7. Test de la méthode remove()');
console.log(`   Avant suppression - Nombre d'entrées: ${test.length()}`);
console.log(`   remove('hat'): ${test.remove('hat')}`);
console.log(`   Après suppression - Nombre d'entrées: ${test.length()}`);
console.log(`   has('hat'): ${test.has('hat')}`);
console.log(`   remove('inexistant'): ${test.remove('inexistant')}\n`);

console.log('8. Test de la méthode keys()');
console.log(`   Clés: ${test.keys().join(', ')}\n`);

console.log('9. Test de la méthode values()');
console.log(`   Valeurs: ${test.values().join(', ')}\n`);

console.log('10. Test de la méthode entries()');
console.log('   Entrées:');
test.entries().forEach(([key, value]) => {
  console.log(`      [${key}, ${value}]`);
});
console.log();

console.log('11. Test de la méthode clear()');
test.clear();
console.log(`   Après clear() - Nombre d'entrées: ${test.length()}`);
console.log(`   Capacité conservée: ${test.capacity}`);
console.log(`   keys(): ${test.keys()}\n`);

console.log('12. Test de la protection contre l\'accès hors limites');
try {
  // Tentative d'accès direct (ne devrait pas être possible normalement)
  // Ce test vérifie que notre checkBounds fonctionne
  const hashMap = new HashMap();
  hashMap.checkBounds(100);
  console.log('   ERREUR: L\'exception n\'a pas été levée!\n');
} catch (error) {
  console.log(`   Exception correctement levée: ${error.message}\n`);
}

console.log('=== TOUS LES TESTS SONT TERMINÉS ===');
