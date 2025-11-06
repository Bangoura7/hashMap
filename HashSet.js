class HashSet {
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

  // Redimensionne le HashSet quand le loadFactor est dépassé
  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity);
    this.size = 0;

    // Réinsère toutes les clés existantes
    for (let i = 0; i < oldBuckets.length; i++) {
      const bucket = oldBuckets[i];
      if (bucket) {
        for (let key of bucket) {
          this.add(key);
        }
      }
    }
  }

  // Ajoute une clé au HashSet
  add(key) {
    const index = this.hash(key);
    this.checkBounds(index);

    // Initialise le bucket s'il n'existe pas
    if (!this.buckets[index]) {
      this.buckets[index] = [];
    }

    // Vérifie si la clé existe déjà
    const bucket = this.buckets[index];
    if (bucket.includes(key)) {
      return; // La clé existe déjà, on ne fait rien
    }

    // Ajoute la nouvelle clé
    bucket.push(key);
    this.size++;

    // Vérifie si redimensionnement nécessaire
    if (this.size / this.capacity > this.loadFactor) {
      this.resize();
    }
  }

  // Vérifie si une clé existe
  has(key) {
    const index = this.hash(key);
    this.checkBounds(index);

    const bucket = this.buckets[index];
    if (!bucket) {
      return false;
    }

    return bucket.includes(key);
  }

  // Supprime une clé
  remove(key) {
    const index = this.hash(key);
    this.checkBounds(index);

    const bucket = this.buckets[index];
    if (!bucket) {
      return false;
    }

    const keyIndex = bucket.indexOf(key);
    if (keyIndex !== -1) {
      bucket.splice(keyIndex, 1);
      this.size--;
      return true;
    }

    return false;
  }

  // Retourne le nombre de clés stockées
  length() {
    return this.size;
  }

  // Vide le HashSet
  clear() {
    this.buckets = new Array(this.capacity);
    this.size = 0;
  }

  // Retourne toutes les clés
  keys() {
    const keysArray = [];
    for (let bucket of this.buckets) {
      if (bucket) {
        for (let key of bucket) {
          keysArray.push(key);
        }
      }
    }
    return keysArray;
  }

  // Alias pour keys() (plus cohérent avec Set JavaScript)
  values() {
    return this.keys();
  }

  // Retourne toutes les clés sous forme de tableau
  entries() {
    return this.keys();
  }
}

module.exports = HashSet;
