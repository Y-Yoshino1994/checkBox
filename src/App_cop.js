import logo from "./logo.svg";
import "./App.css";
import React, { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);
//   const emojis = ["😀", "😃", "😄", "😁", "😆", "😅", "😂", "🤣", "😊", "😇"];
//   const currentEmoji = emojis[count % emojis.length];

//   return (
//     <div className="App">
//       <header className="App-header">
//         <div className="emoji">{currentEmoji}</div>
//         <p>You clicked {count} times</p>
//         <p>count % emojis.length: {count % emojis.length}</p>
//         <button onClick={() => setCount(count + 1)}>Click me</button>
//       </header>
//     </div>
//   );
// }

// export default App;

//checkboxのvalueリスト
const checkLists = [
  "パン",
  "おにぎり",
  "焼き肉",
  "ラーメン",
  "たこ焼き",
  "アイスクリーム",
];

const CheckBoxList = () => {
  //checkedItemsは初期値を空のオブジェクトにする
  const [checkedItems, setCheckedItems] = useState({});

  // useEffect(() => {
  //   //checkedItemsが空では無い場合、送信ボタンを表示させる
  //   Object.keys(checkedItems).length && setIsBtnHide(false);
  //   //すべてのcheckedItemの値がfalseの場合に送信ボタンを表示させる
  //   setTimeout(() => {
  //     if (
  //       Object.values(checkedItems).every((checkedItem) => {
  //         return checkedItem === false;
  //       })
  //     ) {
  //       setIsBtnHide(true);
  //     }
  //   }, 100);
  // }, [checkedItems]);

  const handleChange = (e) => {
    console.log("e.checked:", e.target.checked);

    // checkedItemsのstateをセット
    // e.target.checkedで現在のチェック状態を取得できる。
    // 下記の記述でcheckdItems.
    setCheckedItems({
      ...checkedItems,
      [e.target.id]: "idupdate",
      [e.target.checked]: e.target.checked,
    });
    console.log("checkedItems:", checkedItems);
  };

  // //checkboxコンポーネント
  // const CheckBox = ({ id, value, checked, onChange }) => {
  //   console.log("checked:", checked);

  //   return (
  //     <input
  //       id={id}
  //       type="checkbox"
  //       name="inputNames"
  //       checked={checked}
  //       onChange={onChange}
  //       value={value}
  //     />
  //   );
  // };

  return (
    <>
      <h2>チェックボックス</h2>
      <form>
        {/* checkListsをマップで処理。index番号も取得 */}
        <th>
          <tr>
            <td>
              <input
                id="iddesu"
                type="checkbox"
                name="inputNames"
                checked={checkedItems.target.checked}
                onChange={handleChange}
                // value={value}
              />
            </td>
          </tr>
          <tr>
            <td>
              <input id="textdesu" type="text" />
            </td>
          </tr>
        </th>
      </form>
    </>
  );
};

export default CheckBoxList;
