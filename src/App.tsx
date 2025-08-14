import "./App.css";
import DynamicForm from "@/views/dynamic--form";

function App() {

  return (
    <>
      <main className="bg-background p-8 min-h-screen">
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 font-bold text-3xl text-center">
            Dynamic Parent-Child Form
          </h1>
          <DynamicForm />
        </div>
      </main>
    </>
  );
}

export default App;
