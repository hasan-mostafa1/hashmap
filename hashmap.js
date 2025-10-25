class HashMap {
  #capacity;
  #hashMapArray;
  #loadFactor = 0.7;

  constructor(capacity = 16) {
    this.#capacity = capacity;
    this.#hashMapArray = new Array(capacity);
  }

  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
      hashCode %= this.#capacity;
    }

    return hashCode;
  }
}
