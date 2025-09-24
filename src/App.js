import TodoList from "./component/TodoList";
import ColorPicker from "./component/ColorPicker";
import Cart from "./component/Cart";
import LikeDislikeDemo from "./component/LikeDislikeDemo";
import QuizApp from "./component/QuizApp";



function App() {
  return (
    <div>
      <h2>Bài thực hành ReactJS</h2>

      <h3>Bài 1: To-do List</h3>
      <TodoList />

      <h3>Bài 2: Color Picker</h3>
      <ColorPicker />

      <h3>Bài 3: Giỏ hàng</h3>
      <Cart />

      <h3>Bài 4: Like / Dislike</h3>
      <LikeDislikeDemo />

      <h3>Bài 5: Quiz App</h3>
      <QuizApp />
    </div>
  );
}

export default App;
