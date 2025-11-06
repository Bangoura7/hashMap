# Projet HashMap en JavaScript

Implémentation complète d'une table de hachage (HashMap) et d'un ensemble de hachage (HashSet) en JavaScript.

## 📁 Structure du Projet

```
hashMap/
├── HashMap.js        # Classe HashMap principale
├── HashSet.js        # Classe HashSet (crédit supplémentaire)
├── test.js           # Tests pour HashMap
├── testHashSet.js    # Tests pour HashSet
└── README.md         # Ce fichier
```

## 🚀 Utilisation

### HashMap

```javascript
const HashMap = require('./HashMap');

const map = new HashMap();
map.set('clé', 'valeur');
console.log(map.get('clé')); // 'valeur'
```

### HashSet

```javascript
const HashSet = require('./HashSet');

const set = new HashSet();
set.add('élément');
console.log(set.has('élément')); // true
```

## 🧪 Exécution des Tests

```bash
# Tester HashMap
node test.js

# Tester HashSet
node testHashSet.js
```

## 📊 Caractéristiques

### HashMap
- **Load Factor**: 0.75 (redimensionnement automatique)
- **Capacité initiale**: 16 buckets
- **Gestion des collisions**: Chaînage (linked list)
- **Protection**: Vérification des limites d'accès

### Méthodes HashMap
- `hash(key)` - Génère un code de hachage
- `set(key, value)` - Ajoute/met à jour une paire clé-valeur
- `get(key)` - Récupère une valeur
- `has(key)` - Vérifie l'existence d'une clé
- `remove(key)` - Supprime une entrée
- `length()` - Retourne le nombre d'entrées
- `clear()` - Vide la HashMap
- `keys()` - Retourne toutes les clés
- `values()` - Retourne toutes les valeurs
- `entries()` - Retourne toutes les paires [clé, valeur]

### Méthodes HashSet
- `add(key)` - Ajoute une clé (pas de doublons)
- `has(key)` - Vérifie l'existence d'une clé
- `remove(key)` - Supprime une clé
- `length()` - Retourne le nombre de clés
- `clear()` - Vide le HashSet
- `keys()` - Retourne toutes les clés

## 🔒 Sécurité

Toutes les opérations incluent une vérification des limites :
```javascript
if (index < 0 || index >= buckets.length) {
  throw new Error("Trying to access index out of bounds");
}
```

## ⚡ Optimisations

- **Fonction de hachage**: Utilise le modulo dans la boucle pour éviter les dépassements d'entiers
- **Redimensionnement automatique**: Double la capacité quand le load factor dépasse 0.75
- **Gestion des collisions**: Chaînage efficace avec des tableaux
