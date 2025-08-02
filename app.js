 
        // Get the canvas element
        const canvas = document.getElementById('myCanvas');
        const ctx = canvas.getContext('2d');

        // Center of the canvas for drawing
        const centerX = canvas.width / 2; // Middle of canvas width
        const centerY = canvas.height / 2; // Middle of canvas height
        const scale = 60; // Reduced scale to fit the butterfly

        // Animation variables
        let t = 0; // Parameter for the butterfly curve
        const maxT = 12 * Math.PI; // Max value for the curve
        const step = 0.02; // Step size for drawing

        // Function to draw the butterfly curve up to current t
        function drawButterfly() {
            // Only draw a new segment if t is less than maxT
            if (t <= maxT) {
                // Butterfly curve equations (math for the shape)
                let x = Math.sin(t) * (Math.exp(Math.cos(t)) - 2 * Math.cos(4 * t) - Math.pow(Math.sin(t / 12), 5));
                let y = Math.cos(t) * (Math.exp(Math.cos(t)) - 2 * Math.cos(4 * t) - Math.pow(Math.sin(t / 12), 5));

                // Adjust points to fit on the canvas
                x = centerX + x * scale;
                y = centerY - y * scale;

                // Set rainbow color using HSL
                const hue = (t * 10) % 360; // Cycle through colors
                ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`; // Bright, saturated colors

                // Draw line segment
                ctx.beginPath();
                if (t === 0) {
                    ctx.moveTo(x, y); // Start at the first point
                } else {
                    // Get previous point for smooth line
                    let prevT = t - step;
                    let prevX = Math.sin(prevT) * (Math.exp(Math.cos(prevT)) - 2 * Math.cos(4 * prevT) - Math.pow(Math.sin(prevT / 12), 5));
                    let prevY = Math.cos(prevT) * (Math.exp(Math.cos(prevT)) - 2 * Math.cos(4 * prevT) - Math.pow(Math.sin(prevT / 12), 5));
                    prevX = centerX + prevX * scale;
                    prevY = centerY - prevY * scale;
                    ctx.moveTo(prevX, prevY);
                    ctx.lineTo(x, y);
                    ctx.stroke();
                }

                // Increment t for the next frame
                t += step;
            }
        }

        // Animation loop
        function animate() {
            drawButterfly();
            // Stop animation when butterfly is complete
            if (t <= maxT) {
                requestAnimationFrame(animate); // Continue animation
            }
        }

        // Start the animation
        animate();
   