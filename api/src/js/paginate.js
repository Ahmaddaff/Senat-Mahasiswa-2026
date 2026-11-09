// Paginasi List — implementasi JavaScript

export function paginate(...args) {
  const [items,page,size]=args; return items.slice(page*size,(page+1)*size);
}
