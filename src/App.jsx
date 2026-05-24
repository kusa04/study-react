import { useState } from 'react';
import { ColorfulMessage } from './components/ColorfulMessage';

// コンポーネント化するのは関数
export const App = () => {
  // useState()をはじめとしたhookは関数コンポーネントの一番上でしか宣言できない。
  const [num, setNum] = useState(0); // ()の中身はnumの初期値
  // state（状態）を持たせる仕組みがuseState
  // num = その値が入る変数。初期値は0
  // setNum = numを更新するための関数。自由に命名できるが、set<変数名>の形が監修としてある。
  const onClickButton = () => {
    // setNum(num + 1); // ボタンが押されるたびにカウントアップしていくような仕組み
    // 先頭にnum+1を書くと３ずつ増えるようになる
    setNum((prev) => prev + 1); // こうすると2行書くと２ずつカウントアップされる
    setNum((prev) => prev + 1);
    // setNum(num + 1); // ボタンが押されるたびにカウントアップしていくような仕組み

    // setNum(num + 1); // こいつを3行目の処理として有効にすると１ずつしか増えない
    // reason: prevに対して行った処理をnum + 1が上書きしてしまうから。
    // prev + 1の時もnum+1の時もnumの初期値は0（スナップショット）
    // 末尾に存在することで、prevで更新された値もnum+1によって上書きされる
    // ＝>１ずつのカウントアップになる
  };
  return (
    <>
      <h1 style={{ color: 'red' }}>こんにちは</h1>
      <ColorfulMessage color="blue">お元気ですか？</ColorfulMessage>
      <ColorfulMessage color="red">元気です！！！</ColorfulMessage>
      <button onClick={onClickButton}>カウントアップ</button>
      <p>{num}</p>
    </>
  );
};
