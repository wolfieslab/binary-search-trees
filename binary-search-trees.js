class Node {
  constructor(data, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

class Queue {
  constructor() {
    this.items = {};
    this.headIndex = 0;
    this.tailIndex = 0;
  }

  enqueue(el) {
    this.items[this.tailIndex] = el;
    this.tailIndex++;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const item = this.items[this.headIndex];
    delete this.items[this.headIndex];
    this.headIndex++;

    return item;
  }

  peek() {
    return this.items[this.headIndex];
  }

  isEmpty() {
    return this.size() === 0;
  }

  size() {
    return this.tailIndex - this.headIndex;
  }
}

export class Tree {
  constructor(arr) {
    this.root = this.buildTree([...new Set(arr)].sort((a, b) => a - b));
  }

  buildTree(arr) {
    if (arr.length === 0) return null;

    const mid = Math.floor(arr.length / 2);

    const root = new Node(arr[mid]);

    root.left = this.buildTree(arr.slice(0, mid));
    root.right = this.buildTree(arr.slice(mid + 1));

    return root;
  }

  includes(value) {
    let current = this.root;
    while (current !== null) {
      if (current.data === value) return true;
      if (current.data > value) current = current.left;
      else current = current.right;
    }
    return false;
  }

  insert(value) {
    if (this.root === null) {
      this.root = new Node(value);
      return;
    }
    let current = this.root;
    while (true) {
      if (current.data === value) return;

      if (current.data > value) {
        if (current.left === null) {
          current.left = new Node(value);
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new Node(value);
          return;
        }
        current = current.right;
      }
    }
  }

  getSuccessor(curr) {
    curr = curr.right;
    while (curr !== null && curr.left !== null) {
      curr = curr.left;
    }
    return curr;
  }

  deleteItem(value) {
    this.root = this._deleteNode(this.root, value);
  }

  _deleteNode(node, value) {
    if (node === null) return null;

    if (node.data > value) {
      node.left = this._deleteNode(node.left, value);
    } else if (node.data < value) {
      node.right = this._deleteNode(node.right, value);
    } else {
      if (node.left === null && node.right === null) {
        return null;
      }
      if (node.left === null) {
        return node.right;
      }
      if (node.right === null) {
        return node.left;
      }

      const succ = this.getSuccessor(node);
      node.data = succ.data;
      node.right = this._deleteNode(node.right, succ.data);
    }
    return node;
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A Callback function is required");
    }

    if (this.root === null) return;

    const queue = new Queue();
    queue.enqueue(this.root);
    while (!queue.isEmpty()) {
      const current = queue.dequeue();
      callback(current.data);

      if (current.left) {
        queue.enqueue(current.left);
      }
      if (current.right) {
        queue.enqueue(current.right);
      }
    }
  }

  recur_levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A Callback function is required");
    }

    if (this.root === null) return;

    const queue = new Queue();
    queue.enqueue(this.root);

    const traverse = () => {
      if (queue.isEmpty()) return;
      const current = queue.dequeue();
      callback(current.data);

      if (current.left) {
        queue.enqueue(current.left);
      }
      if (current.right) {
        queue.enqueue(current.right);
      }

      traverse();
    };

    traverse();
  }

  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A Callback function is required");
    }

    const traverse = (node) => {
      if (node === null) return;
      traverse(node.left);
      callback(node.data);
      traverse(node.right);
    };
    traverse(this.root);
  }

  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A Callback function is required");
    }

    const traverse = (node) => {
      if (node === null) return;
      callback(node.data);
      traverse(node.left);
      traverse(node.right);
    };
    traverse(this.root);
  }

  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A Callback function is required");
    }

    const traverse = (node) => {
      if (node === null) return;
      traverse(node.left);
      traverse(node.right);
      callback(node.data);
    };
    traverse(this.root);
  }

  depth(value) {
    let current = this.root;
    let edges = 0;
    while (current !== null) {
      if (current.data === value) return edges;
      if (current.data > value) {
        current = current.left;
        edges++;
      } else {
        current = current.right;
        edges++;
      }
    }
    return undefined;
  }

  height(value) {
    let current = this.root;

    while (current !== null) {
      if (current.data === value) {
        const nodeHeight = (node) => {
          if (node === null) return -1;

          return 1 + Math.max(nodeHeight(node.left), nodeHeight(node.right));
        };
        return nodeHeight(current);
      }

      if (current.data > value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }

    return undefined;
  }

  isBalanced() {
    const balanced = (node) => {
      if (node === null) {
        return true;
      }

      const leftHeight = nodeHeight(node.left);
      const rightHeight = nodeHeight(node.right);
      if (Math.abs(leftHeight - rightHeight) > 1) {
        return false;
      }

      return balanced(node.left) && balanced(node.right);
    };

    const nodeHeight = (node) => {
      if (node === null) return -1;

      return 1 + Math.max(nodeHeight(node.left), nodeHeight(node.right));
    };

    return balanced(this.root);
  }

  rebalance() {
    if(this.isBalanced()) {
      return;
    }

    const newArray = [];
    this.inOrderForEach((value) => newArray.push(value));

    this.root = this.buildTree(newArray);
  }
}

export const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};