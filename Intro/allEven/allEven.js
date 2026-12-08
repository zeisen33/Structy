const allEven = (nums) => {
  for (let num of nums) {
    if (num % 2 !== 0) return false;
  }
  return true;
};
