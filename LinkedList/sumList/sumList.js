const sumList = () => {
      let sum = 0;
  while (head !== null) {
    sum += head.val;
    head = head.next;
  }
  return sum;
};

// Recursive, O(n) time, O(n) space
// const sumList = () => {
//       if (head === null) return 0;
//   return head.val + sumList(head.next);
// };