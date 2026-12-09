// const getNodeValue = (head, index) => {
//   let i = 0;
//   while (head !== null) {
//     if (i === index) return head.val;
//     head = head.next;
//     i++;
//   }
//   return null;
// };

const getNodeValue = (head, index) => {
  return getNodeValueRec(head, index, 0);
};

const getNodeValueRec = (head, index, i) => {
  if (head === null) return null;
  if (i === index) return head.val;
  return getNodeValueRec(head.next, index, ++i);
}