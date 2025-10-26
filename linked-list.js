import { Node } from "./node.js";

class LinkedList {
  #head;
  #tail;

  get head() {
    return this.#head;
  }

  get tail() {
    return this.#tail;
  }

  size() {
    let currentNode = this.#head;
    let size = 0;
    while (currentNode) {
      currentNode = currentNode.nextNode;
      size++;
    }
    return size;
  }

  append(key, value) {
    const node = new Node(key, value);
    if (this.size() > 0) {
      this.#tail.nextNode = node;
      this.#tail = node;
    } else {
      this.#head = node;
      this.#tail = node;
    }
  }

  prepend(key, value) {
    const node = new Node(key, value);
    if (this.size() > 0) {
      node.nextNode = this.#head;
      this.#head = node;
    } else {
      this.#head = node;
      this.#tail = node;
    }
  }

  at(index) {
    let currentIndex = 0;
    let currentNode = this.#head;
    while (currentNode) {
      if (index === currentIndex) {
        return currentNode;
      } else {
        currentNode = currentNode.nextNode;
        currentIndex++;
      }
    }
    return undefined;
  }

  pop() {
    if (this.size() === 1) {
      this.#head = null;
      this.#tail = null;
    } else if (this.size() > 1) {
      const secondToLastIndex = this.size() - 2;
      const secondToLastElement = this.at(secondToLastIndex);
      secondToLastElement.nextNode = null;
      this.#tail = secondToLastElement;
    }
  }

  contains(value) {
    let currentNode = this.#head;
    while (currentNode) {
      if (currentNode.value === value) {
        return true;
      }
      currentNode = currentNode.nextNode;
    }
    return false;
  }

  find(value) {
    let currentIndex = 0;
    let currentNode = this.#head;
    while (currentNode) {
      if (currentNode.value === value) {
        return currentIndex;
      }
      currentNode = currentNode.nextNode;
      currentIndex++;
    }
    return null;
  }

  containsKey(key) {
    let currentNode = this.#head;
    while (currentNode) {
      if (currentNode.key === key) {
        return true;
      }
      currentNode = currentNode.nextNode;
    }
    return false;
  }

  findKey(key) {
    let currentIndex = 0;
    let currentNode = this.#head;
    while (currentNode) {
      if (currentNode.key === key) {
        return currentIndex;
      }
      currentNode = currentNode.nextNode;
      currentIndex++;
    }
    return null;
  }

  toString() {
    let currentNode = this.#head;
    let result = "";
    while (currentNode) {
      if (currentNode === this.#tail) {
        result += `( ${currentNode.value} ) -> null`;
      } else {
        result += `( ${currentNode.value} ) -> `;
      }
      currentNode = currentNode.nextNode;
    }
    return result;
  }

  insertAt(key, value, index) {
    if (index < this.size()) {
      const newNode = new Node(key, value);
      const nodeInTheSameIndex = this.at(index);
      newNode.nextNode = nodeInTheSameIndex;
      if (index !== 0) {
        const nodeInThePreviousIndex = this.at(index - 1);
        nodeInThePreviousIndex.nextNode = newNode;
      } else {
        this.#head = newNode;
      }
    } else {
      console.error("This index is out of bounds!");
    }
  }

  removeAt(index) {
    if (index < this.size()) {
      const targetNode = this.at(index);
      if (targetNode === this.#head) {
        this.#head = targetNode.nextNode;
      } else if (targetNode === this.#head && this.#tail) {
        this.#head = null;
        this.#tail = null;
      } else {
        const previousNode = this.at(index - 1);
        previousNode.nextNode = targetNode.nextNode;
        if (targetNode === this.#tail) {
          this.#tail = previousNode;
        }
      }
    } else {
      console.error("This index is out of bounds!");
    }
  }
}

export { LinkedList };
