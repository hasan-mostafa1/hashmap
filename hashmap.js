import { LinkedList } from "./linked-list.js";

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

  set(key, value) {
    const hashCode = this.hash(key);
    if (!this.#hashMapArray[hashCode]) {
      const list = new LinkedList();
      list.append(key, value);
      this.#hashMapArray[hashCode] = list;
    } else {
      const nodeIndex = this.#hashMapArray[hashCode].findKey(key);
      const node = this.#hashMapArray[hashCode].at(nodeIndex);
      if (node) {
        node.value = value;
      } else {
        this.#hashMapArray[hashCode].append(key, value);
      }
    }
    // check growth ability
  }

  get(key) {
    const hashCode = this.hash(key);
    const bucket = this.#hashMapArray[hashCode];
    if (bucket) {
      const nodeIndex = bucket.findKey(key);
      const node = bucket.at(nodeIndex);
      if (node) {
        return node.value;
      }
    }
    return null;
  }

  has(key) {
    const hashCode = this.hash(key);
    const bucket = this.#hashMapArray[hashCode];
    if (bucket) {
      if (bucket.containsKey(key)) {
        return true;
      }
    }
    return false;
  }
}

export { HashMap };
