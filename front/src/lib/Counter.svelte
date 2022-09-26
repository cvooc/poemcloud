<script>
    let count = 0;
    const increment = () => {
        count += 1;
    };
    let list = [
        { word: "前", py: "qian" },
        { word: "不", py: "qian" },
        { word: "见", py: "qian" },
        { word: "古", py: "qian" },
        { word: "人", py: "qian" },
        { word: "后", py: "qian" },
        { word: "不", py: "qian" },
        { word: "见", py: "qian" },
        { word: "来", py: "qian" },
        { word: "者", py: "qian" },
    ];
</script>

<ruby>前<rt>qian</rt></ruby>
<ruby>不<rt>bu</rt></ruby>

<ul>
    {#each list as item}
        <ruby>{item.word}<rt>{item.py}</rt></ruby>
    {/each}
</ul>
