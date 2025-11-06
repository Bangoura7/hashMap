class HashMap {
  constructor() {
    this.loadFactor = 0.75;
    this.capacity = 16;
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  // Fonction de hachage avec gestion des dépassements
  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    
    return hashCode;
  }

  // Vérification des limites d'accès aux buckets
  checkBounds(index) {
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
  }

  // Redimensionne la HashMap quand le loadFactor est dépassé
  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity);
    this.size = 0;

    // Réinsère toutes les entrées existantes
    for (let i = 0; i < oldBuckets.length; i++) {
      const bucket = oldBuckets[i];
      if (bucket) {
        for (let node of bucket) {
          this.set(node.key, node.value);
        }
      }
    }
  }

  // Ajoute ou met à jour une paire clé-valeur
  set(key, value) {
    const index = this.hash(key);
    this.checkBounds(index);

    // Initialise le bucket s'il n'existe pas
    if (!this.buckets[index]) {
      this.buckets[index] = [];
    }

    // Cherche si la clé existe déjà (pour mise à jour)
    const bucket = this.buckets[index];
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket[i].value = value;
        return;
      }
    }

    // Ajoute une nouvelle entrée
    bucket.push({ key, value });
    this.size++;

    // Vérifie si redimensionnement nécessaire
    if (this.size / this.capacity > this.loadFactor) {
      this.resize();
    }
  }

  // Récupère la valeur associée à une clé
  get(key) {
    const index = this.hash(key);
    this.checkBounds(index);

    const bucket = this.buckets[index];
    if (!bucket) {
      return null;
    }

    for (let node of bucket) {
      if (node.key === key) {
        return node.value;
      }
    }

    return null;
  }

  // Vérifie si une clé existe
  has(key) {
    return this.get(key) !== null;
  }

  // Supprime une entrée
  remove(key) {
    const index = this.hash(key);
    this.checkBounds(index);

    const bucket = this.buckets[index];
    if (!bucket) {
      return false;
    }

    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i].key === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }

    return false;
  }

  // Retourne le nombre d'entrées stockées
  length() {
    return this.size;
  }

  // Vide la HashMap
  clear() {
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  // Retourne toutes les clés
  keys() {
    const keysArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let node of bucket) {
          keysArray.push(node.key);
        }
      }
    }
    return keysArray;
  }

  // Retourne toutes les valeurs
  values() {
    const valuesArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let node of bucket) {
          valuesArray.push(node.value);
        }
      }
    }
    return valuesArray;
  }

  // Retourne toutes les paires [clé, valeur]
  entries() {
    const entriesArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let node of bucket) {
          entriesArray.push([node.key, node.value]);
        }
      }
    }
    return entriesArray;
  }
}

module.exports = HashMap;
