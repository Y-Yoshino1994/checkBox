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
  //ひとつでもcheckedになっている場合にのみ送信ボタンを表示させたいので、全体のStateを監視する
  const [isBtnHide, setIsBtnHide] = useState(true);

  useEffect(() => {
    //checkedItemsが空では無い場合、送信ボタンを表示させる
    Object.keys(checkedItems).length && setIsBtnHide(false);
    //すべてのcheckedItemの値がfalseの場合に送信ボタンを表示させる
    setTimeout(() => {
      if (
        Object.values(checkedItems).every((checkedItem) => {
          return checkedItem === false;
        })
      ) {
        setIsBtnHide(true);
      }
    }, 100);
  }, [checkedItems]);

  const handleChange = (e) => {
    checkedItems.set(e.target.id, e.target.checked);
    setCheckedItems(new Map(checkedItems));
    console.log("checkedItems: ", checkedItems);
  };

  // const handleChange = (e) => {
  //   //checkedItemsのstateをセット
  //   setCheckedItems({
  //     ...checkedItems,
  //     [e.target.id]: e.target.checked,
  //   });
  //   console.log("checkedItems:", JSON.stringify(checkedItems));
  // };

  const dataSendBtn = (e) => {
    //既定のイベントをキャンセルさせる
    e.preventDefault();
    //送信ボタンを押したタイミングで、checkedItemsオブジェクトのvalueがtrueのkeyのみを配列にしてconsoleに表示させる
    const dataPushArray = Object.entries(checkedItems).reduce(
      (pre, [key, value]) => {
        value && pre.push(key);
        return pre;
      },
      []
    );
    console.log("dataPushArray:", dataPushArray);
  };

  //checkboxコンポーネント
  const CheckBox = ({ id, value, checked, onChange }) => {
    console.log("checked:", checked);

    return (
      <input
        id={id}
        type="checkbox"
        name="inputNames"
        checked={checked}
        onChange={onChange}
        value={value}
      />
    );
  };

  return (
    <>
      <h2>好きな食べ物</h2>
      <form>
        {/* checkListsをマップで処理。index番号も取得 */}
        {/* ここのreturnではinputタグを返却 */}
        {checkLists.map((item, index) => {
          // console.log("item:", item);
          // console.log("index:", index);
          // console.log("checkedItems[item.id]:", checkedItems[item.id]);

          index = index + 1;
          return (
            <label htmlFor={`id_${index}`} key={`key_${index}`}>
              <CheckBox
                id={`id_${index}`}
                value={item}
                onChange={handleChange}
                checked={checkedItems[item.id]}
              />
              {item}
            </label>
          );
        })}
        {/* checkedがない場合には送信ボタンを表示させない */}
        {!isBtnHide && (
          <button onClick={dataSendBtn}>アンケート送信ボタン</button>
        )}
      </form>
    </>
  );
};

export default CheckBoxList;
