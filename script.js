
    let array=[];
    const barsDiv = document.getElementById('bars');
    const N = 10;
    
    function generate() {
        //unique valus 1 to 10
        array = Array.from({length:N}, (_,i) => i + 1);
        for (let i = array.length - 1; i > 0; i--){
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        render();
    }

    function render(){
        barsDiv.innerHTML = '';
        array.forEach((val, i) => {
            const wrap = document.createElement('div');
            wrap.className = 'barWrap';

            const label = document.createElement('div');
            label.className = 'value';
            label.textContent = val;

            const bar = document.createElement('div');
            bar.className = 'bar';
            bar.style.height = (val * 20) + 'px';
            
            wrap.appendChild(label);
            wrap.appendChild(bar);
            barsDiv.appendChild(wrap);
        });
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    //bubble sort: repeatedly swaps
    async function bubblesort() {
        for (let i = 0; i < array.length - 1; i++){
            for (let j = 0; j < array.length - i - 1; j++){
            render();
            await sleep(300);
            if (array[j] > array[j + 1]){
                [array[j], array[j + 1]] = [array[j + 1], array[j]];  // live change during runtime
            }
        }
    }
    render();
}

async function startsort() {
    await bubblesort();
}

generate();