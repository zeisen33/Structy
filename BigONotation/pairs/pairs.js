const pairs = () => {  
  let arr = [];
  for (let i = 0; i < elements.length; i++) {
    for (let j = i + 1; j < elements.length; j++) {
      if (j <= i) continue;
      arr.push([elements[i], elements[j]])
    }
  }
  return arr;
};
