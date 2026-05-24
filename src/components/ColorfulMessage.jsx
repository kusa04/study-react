// export const ColorfulMessage = (props) => {
export const ColorfulMessage = ({ color, children }) => {
  // propsの分割代入を引数の段階でもできる
  // 分割代入：中身を個別に変数に割り当てる。
  // const { color, children } = props;
  // 引数としてpropsを受け取る
  const contentStyle = {
    // color: props.color, // colorを渡す
    // color: color,
    color, // プロパティのkey:valueが同一名なら省略できる
    fontsize: '18px',
  };

  return <p style={contentStyle}>{children}</p>;
  {
    /* App.jsxで
    <ColorfulMessage color="blue">お元気ですか？</ColorfulMessage> 
    と渡した部分がchildrenで受け取れる。
    →なんでchildrenなんだろう？
    
  [A]開始タグと閉じタグの「間」に置かれたものは、
    DOMの用語で「子（children）」です。
    Reactはこの位置に書かれた内容を自動的に 
    props.children というプロパティに格納します。
    */
  }
};
