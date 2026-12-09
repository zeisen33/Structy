const anagrams = () => {
      let map = {};
  for (let lett of s1) {
    if (!map[lett]) map[lett] = 0;
    map[lett]++
  }
  for (let lett2 of s2) {
    if (!map[lett2] || map[lett2] === 0) return false;
    map[lett2]--;
  }
  for (let key in map) {
    if (map[key] !== 0) return false;
  }
  return true;
};
