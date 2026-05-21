import { createContext, useReducer } from "react";

const ExpenseContext = createContext();

const initialState = {
  expenses: [],
};

const expenseReducer = (state, action) => {
  switch (action.type) {
    case "ADD_EXPENSE": {
      const payload = { ...action.payload };
      if (!payload.id) {
        payload.id = `${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      }
      return {
        ...state,
        expenses: [...state.expenses, payload],
      };
    }
    case "REMOVE_EXPENSE": {
      const id = action.payload;
      return {
        ...state,
        expenses: state.expenses.filter((e) => e.id !== id),
      };
    }
    default:
      return state;
  }
};

const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  const addExpense = (expense) => {
    dispatch({ type: "ADD_EXPENSE", payload: expense });
  };

  const removeExpense = (id) => {
    dispatch({ type: "REMOVE_EXPENSE", payload: id });
  };

  return (
    <ExpenseContext.Provider value={{ ...state, addExpense, removeExpense }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export { ExpenseContext, ExpenseProvider };