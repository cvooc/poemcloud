import { injectGlobal, css } from '@emotion/css'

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
        border: 1px solid #c45a65;
        background-color: #fff;
        color: #c45a65;
      }
    }
    #app {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .poem-content {
      border: 4px solid #c45a65;
      outline: #c45a65 dashed 1px;
      outline-offset: -8px;
      padding: 10px;
      margin: 10px 0;
      // width: 270px;
      display: inline-block;
    }
    ruby {
      box-sizing: border-box;

      width: 45px;
      font-size: 30px;
      line-height: 50px;
      font-weight: bolder;
      text-align: center;
      color: #333333;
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
      border: 1px solid #c45a65;
      background-color: #fff;
      color: #c45a65;
    }
  `,
  '#app': css`
    display: flex;
    justify-content: center;
    align-items: center;
  `,
  'poem-content': css`
    border: 4px solid #c45a65;
    outline: #c45a65 dashed 1px;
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
