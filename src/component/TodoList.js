import React, { useState } from "react";

function TodoList() {
  const [list, setList] = useState([]);
  const [text, setText] = useState("");

  const addItem = () => {
    if (text.trim() === "") return;
    setList([...list, text]);
    setText("");
  };

  const removeItem = (i) => {
    setList(list.filter((_, index) => index !== i));
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Nhập công việc"
      />
      <button onClick={addItem}>Thêm</button>
      <ul>
        {list.map((item, i) => (
          <li key={i}>
            {item} <button onClick={() => removeItem(i)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
