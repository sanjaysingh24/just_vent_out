export const setLocalStorage = (key,value)=>{
    localStorage.setItem(key,JSON.stringify(value))
}

export const getLocalStorage = (key) => {
  if (typeof window === "undefined") return null;

  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch {
    return null;
  }
};

export const removeLocalStorage = (key)=>{
    localStorage.removeItem(key)
}