import { injectGlobal, css } from '@emotion/css'
const themeColor = '#c45a65'
const _injectGlobalStyles = () => {
  // eslint-disable-next-line no-unused-expressions
  injectGlobal`
    :root {
      font-family: STKaiti, Inter, Avenir, Helvetica, Arial, sans-serif;
      font-size: 16px;
      line-height: 24px;
      color-scheme: light dark;
      background-image: linear-gradient(90deg, rgba(50, 0, 0, 0.04) 3%, rgba(0, 0, 0, 0) 3%), linear-gradient(360deg, rgba(50, 0, 0, 0.04) 3%, rgba(0, 0, 0, 0) 3%);
      background-size: 20px 20px;
      background-position: center center;
    }

    button {
      font-family: STKaiti, Inter, Avenir, Helvetica, Arial, sans-serif;
      box-sizing: border-box;
      display: inline-block;
      margin-bottom: 4px;
      font-size: 14px;
      font-weight: 400;
      height: 32px;
      line-height: 1.5;
      white-space: nowrap;
      padding: 0 15px;
      background-image: none;
      text-align: center;
      vertical-align: middle;
      cursor: pointer;
      text-transform: none;
      overflow: visible;
      outline: 0;
      transition: all 0.3s ease-in-out;
      background-color: #94232d;
      color: #fff;
      border: 1px solid #94232d;
      &:hover {
        opacity: 0.7;
      }
      &[type='normal'] {
        border: 1px solid ${themeColor};
        background-color: #fff;
        color: ${themeColor};
      }
      &:disabled {
        border: 1px solid #dcdfe6;
        cursor: not-allowed;
        background-color: #f5f7fa;
        color: #c0c4cc;
      }
    }
    #app {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .poem-id {
      border: 4px solid ${themeColor};
      outline: ${themeColor} dashed 1px;
      outline-offset: -8px;
      padding: 10px;
      margin: 10px auto;
      width: 80vw;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
    .poem-content {
      border: 4px solid ${themeColor};
      outline: ${themeColor} dashed 1px;
      outline-offset: -8px;
      padding: 10px;
      margin: 10px auto;
      width: 80vw;
      // width: 270px;
      // display: inline-block;
    }
    ruby {
      box-sizing: border-box;
      ${'' /* width: 45px; */}
      font-size: 30px;
      line-height: 50px;
      font-weight: bolder;
      text-align: center;
      color: #333333;
      border: 1px solid transparent;
      &[data-select-homophone='true'] {
        border: 1px dashed ${themeColor};
      }
      select {
        all: inherit;
        border: none;
        outline: none;
        appearance: none;
        line-height: initial;
        box-sizing: inherit;
      }
    }
  `
}
const styles = {
  ':root': css`
    font-family: STKaiti, Inter, Avenir, Helvetica, Arial, sans-serif;
    font-size: 16px;
    line-height: 24px;
    color-scheme: light dark;
    background-image: linear-gradient(90deg, rgba(50, 0, 0, 0.04) 3%, rgba(0, 0, 0, 0) 3%), linear-gradient(360deg, rgba(50, 0, 0, 0.04) 3%, rgba(0, 0, 0, 0) 3%);
    background-size: 20px 20px;
    background-position: center center;
  `,
  button: css`
    font-family: STKaiti, Inter, Avenir, Helvetica, Arial, sans-serif;
    box-sizing: border-box;
    display: inline-block;
    font-size: 14px;
    font-weight: 400;
    height: 32px;
    line-height: 1.5;
    white-space: nowrap;
    padding: 0 15px;
    background-image: none;
    text-align: center;
    vertical-align: middle;
    cursor: pointer;
    text-transform: none;
    overflow: visible;
    outline: 0;
    transition: all 0.3s ease-in-out;
    background-color: #94232d;
    color: #fff;
    border: 1px solid #94232d;
    &:hover {
      opacity: 0.7;
    }
    &[type='normal'] {
      border: 1px solid ${themeColor};
      background-color: #fff;
      color: ${themeColor};
    }
  `,
  '#app': css`
    display: flex;
    justify-content: center;
    align-items: center;
  `,
  'poem-content': css`
    border: 4px solid ${themeColor};
    outline: ${themeColor} dashed 1px;
    outline-offset: -8px;
    padding: 10px;
    margin: 10px 0;
    // width: 270px;
    display: inline-block;
  `,
  ruby: css`
    box-sizing: border-box;
    width: 45px;
    font-size: 30px;
    line-height: 50px;
    font-weight: bolder;
    text-align: center;
    color: #333333;
  `
}

export default {
  styles: styles,
  injectGlobalStyles: _injectGlobalStyles
}
