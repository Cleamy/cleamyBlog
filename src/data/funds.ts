// 基金观察清单：代码 + 类型标签。名称与净值以接口返回为准。
export interface Fund {
  code: string;
  type: string;
}

export const funds: Fund[] = [
  { code: '005827', type: '偏股混合' },
  { code: '007119', type: '偏股混合' },
  { code: '000001', type: '偏股混合' },
  { code: '519068', type: '偏股混合' },
  { code: '003095', type: '偏股混合' },
  { code: '002190', type: '偏股混合' },
  { code: '000751', type: '股票' },
  { code: '161725', type: '指数' },
  { code: '110020', type: '指数' },
  { code: '000311', type: '指数' },
  { code: '001594', type: '指数' },
  { code: '110011', type: 'QDII' },
  { code: '006327', type: 'QDII' },
  { code: '270042', type: 'QDII' },
  { code: '004243', type: 'QDII' },
  { code: '000032', type: '债券' },
  { code: '000147', type: '债券' },
  { code: '000198', type: '货币' },
];
