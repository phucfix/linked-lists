export default class Node {
    #value;
    #nextNode = null;

    constructor(value) {
        this.#value = value;
    }

    get value() {
        return this.#value;
    }

    get nextNode() {
        return this.#nextNode;
    }

    set nextNode(node) {
        this.#nextNode = node;
    }

    set value(value) {
        this.#value = value;
    }
}
