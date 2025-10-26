import { LinkedList } from "./linked-list.js";

class HashMap {
  #capacity;
  #hashMapArray;
  #loadFactor = 0.75;

  constructor(capacity = 16) {
    this.#capacity = capacity;
    this.#hashMapArray = new Array(capacity);
  }

  #hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
      hashCode %= this.#capacity;
    }

    return hashCode;
  }

  set(key, value) {
    const hashCode = this.#hash(key);
    if (hashCode < 0 || hashCode >= this.#hashMapArray.length) {
      throw new Error("Trying to access index out of bounds");
    }
    const bucket = this.#hashMapArray[hashCode];
    if (!bucket) {
      const list = new LinkedList();
      list.append(key, value);
      this.#hashMapArray[hashCode] = list;
    } else {
      const nodeIndex = bucket.findKey(key);
      const node = bucket.at(nodeIndex);
      if (node) {
        node.value = value;
      } else {
        bucket.append(key, value);
      }
    }
    // check growth ability
    if (this.length() > this.#capacity * this.#loadFactor) {
      this.#grow();
    }
  }

  get(key) {
    const hashCode = this.#hash(key);
    if (hashCode < 0 || hashCode >= this.#hashMapArray.length) {
      throw new Error("Trying to access index out of bounds");
    }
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
    const hashCode = this.#hash(key);
    if (hashCode < 0 || hashCode >= this.#hashMapArray.length) {
      throw new Error("Trying to access index out of bounds");
    }
    const bucket = this.#hashMapArray[hashCode];
    if (bucket) {
      if (bucket.containsKey(key)) {
        return true;
      }
    }
    return false;
  }

  remove(key) {
    const hashCode = this.#hash(key);
    if (hashCode < 0 || hashCode >= this.#hashMapArray.length) {
      throw new Error("Trying to access index out of bounds");
    }
    const bucket = this.#hashMapArray[hashCode];
    if (bucket && bucket.containsKey(key)) {
      const nodeIndex = bucket.findKey(key);
      bucket.removeAt(nodeIndex);
      return true;
    }
    return false;
  }

  length() {
    let numberOfStoredKeys = 0;
    for (let i = 0; i < this.#capacity; i++) {
      if (this.#hashMapArray[i]) {
        numberOfStoredKeys += this.#hashMapArray[i].size();
      }
    }
    return numberOfStoredKeys;
  }

  clear() {
    for (let i = 0; i < this.#capacity; i++) {
      if (this.#hashMapArray[i]) {
        this.#hashMapArray[i] = undefined;
      }
    }
  }

  keys() {
    let keysArray = [];
    for (let i = 0; i < this.#capacity; i++) {
      if (this.#hashMapArray[i]) {
        let currentNode = this.#hashMapArray[i].head;
        while (currentNode) {
          keysArray.push(currentNode.key);
          currentNode = currentNode.nextNode;
        }
      }
    }
    return keysArray;
  }

  values() {
    let valuesArray = [];
    for (let i = 0; i < this.#capacity; i++) {
      if (this.#hashMapArray[i]) {
        let currentNode = this.#hashMapArray[i].head;
        while (currentNode) {
          valuesArray.push(currentNode.value);
          currentNode = currentNode.nextNode;
        }
      }
    }
    return valuesArray;
  }

  entries() {
    let entriesArray = [];
    for (let i = 0; i < this.#capacity; i++) {
      if (this.#hashMapArray[i]) {
        let currentNode = this.#hashMapArray[i].head;
        while (currentNode) {
          entriesArray.push([currentNode.key, currentNode.value]);
          currentNode = currentNode.nextNode;
        }
      }
    }
    return entriesArray;
  }

  #grow() {
    // double the capacity
    this.#capacity *= 2;
    // create double size array
    const newHashMapArray = new Array(this.#capacity);
    // get the entries
    const entries = this.entries();
    entries.forEach((entry) => {
      const hashCode = this.#hash(entry[0]);
      const bucket = newHashMapArray[hashCode];
      if (!bucket) {
        const list = new LinkedList();
        list.append(entry[0], entry[1]);
        newHashMapArray[hashCode] = list;
      } else {
        bucket.append(entry[0], entry[1]);
      }
    });
    this.#hashMapArray = newHashMapArray;
  }
}

export { HashMap };
