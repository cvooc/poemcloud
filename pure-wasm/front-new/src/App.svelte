<script lang="ts">
  import { onMount } from 'svelte'
  import { wasm_revert, wasm_transfer } from './lib/pkg/poemcloud_core'
  import BigNumber from 'bignumber.js'

  interface PoemWordJs {
    word: string
    pinyin: string
    pinyin_letter: string
  }

  interface PoemItem {
    word: string
    pinyin: string
    pinyin_letter: string
    homophone: PoemWordJs[]
  }

  const params = new URLSearchParams(location.search)
  let poemId = $state(params.get('id') || '0')
  let poemList = $state<PoemItem[]>([])
  let countNum = $state<BigNumber>(new BigNumber('0'))
  let hasIntervalTask = $state(false)
  let isSelectHomophone = $state(false)
  let intervalTask: ReturnType<typeof setInterval> | null = null

  function randomString(len: number): string {
    const chars = '0123456789'
    let result = ''
    for (let i = 0; i < len; i++) {
      result += chars[Math.floor(Math.random() * chars.length)]
    }
    return result
  }

  function getPoem(num: string) {
    countNum = new BigNumber(num.split('-')[0])
    setPoemId(num)
    try {
      const jsonStr = wasm_transfer(num)
      poemList = JSON.parse(jsonStr)
    } catch (e) {
      console.error('transfer error:', e)
      poemList = []
    }
  }

  function setPoemId(id: string) {
    poemId = id
    window.history.pushState({}, '', '?id=' + id)
  }

  function copyPoemId() {
    navigator.clipboard.writeText(poemId).then(() => {
      showToast('复制成功')
    })
  }

  function showToast(msg: string) {
    const el = document.createElement('div')
    el.className = 'toast'
    el.textContent = msg
    document.body.appendChild(el)
    setTimeout(() => el.remove(), 2000)
  }

  function lastPoem() {
    getPoem(countNum.minus(1).toFixed())
  }

  function nextPoem() {
    getPoem(countNum.plus(1).toFixed())
  }

  function random() {
    const r = randomString(Math.floor(Math.random() * 1000 + 1))
    getPoem(new BigNumber(r).toFixed())
  }

  function start() {
    if (!intervalTask) {
      intervalTask = setInterval(() => {
        const r = randomString(30)
        getPoem(new BigNumber(r).toFixed())
      }, 100)
      hasIntervalTask = true
    }
  }

  function end() {
    if (intervalTask) {
      clearInterval(intervalTask)
      intervalTask = null
      hasIntervalTask = false
    }
  }

  function toggleSelectHomophone() {
    isSelectHomophone = !isSelectHomophone
  }

  function calcPoemId() {
    const poem = prompt('请填入需要查询的诗词:')
    if (poem) {
      const id = wasm_revert(poem)
      getPoem(id)
    }
  }

  function selectChar(e: Event, index: number) {
    const target = e.target as HTMLSelectElement
    const newWord = target.value
    const newPoem = poemList.map((item, i) => i === index ? newWord : item.word).join('')
    const newId = wasm_revert(newPoem)
    getPoem(newId)
  }

  onMount(() => {
    getPoem(poemId)
  })
</script>

<main>
  <div class="poem-id" title={poemId}>{poemId}</div>
  <div class="controls">
    <button onclick={random} disabled={hasIntervalTask}>随机一首</button>
    <button onclick={start} disabled={hasIntervalTask}>开始</button>
    <button onclick={end}>暂停</button>
    <button onclick={lastPoem} disabled={hasIntervalTask}>上一首</button>
    <button onclick={nextPoem} disabled={hasIntervalTask}>下一首</button>
    <button onclick={copyPoemId} disabled={hasIntervalTask}>复制编号</button>
    <button onclick={toggleSelectHomophone} disabled={hasIntervalTask}>调整同音字</button>
    <button onclick={calcPoemId} disabled={hasIntervalTask}>查询编号</button>
  </div>

  <div class="poem-content">
    {#each poemList as item, i}
      {#if isSelectHomophone}
        <ruby>
          <select value={item.word} onchange={(e) => selectChar(e, i)}>
            {#each item.homophone as hm}
              <option value={hm.word}>{hm.word}</option>
            {/each}
          </select>
          <rt>{item.pinyin}</rt>
        </ruby>
      {:else}
        <ruby>
          {item.word}
          <rt>{item.pinyin}</rt>
        </ruby>
      {/if}
      {#if ['，', '。', '；', '"'].includes(item.word)}
        <br />
      {/if}
    {/each}
  </div>
</main>

<style>
  :global(body) {
    font-family: 'Noto Serif SC', serif;
    background: #faf8f5;
    margin: 0;
    padding: 20px;
    font-size: 18px;
    line-height: 2;
  }

  main {
    max-width: 800px;
    margin: 0 auto;
  }

  .poem-id {
    text-align: center;
    font-size: 12px;
    color: #999;
    margin-bottom: 16px;
    word-break: break-all;
    cursor: pointer;
  }

  .controls {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    justify-content: center;
    margin-bottom: 24px;
  }

  button {
    padding: 8px 16px;
    font-size: 14px;
    border: 1px solid #ddd;
    background: #fff;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
  }

  button:hover:not(:disabled) {
    background: #f0f0f0;
    border-color: #ccc;
  }

  button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .poem-content {
    text-align: justify;
    line-height: 2.8;
    font-size: 22px;
  }

  ruby {
    ruby-position: over;
  }

  rt {
    font-size: 11px;
    color: #888;
    font-family: sans-serif;
    font-weight: normal;
  }

  select {
    font-family: inherit;
    font-size: inherit;
    border: 1px dashed #ccc;
    background: #fffef0;
    padding: 2px 4px;
    cursor: pointer;
  }

  br {
    display: block;
    content: '';
    margin-top: 8px;
  }

  :global(.toast) {
    position: fixed;
    top: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0,0,0,0.75);
    color: #fff;
    padding: 10px 20px;
    border-radius: 20px;
    font-size: 14px;
    z-index: 9999;
  }
</style>
