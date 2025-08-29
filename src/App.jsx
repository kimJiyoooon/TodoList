import { useState } from 'react';
import './App.css';
import backgroundimg from './assets/image.png';

function Todo({ item, deleteItem }) {

  return (
    <div className="onerow">
      <div className="todo-item">
        <span>{item.text}</span>
        <button className="delete-button" onClick={() => deleteItem(item.key)}>X</button>
      </div>
    </div>
  );
}

function Additem({ items, setItems }) {
  const [inputText, setInputText] = useState("");

  function handleAddItem() {
    if (inputText.trim().length === 0) return null;
    const newItem = {
      key: items.length > 0 ? items[items.length - 1].key + 1 : 1,
      text: inputText
    };
    setItems([...items, newItem]);
    setInputText("");
  }

  return (
    <div>
      <div className="plus-item">
        <input
          className="plus-input"
          type="text"
          placeholder="할 일을 입력하세요"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
        <button className="add-button" onClick={handleAddItem}> + </button>
      </div>
    </div>
  );
}

function App() {

  const [items, setItems] = useState([
    { key: 1, text: "리액트 하기" },
    { key: 2, text: "영어 공부 하기 " },
    { key: 3, text: "집 가기" }
  ]);

  function deleteItem(key) {
    setItems(items.filter(item => item.key !== key));
  }

  return (
    <>
      <div className="contents" >
        <img className="background-image" src={backgroundimg} alt="Background" />
        <h1 className="title">Todo List</h1>
        <div>
          <div className="area">
            {items.map(item => (
              <Todo key={item.key} item={item} deleteItem={deleteItem} />
            ))}
          </div>
          <div className="enterarea">
            <Additem items={items} setItems={setItems} />
          </div>
        </div>

      </div>
    </>
  );
}

export default App;
