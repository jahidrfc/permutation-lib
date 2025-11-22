export enum DATA_TYPE {
  ELEM = "ELEM",
  CHAR = "CHAR",
  INFINITE = "INFINITE",
}

export enum LIST_TYPE {
  COMPACT = "COMPACT",
  SPACED = "SPACED",
  LIST = "LIST",
  INDEXED = "INDEXED",
}

export enum RET_TYPE {
  LIST = "LIST",
  NONE = "NONE",
}

export interface IMap {
  [key: string]: number;
}

export type RES_TYPE = string[] | string[][] | number[][];
export type CALLBACK_PARAM = string | string[] | number[];
export type CALLBACK_RET = boolean | string | string[] | number[] | null;
export type CALLBACK_TYPE = (item: CALLBACK_PARAM) => CALLBACK_RET;

export interface IPermutation {
  chars: string | string[];
  len?: number;
  pad?: boolean;
  data_t?: DATA_TYPE;
  list_t?: LIST_TYPE;
  ret_t?: RET_TYPE;
  cb?: CALLBACK_TYPE;
  iv?: number[];
  niv?: boolean;
}

export interface IOffset extends IPermutation {
  offset: number;
}

export interface IShuffle {
  chars: string | string[];
  pad?: boolean;
  list_t?: LIST_TYPE;
  ret_t?: RET_TYPE;
  cb?: CALLBACK_TYPE;
}

export interface ISpaced {
  chars: string[];
  repl: string[];
  pad?: boolean;
  list_t?: LIST_TYPE;
  ret_t?: RET_TYPE;
  cb?: CALLBACK_TYPE;
}

export interface RetData {
  list: string[];
  map: IMap;
}

export const getPermutationMap = (res: string[]): IMap => {
  const pm: IMap = {};
  res.forEach((key, index) => {
    pm[key] = index;
  });
  return pm;
};

export const getPermutation = (data: IPermutation): RES_TYPE => {
  const defs: IPermutation = {
    chars: "",
    len: 0,
    pad: false,
    data_t: DATA_TYPE.ELEM,
    list_t: LIST_TYPE.COMPACT,
    ret_t: RET_TYPE.LIST,
    cb: (_item: CALLBACK_PARAM) => true,
    iv: [0],
  };
  data = { ...defs, ...data };

  const res: RES_TYPE = !data.niv
    ? data.list_t === LIST_TYPE.LIST
      ? data.pad
        ? [["", data.chars[0]]]
        : [[data.chars[0]]]
      : data.list_t === LIST_TYPE.INDEXED
      ? data.pad
        ? [[-1, 0]]
        : [[0]]
      : data.pad
      ? ["", data.chars[0]]
      : [data.chars[0]]
    : [];
  const graph: number[] = data.iv as number[];
  let iter = true;
  const lastCharsIndex = data.chars.length - 1;

  if (data.data_t === DATA_TYPE.INFINITE || (data.len as number) > 0) {
    ++(data.len as number);
    while (iter) {
      let lastGraphIndex = graph.length - 1;
      let fall = false;

      switch (graph[lastGraphIndex]) {
        case lastCharsIndex:
          let jump = true;
          let cd = lastGraphIndex - 1;
          while (jump) {
            if (cd < 0) {
              graph.unshift(0);
              cd = cd + 2;
              lastGraphIndex = lastGraphIndex + 2;
              for (let i = cd; i < lastGraphIndex; ++i) {
                graph[i] = 0;
              }
              jump = false;
            } else if (graph[cd] !== lastCharsIndex) {
              ++graph[cd];
              ++cd;
              ++lastGraphIndex;
              for (let i = cd; i < lastGraphIndex; ++i) {
                graph[i] = 0;
              }
              jump = false;
            }
            --cd;
          }
          fall = true;
        default:
          !fall && ++graph[lastGraphIndex];
          let item: CALLBACK_PARAM =
            data.list_t !== LIST_TYPE.INDEXED
              ? graph.map((value: number) => data.chars[value])
              : graph;
          if (
            data.list_t === LIST_TYPE.COMPACT ||
            data.list_t === LIST_TYPE.SPACED
          ) {
            item = item.join(data.list_t === LIST_TYPE.SPACED ? " " : "");
          }

          const call_ret: CALLBACK_RET = (data.cb as CALLBACK_TYPE)(item);
          if (data.ret_t === RET_TYPE.NONE) {
            if (call_ret === null) {
              iter = false;
            }
          } else {
            switch (call_ret) {
              case true:
                (res as any).push(item);
                break;
              case null:
                iter = false;
                break;
              case false:
                break;
              default:
                (res as any).push(call_ret);
                break;
            }
          }
          break;
      }

      switch (data.data_t) {
        case DATA_TYPE.CHAR:
          if (graph.length === data.len) {
            iter = false;
          }
          break;
        case DATA_TYPE.ELEM:
          if (res.length === data.len) {
            iter = false;
          }
          break;
        default:
          break;
      }
    }
  }

  return data.ret_t === RET_TYPE.LIST ? res : [];
};

