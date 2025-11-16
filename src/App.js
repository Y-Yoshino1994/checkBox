import { useState } from "react";

const Sample = () => {
  const [animals, setAnimals] = useState([
    { label: "さる", num: 12, checked: true },
    { label: "犬", num: 7, checked: false },
    { label: "きじ", num: 50, checked: false },
    // { label: "さる", num: 12 },
    // { label: "犬", num: 7 },
    // { label: "きじ", num: 50 },
  ]);

  const onChange = (e) => {
    // checkedも定義していないが、持っていそう。
    // inputタグに持っている情報を保持している？
    console.log("e = " + e.target.checked);
    const newAnimals = animals.map((animal) => {
      const newAnimal = { ...animal };
      // console.log("e = " + JSON.stringify(e));
      console.log("newAnimal = " + JSON.stringify(newAnimal));

      // checkedの状態を更新する
      if (newAnimal.label === e.target.value) {
        newAnimal.checked = !newAnimal.checked;
      }
      // newAnimal.checked = animal.checked;
      return newAnimal;
    });
    setAnimals(newAnimals);
    console.log("animals = " + JSON.stringify(animals));
    console.log("newAnimals = " + JSON.stringify(newAnimals));
  };
  return (
    <div>
      {animals.map((animal) => {
        return (
          <div key={animal.label}>
            <input
              id={animal.label}
              type="checkbox"
              value={animal.label}
              checked={animal.checked}
              onChange={onChange}
            />
            <label htmlFor={animal.label}>
              {animal.label}: {animal.num}匹
            </label>
          </div>
        );
      })}
    </div>
  );
};

export default Sample;
