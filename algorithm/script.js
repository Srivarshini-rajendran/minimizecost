function solve() {
    let input = document.getElementById("matrixInput").value.trim();
    let matrix = input.split("\n").map(row => row.split(" ").map(Number));

    let n = matrix.length;
    let jobs = [];
    for (let i = 0; i < n; i++) jobs.push(i);

    let minCost = Infinity;

    function permute(arr, l) {
        if (l === arr.length) {
            let cost = 0;
            for (let i = 0; i < n; i++) {
                cost += matrix[i][arr[i]];
            }
            minCost = Math.min(minCost, cost);
            return;
        }

        for (let i = l; i < arr.length; i++) {
            [arr[l], arr[i]] = [arr[i], arr[l]];
            permute(arr, l + 1);
            [arr[l], arr[i]] = [arr[i], arr[l]];
        }
    }

    permute(jobs, 0);

    document.getElementById("result").innerText =
        "Minimum Cost: " + minCost;
}