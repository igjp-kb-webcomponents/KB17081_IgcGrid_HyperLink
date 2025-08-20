import { html } from "lit-html";
import "./style.css";
import "igniteui-webcomponents/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/themes/light/bootstrap.css";
import "@infragistics/igniteui-webcomponents-grids/grids/combined.js";

import { IgcGridComponent, IgcColumnComponent, type IgcCellTemplateContext } from "@infragistics/igniteui-webcomponents-grids/grids";

export const sampleData = [
  {
    id: 1,
    name: "Ignite UI for React",
    url: "https://jp.infragistics.com/products/ignite-ui-react",
  },
  {
    id: 2,
    name: "Ignite UI for Angular",
    url: "https://jp.infragistics.com/products/ignite-ui-angular",
  },
  {
    id: 3,
    name: "Ignite UI for Blazor",
    url: "https://jp.infragistics.com/products/ignite-ui-blazor",
  },
  {
    id: 4,
    name: "Ignite UI for Web Components",
    url: "https://jp.infragistics.com/products/ignite-ui-web-components",
  },
];

const grid = document.querySelector("#grid1") as IgcGridComponent;
grid.data = sampleData;

// Grid 内の "urlTemplate" 列を取得
const urlColumn = document.getElementById("urlTemplate") as IgcColumnComponent;

// url 列のセルに対して、カスタム描画用のテンプレートを定義
urlColumn.bodyTemplate = (ctx: IgcCellTemplateContext) => {
  // ctx.cell.value には、url フィールドの値（実際の URL）が入る
  const value = ctx.cell.value;

  // ctx.cell.row.data.name で、その行の製品名を取得できる
  const name = ctx.cell.row.data.name;

  // <a> タグを返すことで、セル内をリンクとしてレンダリング
  // - href に URL を設定
  // - target="_blank" により新しいタブで開く
  // - title 属性に製品名を含めることで、マウスオーバー時にツールチップを表示
  // - 表示テキストは URL 自体を表示
  return html`<a href="${value}" target="_blank" title="${name}'s URL">${value}</a>`;
};
