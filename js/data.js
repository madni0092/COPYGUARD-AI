/* CopyGuard AI — // Seed data, application state and module registry | M. Madni | Roll 06 */
'use strict';
/* ================= CopyGuard AI — M. Madni | Roll 06 ================= */
const CREDIT='M. Madni | Roll 06 | Data Structures & Algorithms Project';
const SHINGLE_K=3;
const SEED=[
{id:101,name:'Ali Raza',roll:'03',subject:'Data Structures',title:'Stack Implementation in Python',date:'2026-12-20',text:'A stack is a linear data structure that follows the last in first out principle. Push operation adds an element on the top of the stack while pop removes the top element. Stacks are used in function calls expression evaluation and undo operations in editors.'},
{id:102,name:'Fatima Noor',roll:'11',subject:'Data Structures',title:'Stack Data Structure Report',date:'2026-12-20',text:'A stack is a linear data structure that follows the last in first out principle. Push operation adds an element on the top of the stack while pop removes the top element. Stacks are used in function calls expression evaluation and undo features of text editors.'},
{id:103,name:'Usman Tariq',roll:'17',subject:'Data Structures',title:'Queue and Circular Queue',date:'2026-12-20',text:'A queue follows the first in first out order where elements are inserted from the rear and removed from the front. Circular queue connects the last position back to the first position so empty spaces can be reused efficiently in memory.'},
{id:104,name:'Ayesha Khan',roll:'05',subject:'Data Structures',title:'Binary Search Tree Analysis',date:'2026-12-21',text:'In a binary search tree every node has at most two children. Smaller values are stored in the left subtree and larger values in the right subtree. Inorder traversal of a binary search tree always produces values in sorted ascending order.'},
{id:105,name:'Bilal Ahmed',roll:'09',subject:'Data Structures',title:'BST Traversal Assignment',date:'2026-12-21',text:'In a binary search tree every node has at most two children. Smaller values are stored in the left subtree and larger values in the right subtree. Inorder traversal of a binary search tree always produces values in sorted ascending order quickly.'},
{id:106,name:'Hassan Javed',roll:'14',subject:'OOP',title:'Encapsulation and Inheritance',date:'2026-12-19',text:'Object oriented programming organizes software around objects that combine data and behavior. Encapsulation hides internal details while inheritance allows a child class to reuse code from a parent class. Polymorphism lets the same method behave differently for different objects.'},
{id:107,name:'Maryam Aslam',roll:'19',subject:'DBMS',title:'Normalization Forms Explained',date:'2026-12-19',text:'Database normalization removes redundancy by dividing large tables into smaller related tables. First normal form requires atomic values in every column. Second and third normal forms remove partial and transitive dependencies from the relational schema design.'},
{id:108,name:'Omar Farooq',roll:'22',subject:'Artificial Intelligence',title:'Introduction to Machine Learning',date:'2026-12-18',text:'Machine learning allows computers to learn patterns from data without explicit programming rules. Supervised learning uses labeled examples while unsupervised learning finds hidden groups inside unlabeled data. Neural networks learn through layers of connected artificial neurons.'},
{id:109,name:'Zainab Iqbal',roll:'08',subject:'Data Structures',title:'Hashing and Collision Handling',date:'2026-12-21',text:'Hashing converts a key into an index of a hash table using a hash function. When two keys produce the same index a collision occurs. Chaining resolves collisions with linked lists while linear probing searches for the next empty slot.'},
{id:110,name:'Ahmed Nawaz',roll:'25',subject:'Data Structures',title:'Hash Table Report',date:'2026-12-22',text:'Hashing converts a key into an index of a hash table using a hash function. When two keys produce the same index a collision occurs. Chaining resolves collisions with linked lists while linear probing searches for the next empty slot nearby.'},
{id:111,name:'Noor Fatima',roll:'02',subject:'Operating Systems',title:'Process Scheduling Algorithms',date:'2026-12-18',text:'Operating system scheduling decides which process receives the processor at any moment. Round robin gives every process a fixed time slice in circular order. Shortest job first reduces average waiting time but can starve longer processes.'},
{id:112,name:'Hamza Sheikh',roll:'16',subject:'Data Structures',title:'Graph Traversal BFS and DFS',date:'2026-12-22',text:'Breadth first search explores a graph level by level using a queue data structure. Depth first search goes as deep as possible along one path before backtracking. Both traversals visit every vertex exactly once in a connected graph.'},
{id:113,name:'Iqra Bibi',roll:'27',subject:'OOP',title:'Classes and Objects in Java',date:'2026-12-19',text:'A class is a blueprint that defines attributes and methods for creating objects. Objects are real instances created from a class using the new keyword. Constructors initialize object state when an instance is created in memory.'},
{id:114,name:'Shahid Mehmood',roll:'30',subject:'DBMS',title:'SQL Joins Practical Work',date:'2026-12-20',text:'SQL joins combine rows from two or more tables based on a related column. Inner join returns only matching records from both tables. Left join keeps every record from the left table even when no match exists.'},
{id:115,name:'Kiran Shahzadi',roll:'12',subject:'Artificial Intelligence',title:'Search Algorithms in AI',date:'2026-12-21',text:'Artificial intelligence agents use search algorithms to explore possible states and reach a goal. Breadth first search is complete and optimal for uniform step costs. Heuristic search uses extra knowledge to guide exploration toward promising paths.'},
{id:116,name:'Danish Ali',roll:'33',subject:'Data Structures',title:'AVL Tree Rotations',date:'2026-12-22',text:'An AVL tree is a self balancing binary search tree where heights of left and right subtrees differ by at most one. Rotations restore balance after insertion or deletion. Four rotation cases are left left right right left right and right left.'}
];
let subs=[];
let current='dashboard';
let checkA=101,checkB=102,fpId=101;
let checkQueue=[],checkedStack=[],priorityHeap=[];
let chainReversed=false;
let bstDemo=[50,30,70,20,40,60,80],avlDemo=[];
let sortState=null,searchState=null,graphResult='',perfResult='';
const MODULES=[
['dashboard','Dashboard','#7c3aed','anim-zoom'],['submissions','Submissions','#0891b2','anim-slide'],
['checker','Similarity Checker','#db2777','anim-flip'],['fingerprint','Hash Fingerprint Lab','#d97706','anim-zoom'],
['searching','Searching','#16a34a','anim-slide'],['sorting','Sorting','#e11d48','anim-flip'],
['queue','Checking Queue','#0284c7','anim-slide'],['priority','Priority Queue (Heap)','#ea580c','anim-zoom'],
['stack','Checked Stack','#8b5cf6','anim-flip'],['linkedlist','Linked List','#0d9488','anim-slide'],
['hashtable','Hash Table','#c026d3','anim-zoom'],['bst','BST Explorer','#2563eb','anim-flip'],
['avl','AVL Tree','#16a34a','anim-zoom'],['graph','Similarity Graph','#ca8a04','anim-slide'],
['performance','Performance','#ef4444','anim-flip'],['complexity','Complexity','#64748b','anim-zoom'],
['about','About / Credit','#a21caf','anim-slide']];
