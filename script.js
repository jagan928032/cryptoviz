function caesarEncrypt(text, shift) {
    return text.split('').map(char => {
      if (char.match(/[a-z]/i)) {
        const base = char === char.toUpperCase() ? 65 : 97;
        return String.fromCharCode((char.charCodeAt(0) - base + shift) % 26 + base);
      }
      return char;
    }).join('');
  }
  
  function encrypt() {
    const text = document.getElementById('inputText').value;
    const shift = parseInt(document.getElementById('shift').value);
    const result = caesarEncrypt(text, shift);
    document.getElementById('output').textContent = `Encrypted: ${result}`;
  }
  
  function decrypt() {
    const text = document.getElementById('inputText').value;
    const shift = parseInt(document.getElementById('shift').value);
    const result = caesarEncrypt(text, 26 - shift); // reverse shift
    document.getElementById('output').textContent = `Decrypted: ${result}`;
  }
  
  function bruteForce() {
    const text = document.getElementById('inputText').value;
    let output = "Brute Force Results:\n";
    for (let i = 1; i < 26; i++) {
      output += `Key ${i}: ${caesarEncrypt(text, 26 - i)}\n`;
    }
    document.getElementById('output').textContent = output;
  }
  