import { Tree, prettyPrint } from "./binary-search-trees.js";

const randomArray = (arrSize) => {
    const arr = [];
    for(let i = 0; i <= arrSize; i++) {
        arr.push(Math.floor(Math.random() * 100));
    }
    return arr;
};

const randomNumber15_20 = () => {
    return Math.floor(Math.random() * 6) + 15;
};

const arraySize = randomNumber15_20();
const array = randomArray(arraySize);
const tree = new Tree(array);

prettyPrint(tree.root);

console.log("Is the tree balanced?");
console.log(tree.isBalanced());

console.log("Breadth first level order traversal of tree");
tree.levelOrderForEach((value) => console.log(value));

console.log("Depth first inorder traversal of tree");
tree.inOrderForEach((value) => console.log(value));

console.log("Depth first preorder traversal of tree");
tree.preOrderForEach((value) => console.log(value));

console.log("Depth first postorder traversal of tree");
tree.postOrderForEach((value) => console.log(value));

tree.insert(101);
tree.insert(122);
tree.insert(131);
tree.insert(108);
tree.insert(510);

console.log("tree after adding several values which are greater than 100");
prettyPrint(tree.root);

console.log("Is the tree balanced?");
console.log(tree.isBalanced());

console.log("Let's rebalance this tree");
tree.rebalance();
prettyPrint(tree.root);

console.log("Let's check is the tree balanced now?");
console.log(tree.isBalanced());

console.log("Breadth first level order traversal of tree");
tree.levelOrderForEach((value) => console.log(value));

console.log("Depth first inorder traversal of tree");
tree.inOrderForEach((value) => console.log(value));

console.log("Depth first preorder traversal of tree");
tree.preOrderForEach((value) => console.log(value));

console.log("Depth first postorder traversal of tree");
tree.postOrderForEach((value) => console.log(value));