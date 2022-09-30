<script>
    import poemConvertion from "../lib/poemConvertion";
    const convertionPy = new poemConvertion();
    // TEST1
    const 登鹳雀楼 = "白日依山尽，黄河入海流。欲穷千里目，更上一层楼。";
    let sourceshi = convertionPy.revert(登鹳雀楼);
    let sourceshistr = convertionPy.transfer(sourceshi);
    // console.log(`登鹳雀楼-编号反查：${sourceshistr.poem.map(o => o.word)}`)
    let count = 0;
    const increment = () => {
        count += 1;
    };
    let alist = sourceshistr;

    let countt = 0;
    function start() {
        alist = convertionPy.transfer(countt);
        countt++;
        setTimeout(() => {
            start();
        }, 100);
    }
</script>

<button on:click={start}>开始</button>

<div class="poem-content">
    {#each alist.poem as item}
        <ruby>{item.word}<rt>{item.pinyin}</rt></ruby>
    {/each}
</div>