export const getPermutationOffset = (data: IOffset) => {
  return getPermutation({
    chars: data.chars,
    len: data.len,
    pad: data.pad,
    data_t: data.data_t,
    list_t: data.list_t,
    ret_t: data.ret_t,
    cb: data.cb ? data.cb : (_item: CALLBACK_PARAM) => true,
    iv: new Array(data.offset).fill(0),
    niv: false,
  });
};

export const shuffleStructured = (data: IShuffle): RES_TYPE => {
  return getPermutation({
    chars: data.chars,
    len: data.chars.length,
    pad: data.pad,
    data_t: DATA_TYPE.CHAR,
    list_t: data.list_t,
    ret_t: data.ret_t,
    cb: data.cb ? data.cb : (_item: CALLBACK_PARAM) => true,
    iv: new Array(data.chars.length - 1).fill(data.chars.length - 1),
    niv: true,
  });
};

export const fillBlankSpaced = (data: ISpaced): RES_TYPE => {
  const blanks: number[] = data.chars.reduce(
    (previousValue: number[], currentValue: string, currentIndex: number) => {
      if (currentValue.length === 0) {
        previousValue.push(currentIndex);
      }
      return previousValue;
    },
    []
  );
  const blanksLen: number = blanks.length;
  const nchars: string[] | number[] =
    data.list_t === LIST_TYPE.INDEXED
      ? data.chars.map((_value: string, index: number) => index)
      : data.chars;

  return getPermutation({
    chars: data.repl,
    len: blanksLen,
    pad: data.pad,
    data_t: DATA_TYPE.CHAR,
    list_t:
      data.list_t !== LIST_TYPE.INDEXED ? LIST_TYPE.LIST : LIST_TYPE.INDEXED,
    ret_t: data.ret_t,
    cb: data.cb
      ? (item: CALLBACK_PARAM) => {
          let chars: string | string[] | number[] = [...(nchars as any)];
          for (let i = 0; i < blanksLen; ++i) {
            chars[blanks[i]] = item[i];
          }
          switch (data.list_t) {
            case LIST_TYPE.COMPACT:
              chars = chars.join("");
              break;
            case LIST_TYPE.SPACED:
              chars = chars.join(" ");
            default:
              break;
          }
          return (data.cb as CALLBACK_TYPE)(chars);
        }
      : (item: CALLBACK_PARAM) => {
          let chars: string | string[] | number[] = [...(nchars as any)];
          for (let i = 0; i < blanksLen; ++i) {
            chars[blanks[i]] = item[i];
          }
          switch (data.list_t) {
            case LIST_TYPE.COMPACT:
              chars = chars.join("");
              break;
            case LIST_TYPE.SPACED:
              chars = chars.join(" ");
            default:
              break;
          }
          return chars;
        },
    iv: new Array(blanksLen - 1).fill(data.repl.length - 1),
    niv: true,
  });
};
