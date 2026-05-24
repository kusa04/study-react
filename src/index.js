import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react'; // strictmodeはより厳しいルール
import { App } from './App';
// reactアプリの描画先（表示する場所）
const rootElement = document.getElementById('root');
// 仮想domと実際のdomを同期する
const root = createRoot(rootElement);
/*
createRoot() を使うと、ただの HTML 要素が React の管理下に置かれた特別な存在
  になります。これを root という変数で覚えておきます。
*/

root.render(
  // 関数で定義したものをhtmlに組み込む
  <StrictMode>
    <App /> {/* Appのコンポーネントを切り出した */}
  </StrictMode>,
);
