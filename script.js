async function runModel() {

    const data = {
        mass: parseFloat(document.getElementById("mass").value),
        damping: parseFloat(document.getElementById("damping").value),
        spring_constant: parseFloat(document.getElementById("spring").value),
        x0: parseFloat(document.getElementById("x0").value),
        v0: parseFloat(document.getElementById("v0").value),
        t_max: parseFloat(document.getElementById("tmax").value),
        dt: parseFloat(document.getElementById("dt").value)
    };

    try {
        const response = await fetch("http://127.0.0.1:8000/run-model", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        });

        const result = await response.json();
        plotGraph(result.time, result.displacement);

    } catch (error) {
        alert("Error connecting to backend. Make sure FastAPI server is running.");
        console.error(error);
    }
}

function plotGraph(time, displacement) {

    const canvas = document.getElementById("plot");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (time.length === 0) return;

    const padding = 60;
    const width = canvas.width - padding * 2;
    const height = canvas.height - padding * 2;

    const maxTime = Math.max(...time);
    const maxDisp = Math.max(...displacement.map(Math.abs)) || 1;

    // Draw axes
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();

    // Plot displacement
    ctx.beginPath();
    displacement.forEach((y, i) => {
        const xPos = padding + (time[i] / maxTime) * width;
        const yPos = canvas.height - padding - ((y + maxDisp) / (2 * maxDisp)) * height;

        if (i === 0) {
            ctx.moveTo(xPos, yPos);
        } else {
            ctx.lineTo(xPos, yPos);
        }
    });

    ctx.strokeStyle = "#2c3e50";
    ctx.lineWidth = 2;
    ctx.stroke();
}
