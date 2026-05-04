import StudentRecords from "./compontes/StudentRecords"

const App = () => {
  const stdRecords = [
    {id: 1, name: "Felicien", age: 20, email: "felicien@gmail.com"},
    {id: 2, name: "Mucyo", age: 25, email: "mucyo@gmail.com"},
    {id: 3, name: "Kevin", age: 18, email: "kevin@gmail.com"},
    {id: 4, name: "Justin", age: 12, email: "justin@gmail.com"},
    {id: 5, name: "Breze", age: 20, email: "breze@gmail.com"},
    {id: 6, name: "Jinman", age: 19, email: "jinman@gmail.com"}
  ]
  return (
    <div className="py-4">
      <StudentRecords data={stdRecords} />
    </div>
  )
}

export default App