# Binary Search Trees

A Binary Search Tree (BST) implementation written in JavaScript as part of **The Odin Project's Computer Science Curriculum**.

This project demonstrates how to:

* Build a balanced BST from an array
* Insert and delete nodes
* Search for values
* Traverse a tree using breadth-first and depth-first methods
* Calculate node depth and height
* Check if a tree is balanced
* Rebalance an unbalanced tree


## Features

### Tree Construction

The tree is built from a sorted array with duplicate values removed.

```javascript
const tree = new Tree([1, 2, 3, 4, 5, 6, 7]);
```

The `buildTree()` method recursively selects the middle element as the root to create a balanced BST.


## Available Methods

### `insert(value)`

Adds a new value to the tree.

```javascript
tree.insert(10);
```

Duplicate values are ignored.

---

### `deleteItem(value)`

Removes a value from the tree.

```javascript
tree.deleteItem(10);
```

Handles all deletion cases:

* Leaf node
* Node with one child
* Node with two children

---

### `includes(value)`

Checks whether a value exists in the tree.

```javascript
tree.includes(15);
```

Returns:

```javascript
true
```

or

```javascript
false
```

---

### `levelOrderForEach(callback)`

Traverses the tree level-by-level (Breadth-First Search).

```javascript
tree.levelOrderForEach((value) => console.log(value));
```

---

### `recur_levelOrderForEach(callback)`

Recursive implementation of level-order traversal.

```javascript
tree.recur_levelOrderForEach((value) => console.log(value));
```

---

### `inOrderForEach(callback)`

Depth-first traversal:

Left → Root → Right

```javascript
tree.inOrderForEach((value) => console.log(value));
```

Produces values in sorted order.

---

### `preOrderForEach(callback)`

Depth-first traversal:

Root → Left → Right

```javascript
tree.preOrderForEach((value) => console.log(value));
```

---

### `postOrderForEach(callback)`

Depth-first traversal:

Left → Right → Root

```javascript
tree.postOrderForEach((value) => console.log(value));
```

---

### `depth(value)`

Returns the depth of a node measured as the number of edges from the root.

```javascript
tree.depth(15);
```

---

### `height(value)`

Returns the height of a node measured as the number of edges on the longest path to a leaf.

```javascript
tree.height(15);
```

---

### `isBalanced()`

Determines whether every node in the tree satisfies:

```text
|height(left subtree) - height(right subtree)| <= 1
```

```javascript
tree.isBalanced();
```

Returns:

```javascript
true
```

or

```javascript
false
```

---

### `rebalance()`

Rebuilds an unbalanced tree into a balanced one.

```javascript
tree.rebalance();
```

The method:

1. Collects values using inorder traversal
2. Creates a sorted array
3. Rebuilds the tree using `buildTree()`


## Tree Visualization

The helper function `prettyPrint()` displays the tree structure in the console.

```javascript
prettyPrint(tree.root);
```

Example output:

```text
│       ┌── 18
│   ┌── 15
│   │   └── 12
└── 10
    │   ┌── 7
    └── 5
        └── 2
```


## Driver Script

The included `driver.js` demonstrates the required project workflow:

1. Create a BST from random numbers.
2. Confirm the tree is balanced.
3. Print:

   * Level order traversal
   * Inorder traversal
   * Preorder traversal
   * Postorder traversal
4. Insert several numbers greater than 100.
5. Verify the tree becomes unbalanced.
6. Rebalance the tree.
7. Verify the tree is balanced again.
8. Print all traversals once more.


## Running the Project

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project directory:

```bash
cd binary-search-trees
```

Run the driver script:

```bash
node driver.js
```


## Project Structure

```text
.
├── binary-search-trees.js
├── driver.js
└── README.md
```


## Concepts Practiced

* Binary Search Trees
* Recursion
* Tree Traversals
* Breadth-First Search (BFS)
* Depth-First Search (DFS)
* Balanced Trees
* Queue Data Structure
* Algorithm Analysis


## Acknowledgements

Built as part of The Odin Project:

https://www.theodinproject.com/lessons/javascript-binary-search-trees
