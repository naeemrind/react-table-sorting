import expenses from "./Data";
import useSort from "./useSort";

const App = () => {
  const { sorted, sort, key, asc } = useSort(expenses);

  const SortIcon = ({ active, asc }) => {
    return (
      <span className={`ml-2 text-md ${active ? "opacity-40" : "opacity-80"} `}>
        {active ? (asc ? "▲" : "▼") : "↕"}
      </span>
    );
  };
  return (
    <>
      <div className="p-4">
        <h1 className="font-bold text-2xl mb-4 text-center">Expenses</h1>
        <table className="w-auto mx-auto">
          <thead>
            <tr>
              <th onClick={() => sort("name")}>
                Name <SortIcon active={key === "name"} asc={asc} />
              </th>
              <th onClick={() => sort("amount")}>
                Amount <SortIcon active={key === "amount"} asc={asc} />
              </th>
              <th onClick={() => sort("date")}>
                Date <SortIcon active={key === "date"} asc={asc} />
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>$ {item.amount}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default App;
