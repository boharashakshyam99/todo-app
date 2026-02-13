export const setData = (data) => {
  localStorage.setItem("add", JSON.stringify(data));
};
// export const getData = () => {
//   const data = localStorage.getItem("add");
//   console.log(data);
//   return data ? JSON.parse(data) : [];
// };
export const getData = () => {
  const data = localStorage.getItem("add");
  console.log(data);
  return data ? JSON.parse(data) : [];
};
