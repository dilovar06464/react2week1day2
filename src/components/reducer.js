export function reducer(state, action) {
  switch (action.type) {
    case "setOpen":
      return { ...state, open: state.open ? false : true };
    case "setAdd":
      return { ...state, add: action.payload };
    case "addUser":
      return {
        ...state,
        todo: [...state.todo, { id: Date.now(), name: state.add }],
        open: false,
      };
    case "Delete":
      return {
        ...state,
        todo: state.todo.filter((el) => el.id != action.payload),
      };
    default:
      return state;
  }
}
