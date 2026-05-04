import { createServer } from 'http';

const tasks = [
  { id: 1, title: "Complete my homework", completed: true },
  { id: 2, title: "Sleep at 10:40 PM", completed: true },
  { id: 3, title: "Wake, make bed and go to school", completed: true },
  { id: 4, title: "Complete my homework", completed: false },
  { id: 5, title: "Return home", completed: false },
]

const server = createServer((req, res) => {
  // Manual routing for a GET endpoint
  if (req.url === "/tasks" && req.method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(tasks));
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(3000, ()=>{
    console.log(`Server is on: http://localhost:3000/tasks`)
});
