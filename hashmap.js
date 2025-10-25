class HashMap {
  #capacity;
  #hashMapArray;
  #loadFactor = 0.7;

  constructor(capacity = 16) {
    this.#capacity = capacity;
    this.#hashMapArray = new Array(capacity);
  }
}
