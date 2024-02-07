<template>
  <main>
    <div class="poem-id" :title="params.poemId">{{ params.poemId }}</div>
    <div>
      <button :disabled="params.hasIntervalTask" @click="random">随机一首</button>
      <button :disabled="params.hasIntervalTask" @click="start">开始</button>
      <button type="normal" @click="end">暂停</button>
      <button :disabled="params.hasIntervalTask" @click="lastPoem">上一首</button>
      <button :disabled="params.hasIntervalTask" @click="nextPoem">下一首</button>
      <button :disabled="params.hasIntervalTask" type="normal" @click="copyPoemId">复制编号</button>
      <button :disabled="params.hasIntervalTask" type="normal" @click="selectHomophone">调整同音字</button>
      <button :disabled="params.hasIntervalTask" type="normal" @click="calcPoemId">查询编号</button>
    </div>

    <div class="poem-content">
      <template v-for="(item, i) in alist.poem" :key="i">
        <template v-if="params.isSelectHomophone">
          <ruby :data-select-homophone="params.isSelectHomophone">
            <select :value="item.word" @change="e => selectChar(e, i)">
              <template v-for="(homophone, j) in item.homophone" :key="j">
                <option :value="homophone.word">{{ homophone.word }}</option>
              </template>
            </select>
            <rt>{{ item.pinyin }}</rt>
          </ruby>
        </template>
        <template v-else>
          <ruby :data-select-homophone="params.isSelectHomophone">
            {{ item.word }}
            <rt>{{ item.pinyin }}</rt>
          </ruby>
        </template>
        <br v-if="['，', '。', '；', '”'].includes(item.word)" />
      </template>
    </div>
  </main>
</template>
<script setup lang="ts">
import { ref } from 'vue'
// import wasm from '../wasm/pkg/wasm'
import WasmInit, { send_obj_to_js, calc, load_word_data_json_str } from '../wasm/pkg/wasm'
const init = async () => {
  const wasmInstance = await WasmInit()
  console.log(wasmInstance)
  const startDate = new Date().getTime()
  const str = await calc()
  const endDate = new Date().getTime()
  console.log(`耗时: ${endDate - startDate}ms = ${str}`)

  console.log(send_obj_to_js('ffff测试'))
  console.log(load_word_data_json_str())
}
init()

const queryParams = new URLSearchParams(location.search)
const params = ref<{ poemId: string; hasIntervalTask: boolean; isSelectHomophone: boolean }>({
  poemId: queryParams.get('id') || '0',
  hasIntervalTask: false,
  isSelectHomophone: false
})
const alist = ref<{ poem: any[] }>({ poem: [] })
const random = () => {}
const start = () => {}
const end = () => {}
const lastPoem = () => {}
const nextPoem = () => {}
const copyPoemId = () => {}
const selectHomophone = () => {}
const calcPoemId = () => {}
const selectChar = () => {}

interface PoemDatabase {
  [key: string]: { pinyinLetter: string; pinyin: string; word: string }[]
}
</script>
<style lang="scss" scoped></style>
