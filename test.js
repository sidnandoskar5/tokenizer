/**
 * Simple Test Suite for Tokenizer
 * Basic tests to verify functionality
 */

const SimpleTokenizer = require('./src/tokenizer');

class TokenizerTests {
    constructor() {
        this.tests = [];
        this.passed = 0;
        this.failed = 0;
    }

    test(name, fn) {
        this.tests.push({ name, fn });
    }

    assert(condition, message) {
        if (!condition) {
            throw new Error(message);
        }
    }

    assertEqual(actual, expected, message) {
        if (JSON.stringify(actual) !== JSON.stringify(expected)) {
            throw new Error(`${message}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
        }
    }

    async run() {
        console.log('Running Tokenizer Tests...');
        console.log('='.repeat(40));

        for (const test of this.tests) {
            try {
                console.log(`\\n🧪 ${test.name}`);
                await test.fn();
                console.log('✅ PASSED');
                this.passed++;
            } catch (error) {
                console.log(`❌ FAILED: ${error.message}`);
                this.failed++;
            }
        }

        console.log('\\n' + '='.repeat(40));
        console.log(`Results: ${this.passed} passed, ${this.failed} failed`);
        console.log(`Total: ${this.tests.length} tests`);
        
        if (this.failed === 0) {
            console.log('🎉 All tests passed!');
        } else {
            console.log('😞 Some tests failed.');
        }
    }
}

// Initialize test suite
const tests = new TokenizerTests();

// Test 1: Basic Tokenizer Creation
tests.test('Tokenizer Creation', () => {
    const tokenizer = new SimpleTokenizer();
    tests.assert(tokenizer instanceof SimpleTokenizer, 'Should create tokenizer instance');
    tests.assert(tokenizer.vocabulary.length === 4, 'Should have 4 special tokens initially');
});

// Test 2: Special Tokens
tests.test('Special Tokens', () => {
    const tokenizer = new SimpleTokenizer();
    tests.assertEqual(tokenizer.specialTokens['<UNK>'], 0, 'UNK token should be 0');
    tests.assertEqual(tokenizer.specialTokens['<PAD>'], 1, 'PAD token should be 1');
    tests.assertEqual(tokenizer.specialTokens['<START>'], 2, 'START token should be 2');
    tests.assertEqual(tokenizer.specialTokens['<END>'], 3, 'END token should be 3');
});

// Test 3: Text Preprocessing
tests.test('Text Preprocessing', () => {
    const tokenizer = new SimpleTokenizer();
    const input = "Hello, World! How are you?";
    const expected = "hello world how are you";
    const result = tokenizer.preprocessText(input);
    tests.assertEqual(result, expected, 'Should preprocess text correctly');
});

// Test 4: Text Tokenization
tests.test('Text Tokenization', () => {
    const tokenizer = new SimpleTokenizer();
    const input = "hello world test";
    const expected = ["hello", "world", "test"];
    const result = tokenizer.tokenizeText(input);
    tests.assertEqual(result, expected, 'Should tokenize text into words');
});

// Test 5: Vocabulary Learning
tests.test('Vocabulary Learning', () => {
    const tokenizer = new SimpleTokenizer();
    const trainingTexts = [
        "hello world",
        "hello there",
        "world peace"
    ];
    
    tokenizer.learnVocabulary(trainingTexts);
    
    tests.assert(tokenizer.vocabulary.length > 4, 'Should have more than special tokens');
    tests.assert(tokenizer.wordToId.has('hello'), 'Should have learned "hello"');
    tests.assert(tokenizer.wordToId.has('world'), 'Should have learned "world"');
});

// Test 6: Basic Encoding
tests.test('Basic Encoding', () => {
    const tokenizer = new SimpleTokenizer();
    tokenizer.learnVocabulary(["hello world test"]);
    
    const encoded = tokenizer.encode("hello world", false);
    tests.assert(Array.isArray(encoded), 'Should return array');
    tests.assert(encoded.length === 2, 'Should encode 2 words');
    tests.assert(encoded.every(id => typeof id === 'number'), 'Should contain numbers');
});

// Test 7: Encoding with Special Tokens
tests.test('Encoding with Special Tokens', () => {
    const tokenizer = new SimpleTokenizer();
    tokenizer.learnVocabulary(["hello world"]);
    
    const encoded = tokenizer.encode("hello world", true);
    tests.assert(encoded.length === 4, 'Should have 4 tokens (START + 2 words + END)');
    tests.assertEqual(encoded[0], 2, 'Should start with START token');
    tests.assertEqual(encoded[encoded.length - 1], 3, 'Should end with END token');
});

// Test 8: Basic Decoding
tests.test('Basic Decoding', () => {
    const tokenizer = new SimpleTokenizer();
    tokenizer.learnVocabulary(["hello world test"]);
    
    const text = "hello world";
    const encoded = tokenizer.encode(text, false);
    const decoded = tokenizer.decode(encoded, false);
    
    tests.assertEqual(decoded, text, 'Should decode back to original text');
});

// Test 9: Unknown Words
tests.test('Unknown Words Handling', () => {
    const tokenizer = new SimpleTokenizer();
    tokenizer.learnVocabulary(["hello world"]);
    
    const encoded = tokenizer.encode("hello unknown world", false);
    tests.assert(encoded.includes(0), 'Should use UNK token for unknown words');
});

// Test 10: Round-trip Test
tests.test('Round-trip Encoding/Decoding', () => {
    const tokenizer = new SimpleTokenizer();
    const trainingText = "the quick brown fox jumps over the lazy dog";
    tokenizer.learnVocabulary([trainingText]);
    
    const originalText = "the quick fox";
    const encoded = tokenizer.encode(originalText, false);
    const decoded = tokenizer.decode(encoded, false);
    
    tests.assertEqual(decoded, originalText, 'Round-trip should preserve text');
});

// Test 11: Vocabulary Statistics
tests.test('Vocabulary Statistics', () => {
    const tokenizer = new SimpleTokenizer();
    tokenizer.learnVocabulary(["hello world", "hello there"]);
    
    const stats = tokenizer.getVocabStats();
    tests.assert(stats.totalSize > 0, 'Should have positive vocabulary size');
    tests.assertEqual(stats.specialTokens, 4, 'Should have 4 special tokens');
    tests.assert(stats.regularWords > 0, 'Should have regular words');
});

// Test 12: Skip Special Tokens in Decoding
tests.test('Skip Special Tokens in Decoding', () => {
    const tokenizer = new SimpleTokenizer();
    tokenizer.learnVocabulary(["hello world"]);
    
    const encoded = tokenizer.encode("hello world", true); // With special tokens
    const decoded = tokenizer.decode(encoded, true); // Skip special tokens
    
    tests.assertEqual(decoded, "hello world", 'Should skip special tokens in decoding');
});

// Run all tests
if (require.main === module) {
    tests.run().catch(console.error);
}

module.exports = TokenizerTests;
