import Node from './node.js';

// Represent the full list
export default class LinkedList {
    #head = null;
    #tail = null;

    constructor() {
    }

    // Adds a new node containing value to the end of the list
    append(value) {
        const newNode = new Node(value);
        
        // If there is no head
        if (this.#head === null ) {
            this.#head = newNode;
            this.#tail = newNode;
            return;
        }

        // Append the node to the end
        this.#tail.nextNode = newNode;
        // Reset the tail
        this.#tail = newNode;
    }

    // Adds a new node containing value to the start of the list
    prepend(value) {
        const newNode = new Node(value);

        if (this.#head === null) {
            this.#head = newNode;
            this.#tail = newNode;
        }

        newNode.nextNode = this.#head;
        this.#head = newNode;
    }

    // Returns the total number of nodes in the list
    size() {
        let size = 0;
        let current = this.#head;

        while (current) {
            size++;
            current = current.nextNode;
        }

        return size;
    }

    // Returns the first node in the list
    head() {
        return this.#head;
    }

    // Returns the last node in the list
    tail() {
        return this.#tail;
    }

    // Return the node at the given index
    at(index) {
        // If the index greater than the size of linked list
        if (index > this.size() - 1 || index < 0) {
            return null;
        }

        let current = this.#head;
        for (let i = 1; i <= index; i++) {
            current = current.nextNode;
        }

        return current;
    }

    // Removes the last element from the list
    pop() {
        if (this.#tail === null) {
            return;
        }

        // If list only have one node
        if (this.size() === 1) {
            this.#head = null;
            this.#tail = null;
            return;
        }

        // Get the node before tail
        const before_tail = this.at(this.size() - 2);
        this.#tail = before_tail;
        this.#tail.nextNode = null;
    }

    // Returns true if the passed in value is in the list and otherwise returns false
    contains(value) {
        let current = this.#head;
        while (current) {
            if (current.value === value) {
                return true;
            }

            // Move to the next node
            current = current.nextNode;
        }

        return false;
    }

    // Returns the index of the node containing value, or null if not found
    find(value) {
        let index = 0;
        let current = this.#head;

        while (current) {
            if (current.value === value) {
                return index;
            }

            // Move to the next node
            current = current.nextNode;
        }

        return null;
    }

    // Represents your LinkedList objects as strings
    toString() {
        let result = "";
        let current = this.#head;
        while (current) {
            result += `( ${current.value} ) -> `;
            
            // Move to the next node
            current = current.nextNode;
        }

        return result + "null";
    }

    // Inserts a new node with the provided value at the given index
    insertAt(value, index) {
        // If the given index is invalid
        if (index > this.size() || index < 0) {
            return;
        }

        if (index === 0) {
            this.prepend(value);
            return;
        }

        // Just append if the index is the size
        // Like add it to the end
        if (index === this.size()) {
            this.append(value);
            return;
        }

        // Find the current node before given index
        const node = this.at(index - 1);
        const newNode = new Node(value);
        newNode.nextNode = node.nextNode;
        node.nextNode = newNode;
    }

    // Removes the node at the given index
    removeAt(index) {
        // Invalid index
        if (index < 0 || index > this.size() - 1) {
            return;
        }

        if (index === 0) {
            this.#head = this.#head.nextNode; 

            // If the list is now empty, update tail as well
            if (this.size() === 0) {
                this.#tail = null;
            }

            return;
        }

        // Find the node before the given index
        const node = this.at(index - 1);

        // If the node to remove is the tail, update the tail
        if (node.nextNode === this.#tail) {
            this.#tail = node;
        }

        node.nextNode = node.nextNode.nextNode;
    }
}
