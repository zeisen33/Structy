const intersection = () => {
      let union = [];
  let map = {};
  for (let el1 of a) {
    if (!map[el1]) map[el1] = 0;
    map[el1]++;
  }
  for (let el2 of b) {
    if (map[el2] > 0) union.push(el2);
  }
  return union;
};
