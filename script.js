// Node class
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}
// Singly Linked List class
class LinkedList {
    constructor() {
        this.head = null;
        this.length = 0;
    }
    // Check if a roll number already exists
    exists(data) {
        let current = this.head;
        while (current !== null) {
            if (current.data === data) return true;
            current = current.next;
        }
        return false;
    }

    // Insert at Position (1-based index)
    insertAtPosition(data, pos) {
        if (pos < 1 || pos > this.length + 1) {
            console.log("Invalid Position");
            return;
        }

        if (this.exists(data)) {
            console.log("Duplicate Entry Not Allowed");
            return;
        }

        let newNode = new Node(data);

        // Insert at head
        if (pos === 1) {
            newNode.next = this.head;
            this.head = newNode;
            this.length++;
            this.printList();
            return;
        }

        // Insert at tail
        if (pos === this.length + 1) {
            if (this.head === null) {
                this.head = newNode;
            } else {
                let current = this.head;
                while (current.next !== null) {
                    current = current.next;
                }
                current.next = newNode;
            }
            this.length++;
            this.printList();
            return;
        }

        // Insert at middle
        let current = this.head;
        let count = 1;
        while (count < pos - 1) {
            current = current.next;
            count++;
        }
        newNode.next = current.next;
        current.next = newNode;
        this.length++;
        this.printList();
    }

    // Print linked list
    printList() {
        let current = this.head;
        let result = "";
        while (current !== null) {
            result += current.data + " -> ";
            current = current.next;
        }
        result += "null";
        console.log(result);
    }
}

// Example usage
let list = new LinkedList();

// Insert roll numbers
list.insertAtPosition(1, 1); 
list.insertAtPosition(2, 2); 
list.insertAtPosition(4, 3); 
list.insertAtPosition(5, 4); 
list.insertAtPosition(3, 3); 

// Invalid position
list.insertAtPosition(6, 10); 

// Duplicate entry
list.insertAtPosition(3, 2); 
