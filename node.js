class Node {
  #key;
  #value;
  #nextNode;

  constructor(key = null, value = null, nextNode = null) {
    this.#key = key;
    this.#value = value;
    this.#nextNode = nextNode;
  }

  get key() {
    return this.#key;
  }

  set key(key) {
    this.#key = key;
  }

  get value() {
    return this.#value;
  }

  set value(value) {
    this.#value = value;
  }

  get nextNode() {
    return this.#nextNode;
  }

  set nextNode(nextNode) {
    this.#nextNode = nextNode;
  }
}

export { Node };
