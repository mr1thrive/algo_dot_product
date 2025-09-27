// Function to compute dot product of two vectors
function dotProduct(v1, v2, n) {
    let ps = 0; // stores dot product
    for (let i = 0; i < n; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
}

// Function to check if two vectors are orthogonal
function checkOrthogonal(v1, v2) {
    const n = v1.length;
    const result = dotProduct(v1, v2, n);

    // Use tolerance for floating point comparison
    if (Math.abs(result) < 1e-6) {
        console.log("The vectors are orthogonal");
    } else {
        console.log("The vectors are not orthogonal");
    }
}

// Example usage
const v1 = [1, 0, -1];
const v2 = [0, 1, 0];
checkOrthogonal(v1, v2);  // Output: The vectors are orthogonal
