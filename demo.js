/**
 * Demo Script for Simple Tokenizer
 * Shows various features and capabilities of the tokenizer
 */

const SimpleTokenizer = require('./src/tokenizer');
const fs = require('fs');

function printSeparator(title) {
    console.log('\\n' + '='.repeat(50));
    console.log(title.toUpperCase());
    console.log('='.repeat(50));
}

function printSubSection(title) {
    console.log('\\n' + '-'.repeat(30));
    console.log(title);
    console.log('-'.repeat(30));
}

async function runDemo() {
    printSeparator('Simple Tokenizer Demo');
    
    const tokenizer = new SimpleTokenizer();
    
    // Load sample training data
    const sampleTexts = [];
    try {
        const sampleData = fs.readFileSync('./data/sample.txt', 'utf8');
        sampleTexts.push(sampleData);
        console.log('✓ Loaded sample training data');
    } catch (error) {
        console.log('✗ Could not load sample data, using built-in examples');
        sampleTexts.push(
            "The quick brown fox jumps over the lazy dog.",
            "Natural language processing is fascinating.",
            "Machine learning and artificial intelligence are powerful tools.",
            "This tokenizer can encode and decode text efficiently.",
            "Hello world! This is a simple demo of tokenization."
        );
    }
    
    printSubSection('1. Training the Tokenizer');
    console.log('Training on sample text data...');
    tokenizer.learnVocabulary(sampleTexts);
    
    const stats = tokenizer.getVocabStats();
    console.log(`\\nVocabulary Statistics:`);
    console.log(`- Total vocabulary size: ${stats.totalSize}`);
    console.log(`- Special tokens: ${stats.specialTokens}`);
    console.log(`- Regular words: ${stats.regularWords}`);
    console.log(`- Top 10 words: ${stats.mostFrequentWords.slice(0, 10).join(', ')}`);
    
    printSubSection('2. Encoding Examples');
    const testSentences = [
        "Hello world!",
        "The quick brown fox",
        "Machine learning is amazing",
        "This is an unknown sentence with some new words"
    ];
    
    for (const sentence of testSentences) {
        console.log(`\\nInput: "${sentence}"`);
        
        // Encode without special tokens
        const encoded1 = tokenizer.encode(sentence, false);
        console.log(`Encoded (no special): [${encoded1.join(', ')}]`);
        
        // Encode with special tokens
        const encoded2 = tokenizer.encode(sentence, true);
        console.log(`Encoded (with special): [${encoded2.join(', ')}]`);
        
        // Show word mapping
        const words = tokenizer.tokenizeText(sentence);
        console.log('Word mappings:');
        for (const word of words) {
            const id = tokenizer.wordToId.get(word) || tokenizer.specialTokens['<UNK>'];
            const status = tokenizer.wordToId.has(word) ? '✓' : '✗ (unknown)';
            console.log(`  ${word} → ${id} ${status}`);
        }
    }
    
    printSubSection('3. Decoding Examples');
    const testTokenIds = [
        [7, 8, 9],  // Some basic tokens
        [2, 7, 8, 9, 3],  // With special tokens
        [0, 15, 0, 20],  // With unknown tokens
        [2, 10, 11, 12, 13, 14, 3]  // Longer sequence
    ];
    
    for (const tokenIds of testTokenIds) {
        console.log(`\\nToken IDs: [${tokenIds.join(', ')}]`);
        
        // Decode with special tokens
        const decoded1 = tokenizer.decode(tokenIds, false);
        console.log(`Decoded (keep special): "${decoded1}"`);
        
        // Decode without special tokens
        const decoded2 = tokenizer.decode(tokenIds, true);
        console.log(`Decoded (skip special): "${decoded2}"`);
    }
    
    printSubSection('4. Round-trip Test');
    const originalText = "Natural language processing is fascinating and powerful";
    console.log(`Original: "${originalText}"`);
    
    const encoded = tokenizer.encode(originalText, true);
    console.log(`Encoded: [${encoded.join(', ')}]`);
    
    const decoded = tokenizer.decode(encoded, true);
    console.log(`Decoded: "${decoded}"`);
    
    const isIdentical = originalText.toLowerCase().replace(/[^\\w\\s]/g, ' ').replace(/\\s+/g, ' ').trim() === decoded;
    console.log(`Round-trip successful: ${isIdentical ? '✓' : '✗'}`);
    
    printSubSection('5. Special Tokens Demo');
    console.log('Special tokens and their IDs:');
    for (const [token, id] of Object.entries(tokenizer.specialTokens)) {
        console.log(`  ${token} → ${id}`);
    }
    
    const textWithSpecial = "Hello world";
    const encodedSpecial = tokenizer.encode(textWithSpecial, true);
    console.log(`\\nText with special tokens: "${textWithSpecial}"`);
    console.log(`Encoded: [${encodedSpecial.join(', ')}]`);
    console.log('Breakdown:');
    console.log('  <START> → 2');
    
    const words = tokenizer.tokenizeText(textWithSpecial);
    for (const word of words) {
        const id = tokenizer.wordToId.get(word) || tokenizer.specialTokens['<UNK>'];
        console.log(`  ${word} → ${id}`);
    }
    console.log('  <END> → 3');
    
    printSubSection('6. Vocabulary Persistence');
    console.log('Saving vocabulary to file...');
    tokenizer.saveVocabulary('./vocabulary.json');
    
    console.log('Creating new tokenizer and loading vocabulary...');
    const newTokenizer = new SimpleTokenizer();
    const loaded = newTokenizer.loadVocabulary('./vocabulary.json');
    console.log(`Vocabulary loaded successfully: ${loaded ? '✓' : '✗'}`);
    
    if (loaded) {
        const testText = "Hello world from loaded tokenizer";
        const originalEncoded = tokenizer.encode(testText);
        const loadedEncoded = newTokenizer.encode(testText);
        const identical = JSON.stringify(originalEncoded) === JSON.stringify(loadedEncoded);
        console.log(`Encoded results identical: ${identical ? '✓' : '✗'}`);
    }
    
    printSeparator('Demo Complete!');
    console.log('\\nTry the CLI tool:');
    console.log('- node cli.js demo');
    console.log('- node cli.js train data/sample.txt');
    console.log('- node cli.js encode "your text here"');
    console.log('- node cli.js decode "1,2,3,4"');
    console.log('- node cli.js vocab');
    console.log('- node cli.js help');
}

// Run demo if this file is executed directly
if (require.main === module) {
    runDemo().catch(console.error);
}

module.exports = { runDemo };
