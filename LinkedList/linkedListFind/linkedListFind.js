const linkedListFind = () => {
    while(head !== null) {
    if (head.val === target) return true;
    head = head.next;
  }

  return false;
};

// Recursive, O(n) time, O(n) space
// const linkedListFind = () => {
//   if (head === null) return false;
//   if (head.val === target) return true;
//   return linkedListFind(head.next, target);
// };
